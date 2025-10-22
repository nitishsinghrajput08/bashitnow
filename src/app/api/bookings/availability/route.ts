import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { TimeSlot, APIResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const dateStr = searchParams.get('date');
    const city = searchParams.get('city');
    const pincode = searchParams.get('pincode');

    if (!dateStr) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Date parameter is required'
        },
        timestamp: new Date()
      } as APIResponse<null>, { status: 400 });
    }

    const date = new Date(dateStr);
    
    // Validate date is not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'INVALID_DATE',
          message: 'Cannot check availability for past dates'
        },
        timestamp: new Date()
      } as APIResponse<null>, { status: 400 });
    }

    // Default time slots
    const defaultSlots: TimeSlot[] = [
      { startTime: '09:00', endTime: '13:00', isAvailable: true },
      { startTime: '10:00', endTime: '14:00', isAvailable: true },
      { startTime: '11:00', endTime: '15:00', isAvailable: true },
      { startTime: '12:00', endTime: '16:00', isAvailable: true },
      { startTime: '13:00', endTime: '17:00', isAvailable: true },
      { startTime: '14:00', endTime: '18:00', isAvailable: true },
      { startTime: '15:00', endTime: '19:00', isAvailable: true },
      { startTime: '16:00', endTime: '20:00', isAvailable: true },
      { startTime: '17:00', endTime: '21:00', isAvailable: true },
      { startTime: '18:00', endTime: '22:00', isAvailable: true }
    ];

    // Get existing bookings for the date
    const existingBookings = await prisma.booking.findMany({
      where: {
        date: date,
        status: {
          in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS']
        }
      },
      select: {
        startTime: true,
        endTime: true,
        location: true
      }
    });

    // Check availability for each slot
    const availableSlots = defaultSlots.map(slot => {
      // Check if slot conflicts with existing bookings
      const hasConflict = existingBookings.some(booking => {
        // Check time overlap
        const slotStart = new Date(`2000-01-01T${slot.startTime}:00`);
        const slotEnd = new Date(`2000-01-01T${slot.endTime}:00`);
        const bookingStart = new Date(`2000-01-01T${booking.startTime}:00`);
        const bookingEnd = new Date(`2000-01-01T${booking.endTime}:00`);

        const timeOverlap = slotStart < bookingEnd && slotEnd > bookingStart;

        // If there's time overlap, check location proximity
        if (timeOverlap && booking.location && city) {
          const bookingLocation = booking.location as Record<string, unknown>;
          const locationMatch = bookingLocation.city?.toString().toLowerCase() === city.toLowerCase() ||
                               bookingLocation.pincode === pincode;
          
          return locationMatch;
        }

        return timeOverlap;
      });

      return {
        ...slot,
        isAvailable: !hasConflict
      };
    });

    // Apply business rules based on location and date
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Filter slots based on location-specific rules
    let filteredSlots = availableSlots;

    // Mumbai starts later (no 9 AM slots)
    if (city?.toLowerCase() === 'mumbai') {
      filteredSlots = filteredSlots.filter(slot => slot.startTime !== '09:00');
    }

    // Weekend slots might have different availability
    if (isWeekend) {
      // Weekends are busier, some slots might be unavailable
      filteredSlots = filteredSlots.map(slot => {
        // Prime time slots (2-6 PM) are more likely to be booked on weekends
        if (['14:00', '15:00', '16:00'].includes(slot.startTime)) {
          return {
            ...slot,
            isAvailable: slot.isAvailable && Math.random() > 0.3 // 30% chance of being booked
          };
        }
        return slot;
      });
    }

    // Check if it's a same-day booking (requires special handling)
    const isSameDay = date.toDateString() === today.toDateString();
    if (isSameDay) {
      const currentHour = new Date().getHours();
      filteredSlots = filteredSlots.map(slot => {
        const slotHour = parseInt(slot.startTime.split(':')[0]);
        // Need at least 4 hours notice for same-day bookings
        return {
          ...slot,
          isAvailable: slot.isAvailable && slotHour > currentHour + 4
        };
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        date: dateStr,
        location: { city, pincode },
        slots: filteredSlots,
        metadata: {
          totalSlots: filteredSlots.length,
          availableSlots: filteredSlots.filter(s => s.isAvailable).length,
          isWeekend,
          isSameDay
        }
      },
      timestamp: new Date()
    } as APIResponse<Record<string, unknown>>, { status: 200 });

  } catch (error) {
    console.error('Availability check error:', error);
    
    return NextResponse.json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Failed to check availability'
      },
      timestamp: new Date()
    } as APIResponse<null>, { status: 500 });
  }
}
'use client';

import { Suspense, useState, useEffect } from 'react';
import { Layout } from '@/components/layout';
import { BookingForm } from '@/components/booking/BookingForm';
import { BookingData, Theme, APIResponse } from '@/types';

function BookingContent() {
  const [availableThemes, setAvailableThemes] = useState<Theme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setCurrentPrice] = useState(0);

  // Fetch available themes
  useEffect(() => {
    fetchThemes();
  }, []);

  const fetchThemes = async () => {
    try {
      // Mock themes data (would be fetched from API)
      const mockThemes: Theme[] = [
        {
          id: 'theme-001',
          name: 'Royal Birthday',
          description: 'Elegant royal theme with gold and purple decorations',
          category: 'BIRTHDAY',
          images: ['/images/themes/royal-birthday.jpg'],
          videoUrl: '',
          basePrice: 8500,
          setupTime: 60,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 'theme-002',
          name: 'Romantic Anniversary',
          description: 'Beautiful romantic setup with roses and candles',
          category: 'ANNIVERSARY',
          images: ['/images/themes/romantic-anniversary.jpg'],
          videoUrl: '',
          basePrice: 12000,
          setupTime: 60,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 'theme-003',
          name: 'Baby Shower Bliss',
          description: 'Cute and colorful baby shower decorations',
          category: 'BABY_SHOWER',
          images: ['/images/themes/baby-shower.jpg'],
          videoUrl: '',
          basePrice: 7500,
          setupTime: 60,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 'theme-004',
          name: 'Corporate Excellence',
          description: 'Professional corporate event setup',
          category: 'CORPORATE',
          images: ['/images/themes/corporate.jpg'],
          videoUrl: '',
          basePrice: 15000,
          setupTime: 90,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 'theme-005',
          name: 'Balloon Fiesta',
          description: 'Colorful balloon decorations for any celebration',
          category: 'BIRTHDAY',
          images: ['/images/themes/balloon-fiesta.jpg'],
          videoUrl: '',
          basePrice: 6500,
          setupTime: 45,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      setAvailableThemes(mockThemes);
    } catch (error) {
      console.error('Failed to fetch themes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookingSubmit = async (bookingData: BookingData) => {
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const result: APIResponse<Record<string, unknown>> = await response.json();

      if (result.success) {
        console.log('Booking created successfully:', result.data);
        // The BookingForm will handle the confirmation display
      } else {
        throw new Error(result.error?.message || 'Booking failed');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      throw error; // Re-throw to let BookingForm handle the error
    }
  };

  const handlePriceUpdate = (price: number) => {
    setCurrentPrice(price);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading booking form...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-800">
              Complete Your Booking
            </h1>
            <p className="text-lg text-gray-600">
              Let&apos;s make your celebration unforgettable!
            </p>
          </div>

          {/* Multi-step Booking Form */}
          <BookingForm
            onSubmit={handleBookingSubmit}
            onPriceUpdate={handlePriceUpdate}
            availableThemes={availableThemes}
          />
        </div>
      </div>
    </Layout>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading booking form...</p>
          </div>
        </div>
      </Layout>
    }>
      <BookingContent />
    </Suspense>
  );
}
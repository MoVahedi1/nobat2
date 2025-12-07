'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Layout } from '@/components/layout/Layout';
import { BookingForm } from '@/components/forms/BookingForm';
import { useDoctors } from '@/hooks/useDoctors';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, MapPin, Star, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const [locale, setLocale] = useState<string>('fa');
  const t = useTranslations();
  const searchParams = useSearchParams();
  const { getDoctorById } = useDoctors();
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    params.then(p => setLocale(p.locale));
  }, [params]);

  useEffect(() => {
    const doctorId = searchParams.get('doctor');
    if (doctorId) {
      const doctor = getDoctorById(doctorId);
      setSelectedDoctor(doctor);
    }
  }, [searchParams, getDoctorById]);

  if (!locale) return null;

  const handleBookingSuccess = () => {
    window.location.href = `/${locale}/dashboard`;
  };

  if (!selectedDoctor) {
    return (
      <Layout locale={locale}>
        <div className="container px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Doctor Not Found
            </h2>
            <Button onClick={() => window.location.href = `/${locale}/doctors`}>
              Browse Doctors
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout locale={locale}>
      <div className="container px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button
            variant="ghost"
            onClick={() => window.location.href = `/${locale}/doctors`}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Doctors
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/40 rounded-full flex items-center justify-center">
                      <span className="text-primary font-semibold text-lg">
                        {selectedDoctor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Dr. {selectedDoctor.name}</h3>
                      <p className="text-muted-foreground">{selectedDoctor.specialty}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{selectedDoctor.rating}</span>
                    <span className="text-muted-foreground">({selectedDoctor.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedDoctor.location}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedDoctor.experience} years experience</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>doctor@example.com</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>+1 (555) 123-4567</span>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Consultation Fee</span>
                      <span className="text-lg font-bold text-primary">
                        {formatPrice(selectedDoctor.price)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Languages</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedDoctor.languages.map((language: string) => (
                        <Badge key={language} variant="outline" className="text-xs">
                          {language}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">About</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedDoctor.about}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <BookingForm
                doctor={selectedDoctor}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSuccess={handleBookingSuccess}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
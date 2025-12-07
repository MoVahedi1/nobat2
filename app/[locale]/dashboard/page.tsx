'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/hooks/useAuth';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, Star, MapPin, Phone, Mail } from 'lucide-react';
import { formatDate, formatTime, formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const [locale, setLocale] = useState<string>('fa');
  const t = useTranslations();
  const { user } = useAuth();
  const { getUpcomingAppointments, getPastAppointments, cancelAppointment } = useAppointments();
  const { getDoctorById } = useDoctors();
  
  useEffect(() => {
    params.then(p => setLocale(p.locale));
  }, [params]);

  if (!locale) return null;
  
  const upcomingAppointments = getUpcomingAppointments();
  const pastAppointments = getPastAppointments();

  const handleCancelAppointment = async (appointmentId: string) => {
    try {
      await cancelAppointment(appointmentId);
    } catch (error) {
      console.error('Failed to cancel appointment:', error);
    }
  };

  const handleBookNewAppointment = () => {
    window.location.href = `/${locale}/doctors`;
  };

  const AppointmentCard = ({ appointment, isUpcoming = false }: { appointment: any; isUpcoming?: boolean }) => {
    const doctor = getDoctorById(appointment.doctorId);
    
    return (
      <Card className="mb-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              {doctor ? `Dr. ${doctor.name}` : 'Doctor'}
            </CardTitle>
            <Badge variant={isUpcoming ? 'default' : 'secondary'}>
              {appointment.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{formatDate(appointment.date)}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{formatTime(appointment.time)}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{appointment.patientName}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm">
                <strong>Reason:</strong> {appointment.reason}
              </div>
              <div className="text-sm">
                <strong>Contact:</strong> {appointment.patientPhone}
              </div>
              {doctor && (
                <div className="text-sm">
                  <strong>Specialty:</strong> {doctor.specialty}
                </div>
              )}
            </div>
          </div>
          
          {isUpcoming && (
            <div className="mt-4 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCancelAppointment(appointment.id)}
                className="text-red-600 hover:text-red-700"
              >
                Cancel Appointment
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  if (!user) {
    return (
      <Layout locale={locale}>
        <div className="container px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Please log in to view your dashboard
            </h2>
            <Button onClick={() => window.location.href = `/${locale}/login`}>
              Login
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('dashboard.title')}
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              {t('dashboard.welcome')}, {user.name}!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>{t('dashboard.upcomingAppointments')}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {upcomingAppointments.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">
                        {t('dashboard.noUpcomingAppointments')}
                      </p>
                      <Button onClick={handleBookNewAppointment}>
                        Book Your First Appointment
                      </Button>
                    </div>
                  ) : (
                    <div>
                      {upcomingAppointments.map((appointment) => (
                        <AppointmentCard
                          key={appointment.id}
                          appointment={appointment}
                          isUpcoming={true}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>{t('dashboard.pastAppointments')}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {pastAppointments.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      {t('dashboard.noPastAppointments')}
                    </p>
                  ) : (
                    <div>
                      {pastAppointments.map((appointment) => (
                        <AppointmentCard
                          key={appointment.id}
                          appointment={appointment}
                          isUpcoming={false}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>{t('dashboard.profile')}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Name</label>
                    <p className="text-gray-900">{user.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <p className="text-gray-900">{user.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-gray-900">{user.phone}</p>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button onClick={handleBookNewAppointment} className="w-full">
                    Book New Appointment
                  </Button>
                  <Button variant="outline" className="w-full">
                    View Medical History
                  </Button>
                  <Button variant="outline" className="w-full">
                    Download Records
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>+989392083721</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>mohammadvahediwork@gmail.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
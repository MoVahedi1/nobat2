'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { Doctor } from '@/types';
import { useAppointments } from '@/hooks/useAppointments';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatPrice, formatTime } from '@/lib/utils';
import toast from 'react-hot-toast';

const bookingSchema = z.object({
  doctorId: z.string().min(1, 'Doctor is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  patientName: z.string().min(2, 'Name must be at least 2 characters'),
  patientEmail: z.string().email('Invalid email address'),
  patientPhone: z.string().min(10, 'Phone number must be at least 10 characters'),
  reason: z.string().min(5, 'Reason must be at least 5 characters'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  doctor: Doctor;
  selectedDate?: string;
  selectedTime?: string;
  onSuccess?: () => void;
}

export function BookingForm({ doctor, selectedDate, selectedTime, onSuccess }: BookingFormProps) {
  const t = useTranslations();
  const { bookAppointment, isLoading } = useAppointments();
  const [availableSlots, setAvailableSlots] = useState<Array<{ date: string; time: string; available: boolean }>>([]);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      doctorId: doctor.id,
      date: selectedDate || '',
      time: selectedTime || '',
      patientName: '',
      patientEmail: '',
      patientPhone: '',
      reason: '',
    },
  });

  const selectedDate = form.watch('date');
  const selectedTime = form.watch('time');

  const onSubmit = async (data: BookingFormData) => {
    try {
      await bookAppointment(data);
      toast.success(t('booking.bookingSuccess'));
      form.reset();
      onSuccess?.();
    } catch (error) {
      toast.error(t('booking.bookingError'));
    }
  };

  const getAvailableSlots = (date: string) => {
    return doctor.availability.filter(slot => slot.date === date && slot.available);
  };

  const availableDates = [...new Set(doctor.availability.map(slot => slot.date))].sort();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          {t('booking.title')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {t('booking.selectDate')}
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('booking.selectDate')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {availableDates.map((date) => (
                          <SelectItem key={date} value={date}>
                            {new Date(date).toLocaleDateString()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {t('booking.selectTime')}
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                      disabled={!selectedDate}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('booking.selectTime')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {selectedDate && getAvailableSlots(selectedDate).map((slot) => (
                          <SelectItem key={slot.time} value={slot.time}>
                            {formatTime(slot.time)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t pt-6">
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <User className="h-4 w-4" />
                {t('booking.patientInfo')}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="patientName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('booking.firstName')}</FormLabel>
                      <FormControl>
                        <Input placeholder="محمد واحدی / Mohammad Vahedi" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="patientEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {t('booking.email')}
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="mohammadvahediwork@gmail.com" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="patientPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {t('booking.phone')}
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="tel" 
                          placeholder="+989392083721" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="reason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      {t('booking.reason')}
                    </FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder={t('booking.reasonPlaceholder')}
                        className="min-h-[100px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {selectedDate && selectedTime && (
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium mb-2">{t('booking.appointmentDetails')}</h4>
                <div className="space-y-1 text-sm">
                  <p><strong>{t('booking.doctor')}:</strong> Dr. {doctor.name}</p>
                  <p><strong>{t('booking.date')}:</strong> {new Date(selectedDate).toLocaleDateString()}</p>
                  <p><strong>{t('booking.time')}:</strong> {formatTime(selectedTime)}</p>
                  <p><strong>Consultation Fee:</strong> {formatPrice(doctor.price)}</p>
                </div>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading || !selectedDate || !selectedTime}
            >
              {isLoading ? t('common.loading') : t('booking.confirmBooking')}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
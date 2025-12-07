'use client';

import { useState, useEffect } from 'react';
import { Appointment } from '@/types';
import { appointments as mockAppointments } from '@/data/mockData';
import { generateId } from '@/lib/utils';
import toast from 'react-hot-toast';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  const bookAppointment = async (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newAppointment: Appointment = {
        ...appointmentData,
        id: generateId(),
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };

      const updatedAppointments = [...appointments, newAppointment];
      setAppointments(updatedAppointments);
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      
      toast.success('Appointment booked successfully!');
      return newAppointment;
    } catch (error) {
      toast.error('Failed to book appointment');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const cancelAppointment = async (appointmentId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedAppointments = appointments.map(apt =>
        apt.id === appointmentId ? { ...apt, status: 'cancelled' as const } : apt
      );
      
      setAppointments(updatedAppointments);
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      
      toast.success('Appointment cancelled successfully!');
    } catch (error) {
      toast.error('Failed to cancel appointment');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getUpcomingAppointments = () => {
    return appointments.filter(apt => apt.status === 'upcoming');
  };

  const getPastAppointments = () => {
    return appointments.filter(apt => apt.status === 'completed' || apt.status === 'cancelled');
  };

  return {
    appointments,
    isLoading,
    bookAppointment,
    cancelAppointment,
    getUpcomingAppointments,
    getPastAppointments,
  };
}
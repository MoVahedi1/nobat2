'use client';

import { useState, useEffect } from 'react';
import { Doctor } from '@/types';
import { doctors as mockDoctors } from '@/data/mockData';
import { debounce } from '@/lib/utils';

export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>(mockDoctors);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedRating, setSelectedRating] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const filterDoctors = debounce(() => {
    let filtered = doctors;

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialty) {
      filtered = filtered.filter(doctor => doctor.specialty === selectedSpecialty);
    }

    if (selectedLocation) {
      filtered = filtered.filter(doctor => doctor.location === selectedLocation);
    }

    if (selectedRating > 0) {
      filtered = filtered.filter(doctor => doctor.rating >= selectedRating);
    }

    setFilteredDoctors(filtered);
  }, 300);

  useEffect(() => {
    filterDoctors();
  }, [searchTerm, selectedSpecialty, selectedLocation, selectedRating]);

  const getDoctorById = (id: string): Doctor | undefined => {
    return doctors.find(doctor => doctor.id === id);
  };

  const getAvailableSlots = (doctorId: string, date: string) => {
    const doctor = getDoctorById(doctorId);
    if (!doctor) return [];
    
    return doctor.availability.filter(slot => 
      slot.date === date && slot.available
    );
  };

  return {
    doctors: filteredDoctors,
    allDoctors: doctors,
    isLoading,
    searchTerm,
    setSearchTerm,
    selectedSpecialty,
    setSelectedSpecialty,
    selectedLocation,
    setSelectedLocation,
    selectedRating,
    setSelectedRating,
    getDoctorById,
    getAvailableSlots,
  };
}
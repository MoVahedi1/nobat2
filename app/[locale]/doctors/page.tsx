'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Layout } from '@/components/layout/Layout';
import { DoctorCard } from '@/components/ui/DoctorCard';
import { SearchFilters } from '@/components/forms/SearchFilters';
import { useDoctors } from '@/hooks/useDoctors';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function DoctorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const [locale, setLocale] = useState<string>('fa');
  const t = useTranslations();
  const searchParams = useSearchParams();
  const { doctors, isLoading, searchTerm, setSearchTerm } = useDoctors();
  
  useEffect(() => {
    params.then(p => setLocale(p.locale));
  }, [params]);

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchTerm(search);
    }
  }, [searchParams, setSearchTerm]);

  if (!locale) return null;

  const handleBookClick = (doctor: any) => {
    window.location.href = `/${locale}/book?doctor=${doctor.id}`;
  };

  const handleViewProfile = (doctor: any) => {
    window.location.href = `/${locale}/doctors/${doctor.id}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <Layout locale={locale}>
      <div className="container px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('doctors.title')}
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Find and book appointments with top-rated doctors
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <SearchFilters />
          </div>

          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-gray-600">{t('common.loading')}</p>
              </div>
            ) : doctors.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t('doctors.noDoctorsFound')}
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria or filters
                </p>
              </motion.div>
            ) : (
              <>
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-gray-600">
                    Found {doctors.length} {doctors.length === 1 ? 'doctor' : 'doctors'}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Sort by:</span>
                    <select className="border rounded-md px-3 py-1 text-sm">
                      <option>Recommended</option>
                      <option>Rating</option>
                      <option>Experience</option>
                      <option>Price</option>
                    </select>
                  </div>
                </div>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {doctors.map((doctor) => (
                    <motion.div
                      key={doctor.id}
                      variants={itemVariants}
                    >
                      <DoctorCard
                        doctor={doctor}
                        onBookClick={handleBookClick}
                        onViewProfile={handleViewProfile}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
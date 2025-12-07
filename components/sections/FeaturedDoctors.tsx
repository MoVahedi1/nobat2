'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { DoctorCard } from '@/components/ui/DoctorCard';
import { Button } from '@/components/ui/button';
import { useDoctors } from '@/hooks/useDoctors';
import { motion } from 'framer-motion';

interface FeaturedDoctorsProps {
  locale: string;
}

export function FeaturedDoctors({ locale }: FeaturedDoctorsProps) {
  const t = useTranslations();
  const router = useRouter();
  const { doctors } = useDoctors();
  
  const featuredDoctors = doctors.slice(0, 3);

  const handleBookClick = (doctor: any) => {
    router.push(`/${locale}/book?doctor=${doctor.id}`);
  };

  const handleViewProfile = (doctor: any) => {
    router.push(`/${locale}/doctors/${doctor.id}`);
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-20 bg-white">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('home.featuredDoctors.title')}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Meet our top-rated healthcare professionals
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredDoctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              variants={itemVariants}
              custom={index}
            >
              <DoctorCard
                doctor={doctor}
                onBookClick={handleBookClick}
                onViewProfile={handleViewProfile}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            onClick={() => router.push(`/${locale}/doctors`)}
            className="px-8"
          >
            {t('home.featuredDoctors.viewAll')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
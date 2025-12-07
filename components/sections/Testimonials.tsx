'use client';

import { useTranslations } from 'next-intl';
import { Star, Search, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialsProps {
  locale: string;
}

export function Testimonials({ locale }: TestimonialsProps) {
  const t = useTranslations();

  const testimonials = [
    {
      name: t('home.testimonials.testimonial1.author'),
      text: t('home.testimonials.testimonial1.text'),
      rating: 5,
      specialty: 'Cardiology Patient',
    },
    {
      name: t('home.testimonials.testimonial2.author'),
      text: t('home.testimonials.testimonial2.text'),
      rating: 5,
      specialty: 'Neurology Patient',
    },
    {
      name: t('home.testimonials.testimonial3.author'),
      text: t('home.testimonials.testimonial3.text'),
      rating: 5,
      specialty: 'Pediatrics Patient',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className="py-20 bg-gray-50">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('home.testimonials.title')}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Real experiences from real patients
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              custom={index}
            >
              <div className="h-full bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                
                <blockquote className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.specialty}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Easy Search</h3>
            <p className="text-gray-600">Find the right doctor in seconds</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Calendar className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Quick Booking</h3>
            <p className="text-gray-600">Schedule appointments instantly</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Star className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Verified Reviews</h3>
            <p className="text-gray-600">Read authentic patient feedback</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
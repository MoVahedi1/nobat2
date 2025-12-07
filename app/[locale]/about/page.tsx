'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Users, Target, Award, Clock, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const [locale, setLocale] = useState<string>('fa');
  const t = useTranslations();

  useEffect(() => {
    params.then(p => setLocale(p.locale));
  }, [params]);

  if (!locale) return null;

  const features = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'We prioritize your health and well-being above all else.',
    },
    {
      icon: Users,
      title: 'Expert Medical Team',
      description: 'Access to top-rated healthcare professionals with years of experience.',
    },
    {
      icon: Target,
      title: 'Advanced Technology',
      description: 'Cutting-edge medical technology for accurate diagnoses and treatments.',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Rigorous standards ensure highest quality of care.',
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock medical support when you need it most.',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your medical information is protected with advanced security measures.',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Verified Doctors' },
    { number: '1M+', label: 'Happy Patients' },
    { number: '50+', label: 'Specialties' },
    { number: '98%', label: 'Satisfaction Rate' },
  ];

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
    <Layout locale={locale}>
      <div className="container px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {t('about.title')}
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            {t('about.description')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              custom={index}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {t('about.mission')}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {t('about.missionText')}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe that everyone deserves access to quality healthcare, regardless of their location or circumstances. Our platform bridges the gap between patients and healthcare providers, making it easier than ever to receive the medical care you need.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {t('about.vision')}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {t('about.visionText')}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We envision a future where healthcare is proactive rather than reactive, where technology empowers both patients and doctors, and where quality medical care is accessible to everyone, everywhere.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose MediBook?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full text-center p-6 hover:shadow-lg transition-shadow">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-primary/5 to-primary/10 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to experience better healthcare?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied patients who have transformed their healthcare experience with MediBook.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => window.location.href = `/${locale}/doctors`}>
                Find a Doctor
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.location.href = `/${locale}/contact`}>
                Contact Us
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
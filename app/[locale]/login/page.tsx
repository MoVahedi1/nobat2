'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Layout } from '@/components/layout/Layout';
import { AuthForms } from '@/components/forms/AuthForms';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Shield, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const [locale, setLocale] = useState<string>('fa');
  const t = useTranslations();
  const router = useRouter();

  useEffect(() => {
    params.then(p => setLocale(p.locale));
  }, [params]);

  const handleAuthSuccess = () => {
    router.push(`/${locale}/dashboard`);
  };

  const features = [
    {
      icon: Heart,
      title: 'Quality Care',
      description: 'Access to top-rated healthcare professionals',
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Your medical information is always protected',
    },
    {
      icon: Users,
      title: 'Expert Doctors',
      description: 'Verified and experienced medical practitioners',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance when you need it',
    },
  ];

  if (!locale) return null;

  return (
    <Layout locale={locale}>
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center lg:text-left mb-8 lg:mb-0">
                <div className="flex items-center justify-center lg:justify-start space-x-2 mb-6">
                  <Heart className="h-10 w-10 text-primary" />
                  <span className="text-3xl font-bold">MediBook</span>
                </div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-6">
                  Welcome to MediBook
                </h1>
                
                <p className="text-xl text-gray-600 mb-8">
                  Your trusted platform for booking medical appointments with top-rated doctors. Join thousands of satisfied patients who have transformed their healthcare experience.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {feature.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <AuthForms onSuccess={handleAuthSuccess} />
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  By logging in, you agree to our{' '}
                  <a href="#" className="text-primary hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
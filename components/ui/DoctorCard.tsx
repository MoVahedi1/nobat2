'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Star, MapPin, Clock, DollarSign, Calendar } from 'lucide-react';
import { Doctor } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';

interface DoctorCardProps {
  doctor: Doctor;
  onBookClick?: (doctor: Doctor) => void;
  onViewProfile?: (doctor: Doctor) => void;
  className?: string;
}

export function DoctorCard({ doctor, onBookClick, onViewProfile, className }: DoctorCardProps) {
  const t = useTranslations();
  const [imageError, setImageError] = useState(false);

  const handleBookClick = () => {
    onBookClick?.(doctor);
  };

  const handleViewProfile = () => {
    onViewProfile?.(doctor);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start space-x-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                {doctor.image && !imageError ? (
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {doctor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
              </div>
              {doctor.available && (
                <Badge variant="secondary" className="absolute -bottom-1 -right-1 text-xs">
                  Available
                </Badge>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg leading-tight truncate">
                Dr. {doctor.name}
              </h3>
              <p className="text-muted-foreground text-sm">{doctor.specialty}</p>
              
              <div className="flex items-center space-x-1 mt-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{doctor.rating}</span>
                <span className="text-sm text-muted-foreground">
                  ({doctor.reviews} {t('doctors.reviews')})
                </span>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-3">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{doctor.location}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span>{doctor.experience} {t('doctors.years')}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4 flex-shrink-0" />
            <span>{formatPrice(doctor.price)}</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {doctor.languages.slice(0, 2).map((language) => (
              <Badge key={language} variant="outline" className="text-xs">
                {language}
              </Badge>
            ))}
            {doctor.languages.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{doctor.languages.length - 2}
              </Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-3 space-y-2">
          <Button
            onClick={handleBookClick}
            className="w-full"
            disabled={!doctor.available}
          >
            <Calendar className="h-4 w-4 mr-2" />
            {doctor.available ? t('common.bookNow') : 'Not Available'}
          </Button>
          
          <Button
            variant="outline"
            onClick={handleViewProfile}
            className="w-full"
          >
            {t('doctors.seeProfile')}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useDoctors } from '@/hooks/useDoctors';
import { specialties, locations } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface SearchFiltersProps {
  className?: string;
}

export function SearchFilters({ className }: SearchFiltersProps) {
  const t = useTranslations();
  const {
    searchTerm,
    setSearchTerm,
    selectedSpecialty,
    setSelectedSpecialty,
    selectedLocation,
    setSelectedLocation,
    selectedRating,
    setSelectedRating,
  } = useDoctors();

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSpecialty('');
    setSelectedLocation('');
    setSelectedRating(0);
  };

  const hasActiveFilters = selectedSpecialty || selectedLocation || selectedRating > 0;

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder={t('doctors.searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-2 w-full"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              {t('doctors.filterBy')}
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-1">
                  {[selectedSpecialty, selectedLocation, selectedRating > 0].filter(Boolean).length}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{t('doctors.filterBy')}</SheetTitle>
            </SheetHeader>
            <div className="space-y-6 mt-6">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('doctors.specialty')}
                </label>
                <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('doctors.allSpecialties')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">{t('doctors.allSpecialties')}</SelectItem>
                    {specialties.map((specialty) => (
                      <SelectItem key={specialty} value={specialty}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('doctors.location')}
                </label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('doctors.allLocations')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">{t('doctors.allLocations')}</SelectItem>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('doctors.rating')}
                </label>
                <Select value={selectedRating.toString()} onValueChange={(value) => setSelectedRating(Number(value))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any Rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Any Rating</SelectItem>
                    <SelectItem value="4">4+ Stars</SelectItem>
                    <SelectItem value="4.5">4.5+ Stars</SelectItem>
                    <SelectItem value="4.8">4.8+ Stars</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="flex-1"
                  disabled={!hasActiveFilters}
                >
                  <X className="h-4 w-4 mr-2" />
                  Clear
                </Button>
                <Button onClick={() => setIsFilterOpen(false)} className="flex-1">
                  Apply Filters
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedSpecialty && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedSpecialty}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => setSelectedSpecialty('')}
              />
            </Badge>
          )}
          {selectedLocation && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedLocation}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => setSelectedLocation('')}
              />
            </Badge>
          )}
          {selectedRating > 0 && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedRating}+ Stars
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => setSelectedRating(0)}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
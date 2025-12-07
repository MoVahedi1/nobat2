'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  locale: string;
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations();

  const footerLinks = {
    services: [
      { name: t('navigation.doctors'), href: `/${locale}/doctors` },
      { name: t('navigation.bookAppointment'), href: `/${locale}/book` },
      { name: t('navigation.dashboard'), href: `/${locale}/dashboard` },
    ],
    company: [
      { name: t('navigation.about'), href: `/${locale}/about` },
      { name: t('navigation.contact'), href: `/${locale}/contact` },
      { name: 'Privacy Policy', href: `/${locale}/privacy` },
      { name: 'Terms of Service', href: `/${locale}/terms` },
    ],
    contact: [
      { icon: Mail, text: 'mohammadvahediwork@gmail.com' },
      { icon: Phone, text: '+989392083721' },
      { icon: MapPin, text: 'Tehran, Iran' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">MediBook</span>
            </div>
            <p className="text-muted-foreground">
              {t('about.description')}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('contact.contactInfo')}</h3>
            <div className="space-y-3">
              {footerLinks.contact.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center space-x-3 text-muted-foreground">
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 MediBook. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
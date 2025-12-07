import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedDoctors } from '@/components/sections/FeaturedDoctors';
import { Testimonials } from '@/components/sections/Testimonials';
import { HowItWorks } from '@/components/sections/HowItWorks';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <Layout locale={locale}>
      <HeroSection locale={locale} />
      <FeaturedDoctors locale={locale} />
      <HowItWorks locale={locale} />
      <Testimonials locale={locale} />
    </Layout>
  );
}
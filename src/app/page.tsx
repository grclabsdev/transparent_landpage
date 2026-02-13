import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/header';
import { Hero } from '@/components/Hero';
import { IndustrySelector } from '@/components/IndustrySelector';
import { Pricing } from '@/components/Pricing';
import { Process } from '@/components/Process';

export default function Page() {
  return (
    <main className='flex flex-col w-full overflow-x-hidden'>
      <Hero />
      <IndustrySelector />
      <Process />
      <Pricing />
      <CTA />
    </main>
  );
}

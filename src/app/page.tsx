import Header from '@/components/header';
import HeroSection from '@/components/landing-hero';
import FeaturesSection from '@/components/landing-features';
import CtaSection from '@/components/landing-cta';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

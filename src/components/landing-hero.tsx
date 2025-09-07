import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative bg-background pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight text-foreground">
          Beyond Tracking. <br className="hidden md:block" />
          Understand Your Hormonal Blueprint.
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          HerCycle is the AI-powered companion that adapts to your unique cycle—regular or irregular—to provide personalized insights for fertility, health, and PCOS management.
        </p>
        <div className="mt-10">
          <Button size="lg" asChild className="shadow-lg transition-transform hover:scale-105">
            <Link href="/signup">Get Started for Free</Link>
          </Button>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 mt-16">
        <div className="relative aspect-[16/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-lg shadow-2xl">
          <Image
            src="https://picsum.photos/1200/500"
            alt="Empowered women"
            fill
            className="object-cover"
            data-ai-hint="Indian women health"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

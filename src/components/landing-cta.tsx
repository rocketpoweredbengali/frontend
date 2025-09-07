import Link from 'next/link';
import { Button } from '@/components/ui/button';

const CtaSection = () => {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
          Ready to Take Control of Your Health?
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground text-lg">
          Join thousands of women who are transforming their health with personalized, AI-driven insights from HerCycle.
        </p>
        <div className="mt-10">
          <Button size="lg" asChild className="shadow-lg transition-transform hover:scale-105">
            <Link href="/signup">Sign Up for Free</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;

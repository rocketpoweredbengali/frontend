import { BrainCircuit, Salad, Target, HeartPulse, ClipboardPlus, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: BrainCircuit,
    title: 'Adaptive AI',
    description: "Our AI learns your body's patterns, providing pinpoint predictions for irregular PCOS cycles.",
  },
  {
    icon: Salad,
    title: 'Hyper-Local Nutrition',
    description: 'Get meal plans based on local, seasonal Indian foods that support your hormonal health.',
  },
  {
    icon: Target,
    title: 'Precision Fertility',
    description: 'Accurately pinpoint your fertile window using biometric data for conception or natural contraception.',
  },
  {
    icon: HeartPulse,
    title: 'Wellness Hub',
    description: 'Access curated yoga, meditation, and fitness routines that align with your cycle phases.',
  },
  {
    icon: ClipboardPlus,
    title: 'Doctor-Ready Reports',
    description: 'Export a clear summary of your health data to make your doctor visits more effective.',
  },
  {
    icon: MessageCircle,
    title: 'Maitri AI Chat',
    description: 'Chat with your personal AI health assistant for instant answers and support.',
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
            Everything You Need for Total Cycle Control
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            HerCycle combines cutting-edge AI with holistic wellness tools to empower you at every stage of your cycle.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-secondary p-4 rounded-full w-fit">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4 font-semibold text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

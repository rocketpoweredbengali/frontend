'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Progress } from '@/components/ui/progress';
import Logo from '@/components/logo';
import { cn } from '@/lib/utils';

const goals = [
  'Track My Cycle & Symptoms',
  'Get Pregnant',
  'Manage My PCOS',
  'Avoid Pregnancy',
];

const healthConditions = [
  'Polycystic Ovary Syndrome (PCOS)',
  'Endometriosis',
  'Fibroids',
  'None of the above',
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [lastPeriodDate, setLastPeriodDate] = useState<Date | undefined>(new Date());
  
  const totalSteps = 3;
  const progress = (step / (totalSteps + 1)) * 100;

  const handleNext = () => setStep((s) => Math.min(s + 1, totalSteps + 1));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold">Welcome! What's your main goal for using HerCycle?</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map((goal) => (
                <Card
                  key={goal}
                  onClick={() => setSelectedGoal(goal)}
                  className={cn(
                    'cursor-pointer transition-all hover:shadow-lg',
                    selectedGoal === goal ? 'ring-2 ring-primary shadow-lg' : 'shadow-md'
                  )}
                >
                  <CardContent className="p-6 text-lg font-medium">{goal}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Your Cycle Basics</h2>
            <div className="space-y-4">
              <Label>When did your last period start?</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    {lastPeriodDate ? lastPeriodDate.toLocaleDateString() : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={lastPeriodDate} onSelect={setLastPeriodDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cycle-length">How long is your typical cycle?</Label>
              <Input id="cycle-length" type="number" defaultValue="28" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="period-length">How long does your period usually last?</Label>
              <Input id="period-length" type="number" defaultValue="5" />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Health Profile</h2>
            <p className="text-center text-muted-foreground">Have you been diagnosed with any of the following?</p>
            <div className="space-y-4">
              {healthConditions.map((condition) => (
                <div key={condition} className="flex items-center space-x-3 rounded-lg border p-4 shadow-sm">
                  <Checkbox id={condition} />
                  <Label htmlFor={condition} className="text-base font-normal">
                    {condition}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="text-center flex flex-col items-center">
            <div className="bg-primary/20 rounded-full p-4">
              <Check className="h-12 w-12 text-primary" />
            </div>
            <h2 className="mt-6 text-2xl font-bold">Great, you're all set!</h2>
            <p className="mt-2 text-muted-foreground">We're personalizing your HerCycle experience.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="absolute top-8 left-8">
        <Logo />
      </div>
      <div className="w-full max-w-2xl">
        <Progress value={progress} className="mb-8" />
        <Card className="shadow-lg">
          <CardContent className="p-8 md:p-12">
            {renderStep()}
          </CardContent>
        </Card>
        <div className="mt-8 flex justify-between">
          {step > 1 && step <= totalSteps ? (
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
          ) : <div />}
          
          {step <= totalSteps ? (
            <Button onClick={handleNext}>
              {step === totalSteps ? 'Finish' : 'Continue'}
            </Button>
          ) : (
            <Button className="w-full" onClick={() => router.push('/dashboard')}>
              Go to My Dashboard
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Salad, HeartPulse, MessageCircle, Calendar } from 'lucide-react';
import { useUser } from '@clerk/nextjs';

const CycleWidget = () => (
  <Card className="shadow-md flex flex-col items-center justify-center text-center p-8 aspect-square relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
    <div className="absolute inset-0 w-full h-full border-[16px] border-primary/20 rounded-full scale-110"></div>
    <div className="absolute inset-8 w-auto h-auto border-8 border-primary/50 rounded-full"></div>
    <div className="relative z-10">
      <p className="text-muted-foreground text-lg">Day</p>
      <p className="text-7xl font-bold text-primary">14</p>
      <p className="mt-2 text-lg font-medium text-foreground">Predicted Fertile Window</p>
    </div>
  </Card>
);

const DailyLogCard = () => (
  <Card className="shadow-md">
    <CardHeader>
      <CardTitle>How are you feeling today?</CardTitle>
    </CardHeader>
    <CardContent>
      <Button className="w-full">Log Symptoms & Mood</Button>
    </CardContent>
  </Card>
);

const AiInsightCard = () => (
  <Card className="shadow-md bg-secondary">
    <CardHeader>
      <CardTitle>Your Daily Insight</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">Your energy levels may be at their peak during ovulation. It's a great day for a high-intensity workout.</p>
    </CardContent>
  </Card>
);

const quickAccessItems = [
    { title: "Plan Your Meals", icon: Salad, href: "#" },
    { title: "Find Your Flow", icon: HeartPulse, href: "#" },
    { title: "Chat with Maitri", icon: MessageCircle, href: "#" },
    { title: "View Your Calendar", icon: Calendar, href: "#" },
]

const QuickAccessGrid = () => (
    <div className="grid grid-cols-2 gap-4">
        {quickAccessItems.map(item => (
            <Link href={item.href} key={item.title}>
                <Card className="shadow-md hover:shadow-lg transition-shadow hover:bg-secondary/50 h-full">
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                        <item.icon className="w-8 h-8 text-primary" />
                        <p className="font-medium text-sm">{item.title}</p>
                    </CardContent>
                </Card>
            </Link>
        ))}
    </div>
)

export default function DashboardPage() {
  const { user } = useUser();
  
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Good Morning, {user?.firstName || 'Ananya'}!
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <CycleWidget />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <DailyLogCard />
          <AiInsightCard />
          <QuickAccessGrid />
        </div>
      </div>
    </div>
  );
}

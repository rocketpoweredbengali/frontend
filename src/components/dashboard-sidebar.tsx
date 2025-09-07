'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  Sparkles,
  Salad,
  HeartPulse,
  MessageCircle,
  Stethoscope,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { useUser } from '@clerk/nextjs';
import Logo from '@/components/logo';

const pcosUser = true; // This would come from user data

const mainNav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/calendar', label: 'Calendar', icon: Calendar },
  { href: '/dashboard/insights', label: 'Insights', icon: Sparkles },
];

const wellnessNav = [
  { href: '/dashboard/nutrition', label: 'Nutrition', icon: Salad },
  { href: '/dashboard/wellness', label: 'Wellness', icon: HeartPulse },
  { href: '/dashboard/maitri', label: 'Maitri AI', icon: MessageCircle },
];

const pcosNav = [
  { href: '/dashboard/pcos-hub', label: 'PCOS Prediction Hub', icon: Stethoscope },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>TRACKING</SidebarGroupLabel>
          <SidebarMenu>
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname === item.href}>
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>WELLNESS</SidebarGroupLabel>
          <SidebarMenu>
            {wellnessNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname === item.href}>
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {pcosUser && (
          <SidebarGroup>
            <SidebarGroupLabel>PCOS HUB</SidebarGroupLabel>
            <SidebarMenu>
              {pcosNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3 p-2 rounded-lg bg-secondary">
          <div className="overflow-hidden">
            <p className="font-semibold truncate">{user?.fullName || 'User'}</p>
            <p className="text-xs text-muted-foreground truncate">Premium User</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

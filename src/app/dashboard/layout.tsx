import DashboardSidebar from '@/components/dashboard-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { UserButton } from '@clerk/nextjs';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <DashboardSidebar />
        <SidebarInset>
          <div className="absolute top-4 right-4">
            <UserButton afterSignOutUrl="/" />
          </div>
          {children}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

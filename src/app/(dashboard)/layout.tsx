'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bed,
  ClipboardPlus,
  LayoutGrid,
  Monitor,
  UserPlus,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { DashboardHeader } from '@/components/dashboard-header';

const menuItems = [
  { href: '/', label: 'Аналитика', icon: LayoutGrid },
  { href: '/referrals', label: 'Направления', icon: ClipboardPlus },
  { href: '/admissions', label: 'Приёмный покой', icon: UserPlus },
  { href: '/beds', label: 'Коечный фонд', icon: Bed },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="size-7 text-primary" />
            <h1 className="text-lg font-semibold text-primary">HospitalFlow</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
             <SidebarMenuItem>
                <Link href="/queue-display" target="_blank" legacyBehavior passHref>
                  <SidebarMenuButton
                    tooltip="Публичное табло"
                  >
                    <Monitor />
                    <span>Публичное табло</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

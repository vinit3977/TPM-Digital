'use client';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import {
  LayoutGrid,
  Truck,
  FileText,
  Users,
  BarChart2,
  Settings,
  HelpCircle,
  FilePlus,
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: <LayoutGrid /> },
  { href: '/consignments', label: 'Consignments', icon: <Truck /> },
  { href: '/invoices', label: 'Invoices', icon: <FileText /> },
  { href: '/register', label: 'Daily Register', icon: <FilePlus /> },
  { href: '/drivers', label: 'Driver Accounting', icon: <Users /> },
  { href: '/reports', label: 'Reports', icon: <BarChart2 /> },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Truck className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold text-sidebar-foreground">
            TPM Digital
          </h1>
        </Link>
      </SidebarHeader>

      <div className="flex-1 overflow-y-auto">
        <SidebarMenu className="p-2">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                  asChild
                >
                  <div>
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>

      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings">
              <SidebarMenuButton
                isActive={isActive('/settings')}
                tooltip="Settings"
                 asChild
              >
                <div>
                  <Settings />
                  <span>Settings</span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <Link href="/help">
                <SidebarMenuButton
                  isActive={isActive('/help')}
                  tooltip="Help & Support"
                   asChild
                >
                  <div>
                    <HelpCircle />
                    <span>Help & Support</span>
                  </div>
                </SidebarMenuButton>
              </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}

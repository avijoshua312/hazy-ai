
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, Bike, Footprints, Settings, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/run', label: 'Run', icon: Footprints },
  { href: '/bike', label: 'Bike', icon: Bike },
  { href: '/other', label: 'Other', icon: Bot },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();


  // A simple mapping for now, can be expanded
  let activeTab = '/';
  if (pathname.startsWith('/run')) activeTab = '/run';
  if (pathname.startsWith('/bike')) activeTab = '/bike';
  if (pathname.startsWith('/other')) activeTab = '/other';
  if (pathname.startsWith('/settings')) activeTab = '/settings';

  if (!user) {
    return <>{children}</>;
  }


  return (
    <div className="min-h-screen bg-background">
      <main className="pb-20">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t p-2 flex justify-around z-50">
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            <Button
              variant="ghost"
              className={cn(
                'flex flex-col items-center h-auto p-2 space-y-1',
                activeTab === item.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs">{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>
    </div>
  );
}

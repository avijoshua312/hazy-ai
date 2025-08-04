import type {Metadata} from 'next';
import { PT_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/use-auth';
import { WorkoutProvider } from '@/hooks/use-workouts';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});

export const metadata: Metadata = {
  title: 'Hazy',
  description: 'Your personal fitness tracker and AI coach.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ptSans.variable} font-sans bg-background`}>
        <AuthProvider>
          <WorkoutProvider>
            <div className="pb-20 md:pb-0">{children}</div>
            <Toaster />
          </WorkoutProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

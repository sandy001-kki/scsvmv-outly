import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster";
import { DesktopNav } from '@/components/desktop-nav';
import { MobileNav } from '@/components/mobile-nav';

export const metadata: Metadata = {
  title: 'Student local outpass',
  description: 'Streamlined outpass management system for residents and admins.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <div className="relative flex min-h-screen">
          <DesktopNav />
          <div className="flex flex-1 flex-col">
            <MobileNav />
            <main className="flex-1 p-4 pt-6 md:p-8 lg:p-10">{children}</main>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}

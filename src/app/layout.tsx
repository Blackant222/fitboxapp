// src/app/layout.tsx
'use client';

import type {Metadata} from 'next';
import './globals.css';
import {cn} from '@/lib/utils';
import {Toaster} from '@/components/ui/toaster';
import {ThemeProvider} from '@/components/theme-provider';
import {SiteHeader} from '@/components/site-header';
import {BottomNav} from '@/components/bottom-nav';
import {DataProvider} from '@/hooks/use-data';
import {usePathname} from 'next/navigation';
import {AuthHeader} from '@/components/auth-header';

// This function would normally be a part of the component, but we define metadata statically.
// In a real app, you might fetch this dynamically.
// export const metadata: Metadata = {
//   title: 'فیت‌باکس | FitBox',
//   description: 'اپلیکیشن جامع фитнес و تندرستی شما',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const authRoutes = [
    '/login',
    '/signup',
    '/forgot-password',
    '/onboarding',
  ];
  const isAuthRoute =
    authRoutes.includes(pathname) || pathname.startsWith('/reset-password') || pathname.startsWith('/invite');

  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <title>فیت‌باکس | FitBox</title>
        <meta name="description" content="اپلیکیشن جامع фитнес و تندرستی شما" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn('min-h-screen bg-background font-body antialiased')}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <DataProvider>
            <div className="relative flex min-h-screen flex-col">
              <div className="max-w-md mx-auto flex flex-col min-h-screen w-full">
                {isAuthRoute ? <AuthHeader /> : <SiteHeader />}
                <main
                  className={cn(
                    'flex-1 overflow-y-auto w-full px-4',
                    isAuthRoute ? 'pt-20' : 'pb-20 pt-20'
                  )}
                >
                  {children}
                </main>
                {!isAuthRoute && <BottomNav />}
              </div>
            </div>
            <Toaster />
          </DataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


// src/app/layout.tsx
'use client';

import './globals.css';
import {cn} from '@/lib/utils';
import {Toaster} from '@/components/ui/toaster';
import {ThemeProvider} from '@/components/theme-provider';
import {SiteHeader} from '@/components/site-header';
import {BottomNav} from '@/components/bottom-nav';
import {DataProvider} from '@/hooks/use-data';
import {usePathname} from 'next/navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const noNavRoutes = [
    '/onboarding',
    '/invite/[teamId]'
  ];
  const isNoNavRoute = noNavRoutes.some(path => {
    if (path.includes('[teamId]')) {
      return new RegExp(`^${path.replace('[teamId]', '[^/]+')}$`).test(pathname);
    }
    return pathname === path;
  });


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
                {!isNoNavRoute && <SiteHeader />}
                <main
                  className={cn(
                    'flex-1 overflow-y-auto w-full px-4',
                    isNoNavRoute ? 'pt-8' : 'pb-20 pt-20'
                  )}
                >
                  {children}
                </main>
                {!isNoNavRoute && <BottomNav />}
              </div>
            </div>
            <Toaster />
          </DataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type {Metadata} from 'next';
import './globals.css';
import {cn} from '@/lib/utils';
import {Toaster} from '@/components/ui/toaster';
import {ThemeProvider} from '@/components/theme-provider';
import {SiteHeader} from '@/components/site-header';
import {BottomNav} from '@/components/bottom-nav';
import {DataProvider} from '@/hooks/use-data';

export const metadata: Metadata = {
  title: 'فیت‌باکس | FitBox',
  description: 'اپلیکیشن جامع фитнес و تندرستی شما',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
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
                <SiteHeader />
                <main className="flex-1 overflow-y-auto pb-20 pt-16 px-4">
                  {children}
                </main>
                <BottomNav />
              </div>
            </div>
            <Toaster />
          </DataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

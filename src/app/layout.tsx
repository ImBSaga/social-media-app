import localFont from 'next/font/local';
import clsx from 'clsx';
import type { Metadata } from 'next';
import './globals.css';

// Providers
import { AppProvider } from '@/providers/app-providers';

// Toast
import { Toaster } from '@/components/ui/atoms/sonner';

// Font
const sfPro = localFont({
  src: '../../public/fonts/SF-Pro.ttf',
  variable: '--font-sf-pro',
});

export const metadata: Metadata = {
  title: 'Social Media App',
  description: 'Social Media App',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={clsx(sfPro.variable, 'antialiased')}>
        <Toaster />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

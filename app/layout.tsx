import Header from '@/components/sections/Header';
import { cn } from '@/utils/cn';
import type { Metadata } from 'next';
import { Calistoga, Inter } from 'next/font/google';
import './globals.css';
import Footer from '@/components/sections/Footer';
import CallButton from '@/components/CallButton';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const calistoga = Calistoga({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: "Xuan Trong's Portfolio",
  description: 'A portfolio website showcasing projects and skills.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          `bg-gray-900 font-sans text-white antialiased`,
          inter.variable,
          calistoga.variable
        )}
      >
        <Header />
        {children}
        <Footer />
        <CallButton phoneNumber="+1234567890" />
      </body>
    </html>
  );
}

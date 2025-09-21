import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import { Inter } from 'next/font/google';
import './globals.css';

export const metadata: Metadata = {
  title: 'Contactable',
  description: 'A modern contact book application.',
};

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

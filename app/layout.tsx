import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Palm | Rooftop Dining & Restaurant in New Delhi',
  description: 'Discover The Palm, a premier rooftop dining destination in New Delhi for thoughtfully crafted dishes, refreshing drinks, warm hospitality, and memorable dining experiences.',
  icons: {
    icon: '/logo-light.original.png',
    shortcut: '/logo-light.original.png',
    apple: '/logo-light.original.png',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="w-full max-w-full overflow-x-hidden">
      <body className="w-full max-w-full overflow-x-hidden">{children}</body>
    </html>
  );
}

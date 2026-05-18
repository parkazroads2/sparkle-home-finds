import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sparkle Home Finds - Best Cleaning Products & Gadgets',
  description: 'Discover the best cleaning products, gadgets, and home cleaning tips. Smart solutions for a sparkling home.',
  keywords: 'cleaning products, home gadgets, robot vacuum, carpet cleaner, cleaning tools',
  authors: [{ name: 'Sparkle Home Finds' }],
  openGraph: {
    title: 'Sparkle Home Finds - Best Cleaning Products & Gadgets',
    description: 'Discover the best cleaning products, gadgets, and home cleaning tips.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sparkle Home Finds',
    description: 'Discover the best cleaning products, gadgets, and home cleaning tips.',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0284c7',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0284c7" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BridalVerse — Your Bridal Dream. Your Way.',
  description: 'AI-powered Indian bridal styling platform. Upload your photo, explore hundreds of authentic Indian bridal looks, and build your complete bridal identity before buying anything.',
  keywords: ['Indian bridal looks', 'AI bridal stylist', 'Indian wedding outfit', 'bridal lehenga', 'bridal saree', 'Indian bridal jewellery', 'bridal makeup India'],
  openGraph: {
    title: 'BridalVerse — Your Bridal Dream. Your Way.',
    description: 'The AI-powered Indian bridal fashion house.',
    url: 'https://bridalverse.in',
    type: 'website',
  },
  alternates: { canonical: 'https://bridalverse.in' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}

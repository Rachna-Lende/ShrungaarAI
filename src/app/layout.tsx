import { GoogleAnalytics } from '@next/third-parties/google';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], variable: '--serif' });
const sans = Inter({ subsets: ['latin'], variable: '--sans' });

export const metadata = {
  metadataBase: new URL('https://shrungaarai.in'),
  openGraph: { siteName: 'Shrungaar AI', type: 'website', images: ['/assets/thumbs/model-f-punjabi-phulkari.webp'] },
  title: 'Shrungaar AI — Virtual Indian Fashion Studio',
  description: 'Try Indian outfits and jewellery on diverse models. Every shade. Every tradition. Every kind of beautiful.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>{children}</body>
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}

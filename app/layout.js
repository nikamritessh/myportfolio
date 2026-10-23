import './globals.css';
import './mobile.css';
import { Fraunces, Outfit } from 'next/font/google';
import { Agentation } from 'agentation';
import SiteChrome from './components/SiteChrome';

const sans = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

const serif = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});

export const metadata = {
  metadataBase: new URL('https://riteshnikam.dev'),
  title: {
    default: 'Ritesh Nikam — Full Stack AI Engineer',
    template: '%s — Ritesh Nikam',
  },
  description:
    'Full Stack AI Engineer building production-ready AI products with LLMs, Voice AI, automation, FastAPI, and Next.js. Available for full-time opportunities.',
  keywords: [
    'Ritesh Nikam',
    'Full Stack Developer',
    'AI Engineer',
    'LLM Engineer',
    'Next.js',
    'FastAPI',
    'AI Automation',
  ],
  authors: [{ name: 'Ritesh Nikam' }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-icon', type: 'image/png', sizes: '180x180' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'Ritesh Nikam — Full Stack AI Engineer',
    description:
      'Building AI products that automate businesses — LLMs, Voice AI, automation, and modern cloud infrastructure.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ritesh Nikam — Full Stack AI Engineer',
    description: 'Building AI products that automate businesses.',
  },
};

export const viewport = {
  themeColor: '#f5f0e7',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#f5f0e7" />
      </head>
      <body suppressHydrationWarning>
        <SiteChrome>{children}</SiteChrome>
        <div className="agentation-root">
          <Agentation />
        </div>
      </body>
    </html>
  );
}

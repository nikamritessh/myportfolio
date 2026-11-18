import './globals.css';
import './mobile.css';
import { Inter, JetBrains_Mono } from 'next/font/google';
import SiteChrome from './components/SiteChrome';
import AgentationDev from './components/AgentationDev';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata = {
  metadataBase: new URL('https://riteshnikam.dev'),
  title: {
    default: 'Ritesh Nikam — Full Stack AI Engineer',
    template: '%s — Ritesh Nikam',
  },
  description:
    'Full Stack AI Engineer building production-ready AI products with LLMs, Voice AI, automation, FastAPI, and Next.js.',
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
  themeColor: '#fafafa',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#fafafa" />
      </head>
      <body suppressHydrationWarning>
        <SiteChrome>{children}</SiteChrome>
        <AgentationDev />
      </body>
    </html>
  );
}

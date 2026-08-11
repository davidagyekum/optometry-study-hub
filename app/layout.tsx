import type { Metadata } from 'next';
import './globals.css';
import './analytics.css';

export const metadata: Metadata = {
  title: 'Optometry Study Hub',
  description: 'Lecture-based optometry notes, instructional figures, a Practice Hub and private device-local Progress Hub across six courses.',
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  openGraph: {
    title: 'Optometry Study Hub',
    description: 'Six courses with clear notes, private practice and device-local progress.',
    images: [{ url: '/og.png', width: 1680, height: 941, alt: 'Optometry Study Hub' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Optometry Study Hub',
    description: 'Six courses with clear notes, private practice and device-local progress.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

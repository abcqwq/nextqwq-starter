import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';

import { displayFont, sansFont } from '@/fonts';
import { ThemeProvider } from '@/providers/ThemeProvider';

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f5f8' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0e12' }
  ]
};

export const metadata: Metadata = {
  title: 'nextqwq starter',
  description:
    'Personal Next.js UI starter with CSS Modules, design tokens, and Base UI.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${displayFont.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

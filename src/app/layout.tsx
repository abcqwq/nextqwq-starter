import type { Metadata } from 'next';
import '@/app/globals.css';

import { displayFont, sansFont } from '@/fonts';
import { ThemeProvider } from '@/providers/ThemeProvider';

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

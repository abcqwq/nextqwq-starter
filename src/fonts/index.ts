import { Corben, Inter } from 'next/font/google';

export const sansFont = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

export const displayFont = Corben({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-display'
});

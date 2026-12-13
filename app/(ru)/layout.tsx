import type { Metadata } from 'next';
import Document from '../../components/Document';
import { siteMetadata } from '../../lib/meta';

// One of four root layouts (ru, en, fr, es); this one serves the original Russian URLs.
export const metadata: Metadata = siteMetadata('ru');

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Document locale="ru">{children}</Document>;
}

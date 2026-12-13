import type { Metadata } from 'next';
import Document from '../../components/Document';
import { siteMetadata } from '../../lib/meta';

// One of four root layouts (ru, en, fr, es); this one serves the English URLs under /en.
export const metadata: Metadata = siteMetadata('en');

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Document locale="en">{children}</Document>;
}

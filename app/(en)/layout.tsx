import type { Metadata } from 'next';
import Document from '../../components/Document';
import { siteMetadata } from '../../lib/meta';

export const metadata: Metadata = siteMetadata('en');

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Document locale="en">{children}</Document>;
}

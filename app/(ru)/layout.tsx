import type { Metadata } from 'next';
import Document from '../../components/Document';
import { siteMetadata } from '../../lib/meta';

export const metadata: Metadata = siteMetadata('ru');

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Document locale="ru">{children}</Document>;
}

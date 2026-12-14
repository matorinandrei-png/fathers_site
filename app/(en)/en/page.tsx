import type { Metadata } from 'next';
import HomePage from '../../../components/HomePage';
import { languageMetadata } from '../../../lib/meta';

export const metadata: Metadata = languageMetadata('en');

export default function Page() {
  return <HomePage locale="en"/>;
}

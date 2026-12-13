import type { Metadata } from 'next';
import HomePage from '../../../components/HomePage';
import { languageMetadata } from '../../../lib/meta';

export const metadata: Metadata = languageMetadata('/');

export default function Page() {
  return <HomePage locale="en"/>;
}

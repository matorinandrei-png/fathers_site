import type { Metadata } from 'next';
import ThoughtsPage from '../../../components/ThoughtsPage';
import { ui } from '../../../lib/i18n';
import { pageMetadata } from '../../../lib/meta';

const t = ui('ru').thoughts;

export const metadata: Metadata = pageMetadata('ru', '/thoughts', t.metaTitle, t.metaDescription);

export default function Page() {
  return <ThoughtsPage locale="ru"/>;
}

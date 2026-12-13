import type { Metadata } from 'next';
import ThoughtsPage from '../../../../components/ThoughtsPage';
import { ui } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/meta';

const t = ui('en').thoughts;

export const metadata: Metadata = pageMetadata('en', '/thoughts', t.metaTitle, t.metaDescription);

export default function Page() {
  return <ThoughtsPage locale="en"/>;
}

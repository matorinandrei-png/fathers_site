import type { Metadata } from 'next';
import ThoughtsPage from '../../../../components/ThoughtsPage';
import { ui } from '../../../../lib/i18n';

const t = ui('en').thoughts;

export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function Page() {
  return <ThoughtsPage locale="en"/>;
}

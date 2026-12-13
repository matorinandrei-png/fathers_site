import type { Metadata } from 'next';
import WorksPage from '../../../../components/WorksPage';
import { ui } from '../../../../lib/i18n';

export const metadata: Metadata = { title: ui('en').works.metaTitle };

export default function Page() {
  return <WorksPage locale="en"/>;
}

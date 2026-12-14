import type { Metadata } from 'next';
import WorksPage from '../../../../components/WorksPage';
import { ui } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/meta';

const t = ui('fr').works;

export const metadata: Metadata = pageMetadata('fr', '/works', t.metaTitle, t.metaDescription);

export default function Page() {
  return <WorksPage locale="fr"/>;
}
import type { Metadata } from 'next';
import WorksPage from '../../../../components/WorksPage';
import { ui } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/meta';

const t = ui('es').works;

export const metadata: Metadata = pageMetadata('es', '/works', t.metaTitle, t.metaDescription);

export default function Page() {
  return <WorksPage locale="es"/>;
}
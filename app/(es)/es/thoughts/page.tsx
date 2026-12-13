import type { Metadata } from 'next';
import ThoughtsPage from '../../../../components/ThoughtsPage';
import { ui } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/meta';

const t = ui('es').thoughts;

export const metadata: Metadata = pageMetadata('es', '/thoughts', t.metaTitle, t.metaDescription);

export default function Page() {
  return <ThoughtsPage locale="es"/>;
}
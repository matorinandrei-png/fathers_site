import type { Metadata } from 'next';
import ThoughtsPage from '../../../../components/ThoughtsPage';
import { ui } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/meta';

const t = ui('fr').thoughts;

export const metadata: Metadata = pageMetadata('fr', '/thoughts', t.metaTitle, t.metaDescription);

export default function Page() {
  return <ThoughtsPage locale="fr"/>;
}
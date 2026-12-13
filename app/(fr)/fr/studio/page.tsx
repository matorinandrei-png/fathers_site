import type { Metadata } from 'next';
import StudioPage from '../../../../components/StudioPage';
import { ui } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/meta';

const t = ui('fr').studio;

export const metadata: Metadata = pageMetadata('fr', '/studio', t.metaTitle, t.metaDescription);

export default function Page() {
  return <StudioPage locale="fr"/>;
}
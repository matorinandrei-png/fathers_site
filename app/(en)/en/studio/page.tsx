import type { Metadata } from 'next';
import StudioPage from '../../../../components/StudioPage';
import { ui } from '../../../../lib/i18n';

const t = ui('en').studio;

export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function Page() {
  return <StudioPage locale="en"/>;
}

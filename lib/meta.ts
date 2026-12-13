import type { Metadata } from 'next';
import { ui, type Locale } from './i18n';

export function siteMetadata(locale: Locale): Metadata {
  const { meta } = ui(locale);
  return {
    title: { default: meta.titleDefault, template: meta.titleTemplate },
    description: meta.description,
  };
}

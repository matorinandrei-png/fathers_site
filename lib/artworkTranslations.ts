import type { Locale } from './i18n';

// French and Spanish catalog data. Russian and English live in artworks.json.
export type ArtworkTranslation = {
  title: string;
  size?: string | null;
  medium?: string | null;
};

const fr: Record<string, ArtworkTranslation> = {
  tenderness: { title: 'Tendresse', size: '60 × 50 cm', medium: 'Acrylique, technique mixte' },
  'red-flowers': { title: 'Énergie des fleurs rouges' },
  doubt: { title: 'Doute', size: '50 × 40 cm', medium: 'Acrylique, technique mixte' },
  pressure: { title: 'Pression', size: '70 × 50 cm', medium: 'Acrylique, technique mixte' },
  revival: { title: 'Renouveau', size: 'Deux toiles, 60 × 30 cm chacune', medium: 'Acrylique, pâte texturée, technique mixte' },
  'night-lanterns': { title: 'Lanternes de nuit', size: '50 × 40 cm', medium: 'Acrylique, technique mixte' },
  fall: { title: 'Automne. L’année vers le coucher du soleil', size: '50 × 40 cm', medium: 'Peinture 3D en relief, acrylique, pâte texturée, technique mixte' },
  'wedding-thoughts': { title: 'Pensées avant le mariage', size: 'Deux toiles, 50 × 70 cm chacune', medium: 'Acrylique, technique mixte' },
  'cold-enchantment': { title: 'Envoûtement froid', size: '50 × 60 cm', medium: 'Acrylique, technique mixte' },
  crossroads: { title: 'Carrefour', size: '50 × 70 cm', medium: 'Acrylique, technique mixte' },
  waltz: { title: 'Valse', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  hello: { title: 'Bonjour', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  aside: { title: 'À l’écart', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  sommelier: { title: 'Sommelier', size: '40 × 30 cm', medium: 'Acrylique, technique mixte' },
  'far-away': { title: 'Quelque part au loin', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  depth: { title: 'Profondeur', size: '40 × 30 cm', medium: 'Acrylique, technique mixte' },
  reaction: { title: 'Réaction', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  cold: { title: 'Froid', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  beginning: { title: 'Cela a commencé', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  awakening: { title: 'Éveil', size: '50 × 50 cm', medium: 'Acrylique, technique mixte' },
  shadows: { title: 'Déchaînement des ombres', size: '70 × 50 cm', medium: 'Acrylique, technique mixte' },
};

const es: Record<string, ArtworkTranslation> = {
  tenderness: { title: 'Ternura', size: '60 × 50 cm', medium: 'Acrílico, técnica mixta' },
  'red-flowers': { title: 'Energía de las flores rojas' },
  doubt: { title: 'Duda', size: '50 × 40 cm', medium: 'Acrílico, técnica mixta' },
  pressure: { title: 'Presión', size: '70 × 50 cm', medium: 'Acrílico, técnica mixta' },
  revival: { title: 'Renacer', size: 'Dos lienzos, 60 × 30 cm cada uno', medium: 'Acrílico, pasta texturizada, técnica mixta' },
  'night-lanterns': { title: 'Farolillos nocturnos', size: '50 × 40 cm', medium: 'Acrílico, técnica mixta' },
  fall: { title: 'Otoño. El año hacia el atardecer', size: '50 × 40 cm', medium: 'Pintura 3D en relieve, acrílico, pasta texturizada, técnica mixta' },
  'wedding-thoughts': { title: 'Pensamientos antes de la boda', size: 'Dos lienzos, 50 × 70 cm cada uno', medium: 'Acrílico, técnica mixta' },
  'cold-enchantment': { title: 'Encanto frío', size: '50 × 60 cm', medium: 'Acrílico, técnica mixta' },
  crossroads: { title: 'Encrucijada', size: '50 × 70 cm', medium: 'Acrílico, técnica mixta' },
  waltz: { title: 'Vals', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  hello: { title: 'Hola', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  aside: { title: 'Aparte', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  sommelier: { title: 'Sumiller', size: '40 × 30 cm', medium: 'Acrílico, técnica mixta' },
  'far-away': { title: 'En algún lugar lejano', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  depth: { title: 'Profundidad', size: '40 × 30 cm', medium: 'Acrílico, técnica mixta' },
  reaction: { title: 'Reacción', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  cold: { title: 'Frío', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  beginning: { title: 'Ha comenzado', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  awakening: { title: 'Despertar', size: '50 × 50 cm', medium: 'Acrílico, técnica mixta' },
  shadows: { title: 'Estallido de sombras', size: '70 × 50 cm', medium: 'Acrílico, técnica mixta' },
};

const translations = { fr, es };

export function artworkTranslation(slug: string, locale: Locale): ArtworkTranslation | null {
  if (locale !== 'fr' && locale !== 'es') return null;
  return translations[locale][slug] ?? null;
}


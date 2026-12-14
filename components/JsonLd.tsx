export default function JsonLd({ data }: { data: unknown }) {
  // Escape "<" so catalog data can never close the script element early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

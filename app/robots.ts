import type { MetadataRoute } from 'next';
import { absoluteUrl, siteOrigin } from '../lib/seo';

// Static export turns this into out/robots.txt. The sitemap URL keeps the
// deployment base path; Host is the bare origin Yandex expects.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: siteOrigin,
  };
}

import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/secure-admin-panel', '/admin-dashboard', '/admin', '/api/secure-admin'],
    },
    sitemap: 'https://adivasiconnect.org/sitemap.xml',
  };
}

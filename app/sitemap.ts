import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://adivasiconnect.org';

  const routes = [
    '',
    '/welcome',
    '/reels',
    '/stories',
    '/messenger',
    '/communities',
    '/marketplace',
    '/cart',
    '/schemes',
    '/agriculture',
    '/health',
    '/culture',
    '/education',
    '/events',
    '/friends',
    '/jobs',
    '/tourism',
    '/ai-assistant',
    '/login',
    '/signup',
    '/forgot-password',
    '/developer-docs',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : 0.8,
  }));
}

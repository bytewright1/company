import { siteConfig } from './site.config';
export const seoConfig = { title: `${siteConfig.name} | Software Development`, description: siteConfig.description,
  keywords: ['software development', 'mobile application development', 'web development'], canonical: siteConfig.url,
  ogImage: '', twitterCard: 'summary_large_image', organizationSchemaType: 'Organization' } as const;

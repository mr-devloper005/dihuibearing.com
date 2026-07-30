import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Precision Bearing Solutions',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Precision Bearing Solutions',
    primaryLinks: [
      { label: 'Products', href: '/articles' },
      { label: 'Gallery', href: '/image-sharing' },
      { label: 'Directory', href: '/listings' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Start exploring', href: '/' },
      secondary: { label: 'Submit', href: '/contact' },
    },
  },
  footer: {
    tagline: 'Your trusted source for precision bearing solutions',
    description: 'Dihuibearing connects businesses with quality bearing manufacturers, distributors, and industry professionals worldwide. Discover products, compare suppliers, and access technical resources.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Classifieds', href: '/classifieds' },
          { label: 'Profiles', href: '/profiles' },
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    bottomNote: 'Connecting the bearing industry since 2024.',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const

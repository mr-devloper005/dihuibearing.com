import type { TaskKey } from '@/lib/site-config'

export type TaskPageVoice = {
  eyebrow: string
  headline: string
  description: string
  filterLabel: string
  secondaryNote: string
  chips: string[]
}

export const taskPageVoices = {
  article: {
    eyebrow: 'Industry insights',
    headline: 'Expert articles on bearing technology and maintenance.',
    description: 'Explore technical guides, application engineering articles, maintenance best practices, and the latest industry news from bearing professionals.',
    filterLabel: 'Choose article topic',
    secondaryNote: 'Stay informed with the latest developments in bearing technology and engineering.',
    chips: ['Technical Guides', 'Maintenance Tips', 'Industry News'],
  },
  classified: {
    eyebrow: 'Marketplace',
    headline: 'Browse bearing equipment, parts, and industrial supplies.',
    description: 'Find new and surplus bearing inventory, manufacturing equipment, measurement tools, and industrial supplies from verified sellers.',
    filterLabel: 'Filter by category',
    secondaryNote: 'Connect directly with sellers for fast procurement of bearing products and equipment.',
    chips: ['Equipment', 'Spare Parts', 'Industrial Supplies'],
  },
  sbm: {
    eyebrow: 'Technical resources',
    headline: 'Curated specifications, standards, and reference materials.',
    description: 'Access bearing selection guides, tolerance charts, material specifications, and industry standards in one organized resource library.',
    filterLabel: 'Filter resource type',
    secondaryNote: 'Essential reference materials for bearing engineers and procurement professionals.',
    chips: ['Specifications', 'Standards', 'Selection Guides'],
  },
  profile: {
    eyebrow: 'Companies & professionals',
    headline: 'Discover bearing manufacturers, distributors, and engineers.',
    description: 'Browse verified company profiles featuring certifications, product ranges, capabilities, and contact information for bearing industry professionals.',
    filterLabel: 'Filter by company type',
    secondaryNote: 'Find the right partners with detailed profiles and verified credentials.',
    chips: ['Manufacturers', 'Distributors', 'Engineers'],
  },
  pdf: {
    eyebrow: 'Technical library',
    headline: 'Datasheets, catalogs, and engineering documentation.',
    description: 'Download product datasheets, bearing catalogs, installation manuals, and technical drawings from leading manufacturers.',
    filterLabel: 'Filter document type',
    secondaryNote: 'Comprehensive technical documentation for specification and procurement.',
    chips: ['Datasheets', 'Catalogs', 'Installation Guides'],
  },
  listing: {
    eyebrow: 'Supplier directory',
    headline: 'Find trusted bearing suppliers and service providers.',
    description: 'Search and compare bearing manufacturers, authorized distributors, and service providers with detailed capability profiles and customer reviews.',
    filterLabel: 'Filter by supplier type',
    secondaryNote: 'Compare suppliers by certifications, product range, and customer ratings.',
    chips: ['Manufacturers', 'Distributors', 'Service Providers'],
  },
  image: {
    eyebrow: 'Product gallery',
    headline: 'Visual showcase of precision bearings and components.',
    description: 'Browse high-resolution images of bearings, industrial components, manufacturing processes, and application examples from across the industry.',
    filterLabel: 'Filter by product type',
    secondaryNote: 'See products up close before making sourcing decisions.',
    chips: ['Ball Bearings', 'Roller Bearings', 'Components'],
  },
} satisfies Record<TaskKey, TaskPageVoice>

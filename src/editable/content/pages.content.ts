import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Precision Bearing Solutions & Industry Directory',
      description: 'Explore precision bearings, industrial components, supplier directories, and technical resources for the bearing industry.',
      openGraphTitle: 'Precision Bearing Solutions & Industry Directory',
      openGraphDescription: 'Find quality bearing manufacturers, compare suppliers, and access technical specifications all in one platform.',
      keywords: ['precision bearings', 'bearing manufacturers', 'industrial bearings', 'bearing suppliers', 'bearing directory'],
    },
    hero: {
      badge: 'Industry Leading Platform',
      title: ['Your Trusted Source for', 'Precision Bearing Solutions.'],
      description: 'Discover quality bearings from verified manufacturers, compare specifications across suppliers, and access the technical resources you need to make informed procurement decisions.',
      primaryCta: { label: 'Browse Products', href: '/article' },
      secondaryCta: { label: 'View Directory', href: '/listings' },
      searchPlaceholder: 'Search bearings, suppliers, specifications...',
      focusLabel: 'Focus',
      featureCardBadge: 'Featured products',
      featureCardTitle: 'Latest bearing products and industry updates.',
      featureCardDescription: 'Stay current with new product launches, supplier announcements, and technical developments across the bearing industry.',
    },
    intro: {
      badge: 'About the platform',
      title: 'Your comprehensive platform for bearing sourcing, comparison, and technical research.',
      paragraphs: [
        'Dihuibearing brings together product catalogs, supplier directories, and technical documentation so procurement teams and engineers can find the right bearings faster.',
        'Instead of searching across dozens of manufacturer websites, our platform consolidates specifications, pricing guidance, and supplier credentials into one searchable resource.',
        'Whether you need ball bearings, roller bearings, plain bearings, or specialty components, you can compare options and connect with verified suppliers directly.',
      ],
      sideBadge: 'Platform capabilities',
      sidePoints: [
        'Comprehensive product catalog with detailed technical specifications.',
        'Verified supplier directory with ratings and certifications.',
        'Technical documentation library with datasheets and CAD files.',
        'Direct inquiry system to connect with manufacturers and distributors.',
      ],
      primaryLink: { label: 'Browse products', href: '/article' },
      secondaryLink: { label: 'View suppliers', href: '/listings' },
    },
    cta: {
      badge: 'Join the platform',
      title: 'List your bearing products and reach buyers worldwide.',
      description: 'Whether you manufacture, distribute, or service bearings, Dihuibearing helps you connect with qualified buyers and grow your business.',
      primaryCta: { label: 'Get Started', href: '/contact' },
      secondaryCta: { label: 'Learn More', href: '/about' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'About Us',
    title: 'Building the future of bearing industry connectivity.',
    description: `${slot4BrandConfig.siteName} is a comprehensive platform designed to streamline bearing procurement, supplier discovery, and technical research for professionals across the industrial supply chain.`,
    paragraphs: [
      'We bring together manufacturers, distributors, and end users on a single platform where product specifications, supplier credentials, and technical documentation are always accessible.',
      'Our mission is to reduce the friction in bearing sourcing by providing transparent information, verified supplier profiles, and powerful comparison tools that help buyers make confident decisions.',
    ],
    values: [
      {
        title: 'Precision and accuracy',
        description: 'We maintain rigorous standards for product data and supplier information, ensuring every specification and credential on our platform is reliable.',
      },
      {
        title: 'Quality and trust',
        description: 'Our verification process and review system help buyers identify reputable suppliers and high-quality bearing products with confidence.',
      },
      {
        title: 'Industry expertise',
        description: 'Built by professionals who understand bearing engineering, our platform speaks the language of the industry and addresses real procurement challenges.',
      },
    ],
  },
  contact: {
    eyebrow: 'Get in Touch',
    title: 'We are here to help with your bearing sourcing needs.',
    description: 'Whether you have questions about our platform, want to list your products, or need help finding the right bearing solution, our team is ready to assist.',
    formTitle: 'Send a message',
  },

  search: {
    metadata: {
      title: 'Search',
      description: 'Search bearings, suppliers, specifications, and technical resources across the platform.',
    },
    hero: {
      badge: 'Search the platform',
      title: 'Find bearings, suppliers, and technical resources.',
      description: 'Use keywords, product categories, and specifications to discover bearings and suppliers across every section of the platform.',
      placeholder: 'Search by product type, brand, specification, or supplier',
    },
    resultsTitle: 'Latest searchable content',
  },
  create: {
    metadata: {
      title: 'Submit',
      description: 'Submit new bearing products, company profiles, and technical resources to the platform.',
    },
    locked: {
      badge: 'Supplier access',
      title: 'Login to submit your products and company information.',
      description: 'Use your account to access the submission portal and add your bearing products, company profile, and technical documentation.',
    },
    hero: {
      badge: 'Submission portal',
      title: 'Add your products and company information.',
      description: 'Choose the content type, provide specifications and details, and submit your bearing products, company profile, or technical resources for review.',
    },
    formTitle: 'Submission details',
    submitLabel: 'Submit for review',
    successTitle: 'Submission received successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login to your Dihuibearing account.',
      badge: 'Account access',
      title: 'Welcome back to Dihuibearing.',
      description: 'Login to manage your product listings, company profile, and connect with bearing industry professionals.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account found with these credentials. Please create an account first.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create your Dihuibearing account.',
      badge: 'Join the platform',
      title: 'Create your account and connect with the bearing industry.',
      description: 'Sign up to list your products, build your company profile, and access the full suite of platform features for bearing professionals.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related industry articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Similar suppliers',
      fallbackTitle: 'Supplier details',
    },
    image: {
      relatedTitle: 'Related product images',
      fallbackTitle: 'Product image details',
    },
    profile: {
      relatedTitle: 'Similar companies',
      fallbackDescription: 'Company profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const

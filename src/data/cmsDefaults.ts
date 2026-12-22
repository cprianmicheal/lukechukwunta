import {
  MediaAsset,
  ImageCollectionConfig,
  CmsPriceItem,
  SiteContentConfig,
  CmsPublishState,
  FertilizerProduct
} from '../types';
import fertilizerHeroImg from '../assets/images/fertilizer_hero_plantation_1797093911354.jpg';

export const defaultMediaAssets: MediaAsset[] = [
  {
    id: 'asset-hero-field',
    url: '/granoo-hero-field.jpg',
    filename: 'granoo-hero-field.jpg',
    mimeType: 'image/jpeg',
    fileSize: '420 KB',
    fileSizeBytes: 430080,
    width: 1920,
    height: 1080,
    category: 'Hero & Banners',
    uploadDate: '2026-11-11',
    altText: 'De LUKE Ezeiji Agro Palm plantation field at sunrise',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-hero-palm',
    url: '/images/gallery/IMG_0186.jpg',
    filename: 'nursery-canopy-beds.jpg',
    mimeType: 'image/jpeg',
    fileSize: '390 KB',
    fileSizeBytes: 399360,
    width: 1600,
    height: 1066,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: 'Shaded F1 Hybrid Tenera oil palm nursery canopy beds',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-hero-writing',
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=80',
    filename: 'ebook-publishing-studio.jpg',
    mimeType: 'image/jpeg',
    fileSize: '310 KB',
    fileSizeBytes: 317440,
    width: 1600,
    height: 1067,
    category: 'Books & Publishing',
    uploadDate: '2026-11-11',
    altText: 'Manuscript writing and editorial publishing studio',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-hero-web',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    filename: 'modern-website-architecture.jpg',
    mimeType: 'image/jpeg',
    fileSize: '295 KB',
    fileSizeBytes: 302080,
    width: 1600,
    height: 1067,
    category: 'Web & Design',
    uploadDate: '2026-11-11',
    altText: 'Modern corporate website design and digital platforms',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-hero-design',
    url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1600&q=80',
    filename: 'graphic-design-branding.jpg',
    mimeType: 'image/jpeg',
    fileSize: '340 KB',
    fileSizeBytes: 348160,
    width: 1600,
    height: 1067,
    category: 'Web & Design',
    uploadDate: '2026-11-11',
    altText: 'Creative graphic design and brand identity system',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-1yr',
    url: '/images/gallery/IMG_0177.jpg',
    filename: 'field-ready-1yr-tenera.jpg',
    mimeType: 'image/jpeg',
    fileSize: '360 KB',
    fileSizeBytes: 368640,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: 'Field-ready 1-year F1 Hybrid Tenera oil palm seedlings',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-ffb',
    url: '/images/gallery/IMG_0183.jpg',
    filename: 'ripe-ffb-palm-clusters.jpg',
    mimeType: 'image/jpeg',
    fileSize: '380 KB',
    fileSizeBytes: 389120,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: 'High-yielding ripe fresh fruit bunches on mature Tenera palm',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-8mo',
    url: '/images/gallery/IMG_0188.jpg',
    filename: 'polybag-8mo-seedlings.jpg',
    mimeType: 'image/jpeg',
    fileSize: '355 KB',
    fileSizeBytes: 363520,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: '8-month-old polybag Tenera seedlings under nursery care',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-lowstem',
    url: '/images/gallery/IMG_0189.jpg',
    filename: 'compact-tenera-harvest.jpg',
    mimeType: 'image/jpeg',
    fileSize: '375 KB',
    fileSizeBytes: 384000,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: 'Low-stem early maturity Tenera oil palm fruiting',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-sprout',
    url: '/images/gallery/IMG_0179.jpg',
    filename: 'germinated-1mo-sprouts.jpg',
    mimeType: 'image/jpeg',
    fileSize: '310 KB',
    fileSizeBytes: 317440,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: '1-month-old sprouted Tenera oil palm seeds',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-grove',
    url: '/images/gallery/IMG_0190.jpg',
    filename: 'young-palm-field-grove.jpg',
    mimeType: 'image/jpeg',
    fileSize: '345 KB',
    fileSizeBytes: 353280,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: 'Established young oil palm field plantation',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-nursery-3mo',
    url: '/images/gallery/IMG_0195.jpg',
    filename: 'nursery-3mo-stage.jpg',
    mimeType: 'image/jpeg',
    fileSize: '330 KB',
    fileSizeBytes: 337920,
    width: 1400,
    height: 1050,
    category: 'Farm & Nursery',
    uploadDate: '2026-11-09',
    altText: '3-month-old Tenera seedlings in nursery beds',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-hero',
    url: fertilizerHeroImg,
    filename: 'fertilizer-hero-plantation.png',
    mimeType: 'image/png',
    fileSize: '580 KB',
    fileSizeBytes: 593920,
    width: 1600,
    height: 900,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Oil palm nutrient fortification at golden hour',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-indorama-urea',
    url: '/images/fertilizers/indorama-urea.jpg',
    filename: 'indorama-urea-46-50kg.jpg',
    mimeType: 'image/jpeg',
    fileSize: '144 KB',
    fileSizeBytes: 147456,
    width: 639,
    height: 426,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Indorama Fertilizer Urea N 46%+ 50kg bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-golden-201010',
    url: '/images/fertilizers/golden-npk-201010.jpg',
    filename: 'golden-npk-20-10-10-25kg.jpg',
    mimeType: 'image/jpeg',
    fileSize: '94 KB',
    fileSizeBytes: 96256,
    width: 493,
    height: 640,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Golden Fertilizer NPK 20-10-10 25kg bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-masterchem-3mgo',
    url: '/images/fertilizers/masterchem-npk-3mgo.jpg',
    filename: 'masterchem-npk-12-12-17-3mgo.jpg',
    mimeType: 'image/jpeg',
    fileSize: '65 KB',
    fileSizeBytes: 66560,
    width: 486,
    height: 1080,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Masterchem NPK 12:12:17 + 3MgO 50kg fertilizer bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-masterchem-2mgo',
    url: '/images/fertilizers/masterchem-npk-2mgo.jpg',
    filename: 'masterchem-npk-12-12-17-2mgo.jpg',
    mimeType: 'image/jpeg',
    fileSize: '37 KB',
    fileSizeBytes: 37888,
    width: 498,
    height: 1080,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Masterchem NPK 12:12:17 + 2MgO 50kg fertilizer bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-golden-121217',
    url: '/images/fertilizers/golden-npk-121217.jpg',
    filename: 'golden-npk-12-12-17-2mgo-50kg.jpg',
    mimeType: 'image/jpeg',
    fileSize: '41 KB',
    fileSizeBytes: 41984,
    width: 616,
    height: 800,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Golden Fertilizer NPK 12-12-17 + 2% MgO 50kg bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-kieserite',
    url: '/images/fertilizers/masterchem-kieserite.jpg',
    filename: 'master-chemicals-kieserite-50kg.jpg',
    mimeType: 'image/jpeg',
    fileSize: '52 KB',
    fileSizeBytes: 53248,
    width: 620,
    height: 827,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'Master Chemicals Kieserite Granules Mg 15% S 12% 50kg bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-mop-single',
    url: '/images/fertilizers/mop-standard.jpg',
    filename: 'mop-potash-50kg-standard.jpg',
    mimeType: 'image/jpeg',
    fileSize: '88 KB',
    fileSizeBytes: 90112,
    width: 480,
    height: 640,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'MOP Muriate of Potash 50kg standard bag',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-mop-depot',
    url: '/images/fertilizers/mop-depot.jpg',
    filename: 'mop-potash-50kg-depot.jpg',
    mimeType: 'image/jpeg',
    fileSize: '63 KB',
    fileSizeBytes: 64512,
    width: 640,
    height: 640,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'MOP Muriate of Potash 50kg stacked depot inventory',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  },
  {
    id: 'asset-fert-mop-lot',
    url: '/images/fertilizers/mop-commercial.jpg',
    filename: 'mop-potash-50kg-bulk-lot.jpg',
    mimeType: 'image/jpeg',
    fileSize: '81 KB',
    fileSizeBytes: 82944,
    width: 640,
    height: 640,
    category: 'Fertilizers',
    uploadDate: '2026-12-12',
    altText: 'MOP Muriate of Potash 50kg wholesale bulk lot',
    focalPoint: { x: 50, y: 50 },
    storageProvider: 'local'
  }
];

export const defaultImageCollections: ImageCollectionConfig[] = [
  {
    id: 'col-hero-gallery',
    sectionKey: 'hero_gallery',
    name: 'Homepage Hero Image Gallery',
    description: 'Uses the former homepage field & oil palm nursery visuals by default; configurable from Media Collections.',
    mode: 'slideshow',
    imageIds: ['asset-hero-field', 'asset-hero-palm', 'asset-nursery-1yr', 'asset-nursery-8mo', 'asset-nursery-ffb'],
    fixedImageId: 'asset-hero-field',
    intervalMs: 4800,
    enabled: true,
    protectedNotice: 'Company logo, founder portrait & original homepage hero images remain preserved.'
  },
  {
    id: 'col-agro-farm-gallery',
    sectionKey: 'agro_farm_gallery',
    name: 'Farm & Nursery Project Gallery',
    description: 'Featured nursery beds, Tenera seedling stages, and field photography shown across homepage & agriculture views.',
    mode: 'random',
    imageIds: ['asset-hero-palm', 'asset-nursery-1yr', 'asset-nursery-ffb', 'asset-nursery-8mo', 'asset-nursery-lowstem', 'asset-nursery-grove'],
    fixedImageId: 'asset-hero-palm',
    intervalMs: 5500,
    enabled: true
  },
  {
    id: 'col-featured-projects',
    sectionKey: 'featured_projects',
    name: 'Featured Projects Showcase',
    description: 'Visual highlights showcasing plantation nurseries and agricultural divisions.',
    mode: 'random',
    imageIds: ['asset-nursery-1yr', 'asset-hero-palm', 'asset-nursery-8mo', 'asset-nursery-grove'],
    fixedImageId: 'asset-nursery-1yr',
    intervalMs: 5000,
    enabled: true
  },
  {
    id: 'col-farmer-stories',
    sectionKey: 'farmer_stories',
    name: 'Farmer Success Stories Visuals',
    description: 'Photos paired with partner farmer testimonials and field impact highlights.',
    mode: 'manual',
    imageIds: ['asset-nursery-ffb', 'asset-nursery-lowstem', 'asset-nursery-grove'],
    fixedImageId: 'asset-nursery-ffb',
    intervalMs: 6000,
    enabled: true
  },
  {
    id: 'col-programme-banners',
    sectionKey: 'programme_banners',
    name: 'Agricultural Programme & Event Banners',
    description: 'Spotlight banners on Homepage and Programmes pages.',
    mode: 'fixed',
    imageIds: ['asset-hero-palm', 'asset-nursery-1yr', 'asset-hero-field'],
    fixedImageId: 'asset-hero-palm',
    intervalMs: 6500,
    enabled: true
  },
  {
    id: 'col-background-collections',
    sectionKey: 'background_collections',
    name: 'Section Background Image Pool',
    description: 'Former agricultural banners used across homepage sections.',
    mode: 'random',
    imageIds: ['asset-hero-field', 'asset-hero-palm', 'asset-nursery-grove', 'asset-nursery-1yr'],
    fixedImageId: 'asset-hero-field',
    intervalMs: 7000,
    enabled: true
  }
];

export function buildDefaultCmsPrices(
  seedlingPrices: { oneMonth: number | null; threeMonth: number; eightMonth: number; oneYear: number },
  fertilizers: FertilizerProduct[]
): CmsPriceItem[] {
  const fertItems: CmsPriceItem[] = fertilizers.map((f) => ({
    id: `price-${f.id}`,
    key: f.id,
    label: f.name,
    category: 'Fertilizers',
    amount: f.price,
    originalAmount: null,
    promoBadge: '',
    unitLabel: `/ ${f.bagWeight}`,
    description: f.formula || f.category,
    visible: true,
    linkedTarget: `fertilizer:${f.id}`
  }));

  return [
    {
      id: 'price-seedling-1mo',
      key: 'seedling_one_month',
      label: '1-Month-Old Tenera Sprout',
      category: 'Seedlings',
      amount: seedlingPrices.oneMonth,
      originalAmount: null,
      promoBadge: 'Enquiry Tier',
      unitLabel: '/ seedling',
      description: 'Direct quotation & nursery pre-booking tier (leave blank for enquiry-only display).',
      visible: true,
      linkedTarget: 'seedling:oneMonth'
    },
    {
      id: 'price-seedling-3mo',
      key: 'seedling_three_month',
      label: '3-Month-Old F1 Hybrid Tenera Seedling',
      category: 'Seedlings',
      amount: seedlingPrices.threeMonth,
      originalAmount: null,
      promoBadge: '',
      unitLabel: '/ seedling',
      description: 'Pre-nursery stage hardened seedlings ready for secondary polybag growth.',
      visible: true,
      linkedTarget: 'seedling:threeMonth'
    },
    {
      id: 'price-seedling-8mo',
      key: 'seedling_eight_month',
      label: '8-Month-Old F1 Hybrid Tenera Seedling',
      category: 'Seedlings',
      amount: seedlingPrices.eightMonth,
      originalAmount: null,
      promoBadge: 'Popular',
      unitLabel: '/ seedling',
      description: 'Vigorous mid-stage seedlings with established root ball and broad canopy.',
      visible: true,
      linkedTarget: 'seedling:eightMonth'
    },
    {
      id: 'price-seedling-1yr',
      key: 'seedling_one_year',
      label: '1-Year-Old Field-Ready Tenera Seedling',
      category: 'Seedlings',
      amount: seedlingPrices.oneYear,
      originalAmount: null,
      promoBadge: 'Best Value',
      unitLabel: '/ seedling',
      description: '12-month transplant-ready F1 Hybrid seedlings for high-yield commercial groves.',
      visible: true,
      linkedTarget: 'seedling:oneYear'
    },
    ...fertItems,
    {
      id: 'price-service-ebook',
      key: 'service_ebook_publishing',
      label: 'Ebook Writing & Publishing Package',
      category: 'Publishing Packages',
      amount: 150000,
      originalAmount: 185000,
      promoBadge: 'Author Launch',
      unitLabel: '/ complete manuscript',
      description: 'Research, ghostwriting, editing, cover art, and Kindle/print formatting.',
      visible: true
    },
    {
      id: 'price-service-website',
      key: 'service_website_development',
      label: 'Corporate & Business Website Development',
      category: 'Creative & Digital Services',
      amount: 250000,
      originalAmount: null,
      promoBadge: 'WhatsApp & SEO Ready',
      unitLabel: '/ website build',
      description: 'Custom mobile-responsive site with WhatsApp order integration and SEO.',
      visible: true
    },
    {
      id: 'price-service-branding',
      key: 'service_graphic_branding',
      label: 'Brand Identity & Logo Design Suite',
      category: 'Creative & Digital Services',
      amount: 65000,
      originalAmount: 80000,
      promoBadge: 'Save 18%',
      unitLabel: '/ brand kit',
      description: 'Logo mark, business stationery, social banners, and brand typography guide.',
      visible: true
    }
  ];
}

export const defaultSiteContent: SiteContentConfig = {
  brandName: 'Luke Chukwunta International',
  brandTagline: 'Turning Ideas Into Opportunities · De LUKE Ezeiji Agro Palm',
  currencySymbol: '₦',
  heroEyebrow: 'Luke Chukwunta International · Turning Ideas Into Opportunities',
  heroHeadline: 'Transforming Ideas, Businesses & Agriculture',
  heroSubheadline:
    'We empower authors, entrepreneurs, businesses, and agricultural investors with Ebook Writing, Biography Development, Website Design, Graphic Branding, Soil Nutrition, and certified F1 Hybrid Tenera Oil Palm Seedlings.',
  heroPrimaryCtaLabel: 'Explore Opportunities',
  heroSecondaryCtaLabel: 'Order Agro Palm & Services',
  heroSlides: [
    {
      id: 'slide-1',
      eyebrow: 'Luke Chukwunta International · Turning Ideas Into Opportunities',
      headlineTop: 'Transforming Ideas,',
      headlineBottom: 'Businesses & Agriculture',
      subtitle:
        'Connecting ideas with opportunities across ebook publishing, web engineering, brand identity, and commercial F1 Hybrid Tenera oil palm seedlings.',
      ctaLabel: 'Explore Opportunities',
      ctaPage: 'about',
      imageUrl: '/granoo-hero-field.jpg',
      visible: true
    },
    {
      id: 'slide-2',
      eyebrow: 'De LUKE Ezeiji Agro Palm Nigeria Limited · Enugu State',
      headlineTop: 'Certified F1 Hybrid',
      headlineBottom: 'Tenera Oil Palm Nursery',
      subtitle:
        'Over 250,000 nursery seedlings at Agbanoke, Ohofia Oduma — 3-Month (₦700), 8-Month (₦1,000), and 1-Year Field-Ready (₦1,500) delivered nationwide.',
      ctaLabel: 'Order Palm Seedlings',
      ctaPage: 'agriculture',
      imageUrl: '/images/gallery/IMG_0186.jpg',
      visible: true
    },
    {
      id: 'slide-3',
      eyebrow: 'Books, Biographies & Digital Brand Systems',
      headlineTop: 'Authors, Websites &',
      headlineBottom: 'Executive Branding',
      subtitle:
        'Professional manuscript ghostwriting, print/ebook formatting, custom business websites, and graphic identities built to scale globally.',
      ctaLabel: 'View Writing & Digital Studio',
      ctaPage: 'services',
      imageUrl: '/images/gallery/IMG_0177.jpg',
      visible: true
    },
    {
      id: 'slide-4',
      eyebrow: 'Modern Web Engineering & Creative Design',
      headlineTop: 'High-Converting Websites',
      headlineBottom: '& Visual Identity Systems',
      subtitle:
        'Clean typography, fast mobile commerce, WhatsApp order integration, and distinctive visual systems crafted for modern African enterprises.',
      ctaLabel: 'Explore Web Portfolio',
      ctaPage: 'products',
      imageUrl: '/images/gallery/IMG_0188.jpg',
      visible: true
    },
    {
      id: 'slide-5',
      eyebrow: 'Soil Fertility & High-Yield Crop Nutrition',
      headlineTop: 'Precision Fertilizers &',
      headlineBottom: 'Oil Palm Nutrition',
      subtitle:
        'Indorama Urea, Golden NPK, Masterchem 12:12:17, Kieserite, and MOP Potash delivered directly to groves with agronomic dosage guidance.',
      ctaLabel: 'Browse Fertilizer Store',
      ctaPage: 'fertilizer',
      imageUrl: '/images/gallery/IMG_0183.jpg',
      visible: true
    }
  ],
  overviewEyebrow: 'Who We Are',
  overviewHeading: 'Transforming Ideas Into Creative, Digital & Agricultural Enterprise',
  overviewParagraph:
    'Luke Chukwunta International is an innovative business, creative publishing, digital media, and agro-industrial enterprise led by Luke Chukwunta. Alongside author publishing, biography writing, website engineering, and graphic design, we operate De LUKE Ezeiji Agro Palm Nigeria Limited at Agbanoke, Ohofia Oduma, supplying F1 Hybrid Tenera oil palm seedlings and plantation soil nutrition across Nigeria.',
  ceoName: 'Luke Chukwunta',
  ceoTitle: 'Founder & CEO · Luke Chukwunta International',
  ceoQuote:
    'Whether writing a life-changing book, engineering a modern website, or cultivating high-yield Tenera palm plantations, our mission is turning ideas into lasting opportunities.',
  ceoBio:
    'Entrepreneur, Author, Biographer, Web Developer & Agricultural Founder of De LUKE Ezeiji Agro Palm Nigeria Limited.',
  featuredBannerEyebrow: 'Featured Agrotech Showcase · Enugu State Nursery',
  featuredBannerTitle: '2026 Commercial Oil Palm & Fertilizer Distribution Drive',
  featuredBannerDesc:
    'Partner farmers and plantation investors now enjoy verified F1 Hybrid Tenera seedlings paired with balanced NPK & Bio-Mineral Palm Nutrition directly from Agbanoke, Ohofia Oduma.',
  featuredBannerImage: '/images/gallery/IMG_0186.jpg',
  featuredBannerVisible: true,
  aboutMission:
    'To empower authors, founders, businesses, and agricultural investors with disciplined execution across publishing, modern digital infrastructure, and certified oil palm cultivation.',
  aboutVision:
    'To stand as Africa’s trusted multi-disciplinary catalyst turning entrepreneurial vision into resilient books, digital platforms, and productive commercial plantations.',
  aboutOverview:
    'Operating at the intersection of creative publishing, web engineering, branding, and De LUKE Ezeiji Agro Palm Nigeria Limited in Aninri LGA, Enugu State.',
  contactAddress: 'Agbanoke, Ohofia Oduma, Aninri LGA, Enugu State, Nigeria',
  contactPhone: '09157062582',
  contactWhatsapp: '09157062582',
  contactEmail: 'lukechukwunta834@gmail.com',
  contactHours: 'Mon – Sat · 8:00 AM – 6:00 PM WAT',
  footerDescription:
    'Creative publishing, executive biographies, custom websites, graphic design, fertilizer supply, and certified F1 Hybrid Tenera oil palm seedlings across Nigeria.',
  footerCopyright:
    '© 2026 Luke Chukwunta International & De LUKE Ezeiji Agro Palm Nigeria Limited. All rights reserved.',
  bottomCtaHeading: 'Ready to Turn Your Idea Into Lasting Enterprise?',
  bottomCtaSubheading:
    'Order certified Tenera oil palm seedlings, bulk fertilizers, author publishing, or custom web development directly via Access Bank transfer & WhatsApp desk.',
  whoWeServe: [
    {
      id: 'serve-authors',
      title: 'Authors & Thought Leaders',
      text: 'Complete ebook writing, ghostwriting, biographies, editing, and global print or digital publication.',
      image: '/images/gallery/IMG_0178.jpg',
      targetPage: 'services',
      visible: true
    },
    {
      id: 'serve-founders',
      title: 'Businesses & Brands',
      text: 'Modern responsive websites, executive branding systems, logos, and SEO architecture that win clients.',
      image: '/images/gallery/IMG_0183.jpg',
      targetPage: 'products',
      visible: true
    },
    {
      id: 'serve-farmers',
      title: 'Oil Palm Farmers & Estates',
      text: 'Certified F1 Hybrid Tenera seedlings, planting geometry advice, and dedicated palm nutrition blends.',
      image: '/images/gallery/IMG_0177.jpg',
      targetPage: 'agriculture',
      visible: true
    },
    {
      id: 'serve-fertilizer',
      title: 'Cooperative Buyers & Agro Dealers',
      text: '50kg Indorama Urea, Golden NPK, Masterchem 12:12:17, Kieserite & MOP Potash dispatched fast.',
      image: '/images/gallery/IMG_0190.jpg',
      targetPage: 'fertilizer',
      visible: true
    }
  ],
  testimonials: [
    {
      id: 'test-1',
      name: 'Chief Obinna Nwosu',
      roleOrFarm: 'Commercial Oil Palm Grower',
      location: 'Awgu, Enugu State',
      quote:
        'Every single one of the 1,500 one-year Tenera seedlings we collected from De LUKE Ezeiji Agro Palm established rapidly with over 98% survival in the first dry season.',
      metrics: '1,500 Seedlings · 98.4% Field Survival',
      image: '/images/gallery/IMG_0183.jpg',
      visible: true
    },
    {
      id: 'test-2',
      name: 'Dr. Amaka Okafor',
      roleOrFarm: 'Author & Leadership Consultant',
      location: 'Abuja, FCT',
      quote:
        'Luke Chukwunta International transformed rough voice notes and archival papers into a published 220-page executive biography and sleek author portal in under five weeks.',
      metrics: '220-Page Biography + Author Website',
      image: '/images/gallery/IMG_0188.jpg',
      visible: true
    },
    {
      id: 'test-3',
      name: 'Engr. Chinedu Eze',
      roleOrFarm: 'Greenfield Agro Cooperative',
      location: 'Abakaliki, Ebonyi State',
      quote:
        'Combining their 8-month Tenera seedlings with NPK 12-12-17 + MgO fertilizer doubled vegetative frond expansion across our 12-hectare outgrower block.',
      metrics: '12 Hectares · Fertilized Nursery Growth',
      image: '/images/gallery/IMG_0189.jpg',
      visible: true
    }
  ],
  navLinks: [
    {
      id: 'nav-about',
      label: 'About',
      pageId: 'about',
      visible: true,
      order: 1,
      hasDropdown: true,
      children: [
        { id: 'nav-about-overview', label: 'Overview', pageId: 'about/overview', visible: true },
        { id: 'nav-about-mission', label: 'Mission & Vision', pageId: 'about/mission-vision', visible: true },
        { id: 'nav-about-partners', label: 'Strategic Partners', pageId: 'about/partners', visible: true },
        { id: 'nav-about-impact', label: 'Impact Metrics', pageId: 'about/impact', visible: true }
      ]
    },
    { id: 'nav-agriculture', label: 'Agriculture', pageId: 'agriculture', visible: true, order: 2 },
    { id: 'nav-fertilizer', label: 'Fertilizers', pageId: 'fertilizer', visible: true, order: 3 },
    { id: 'nav-services', label: 'Services', pageId: 'services', visible: true, order: 4 },
    { id: 'nav-farmers', label: 'Farmers', pageId: 'farmers', visible: true, order: 5 },
    { id: 'nav-projects', label: 'Projects', pageId: 'projects', visible: true, order: 6 },
    { id: 'nav-news', label: 'News & Media', pageId: 'news', visible: true, order: 7 },
    { id: 'nav-contact', label: 'Contact', pageId: 'contact', visible: true, order: 8 }
  ],
  announcements: [
    {
      id: 'ann-nursery-2026',
      title: 'Tenera Nursery & Fertilizer Dispatch Open',
      message: '3-Mo (₦700), 8-Mo (₦1,000), & 1-Yr Field-Ready (₦1,500) Tenera seedlings + 50kg NPK & Palm Boosters ready at Ohofia Oduma.',
      ctaLabel: 'Order Now',
      ctaPage: 'agriculture',
      active: false,
      variant: 'emerald'
    }
  ],
  publishedSections: {
    hero: true,
    overview: true,
    featuredBanner: true,
    whoWeServe: true,
    thematicAreas: true,
    productsAcrossSectors: true,
    testimonials: true,
    newsMedia: true,
    bottomCta: true
  }
};

export const defaultPublishState: CmsPublishState = {
  status: 'published',
  lastSavedAt: new Date().toISOString(),
  lastPublishedAt: new Date().toISOString(),
  hasUnpublishedChanges: false
};

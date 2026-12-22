import {
  Leader,
  ImpactStat,
  ThematicArea,
  ProductItem,
  ProgrammeItem,
  InvestmentOpportunity,
  Publication,
  NewsArticle,
  EventItem,
  SuccessStory,
  Partner,
  FarmerApplication,
  Language,
  User,
  JobVacancy,
  JobApplication,
  InvestmentApplication,
  FarmerRegistration,
  EnquiryMessage,
  AuditLog,
  ServiceItem,
  MediaGalleryItem,
  WebProject,
  BookPublication,
  SiteVisualSlot,
  FertilizerProduct
} from '../types';
import fertilizerHeroImg from '../assets/images/fertilizer_hero_plantation_1797093911354.jpg';

export const fertilizerDefaultHeroImage = fertilizerHeroImg;

export const initialImpactStats: ImpactStat[] = [
  {
    id: 'farmers',
    key: 'farmersSupported',
    label: 'Farmers Supported',
    value: 124500,
    prefix: '',
    suffix: '+',
    description: 'Empowered with subsidized IoT hardware, precision inputs and market access.'
  },
  {
    id: 'hectares',
    key: 'hectaresCultivated',
    label: 'Hectares Cultivated',
    value: 480000,
    prefix: '',
    suffix: ' Ha',
    description: 'Under digital agronomy management and soil sensor surveillance.'
  },
  {
    id: 'projects',
    key: 'agriculturalProjects',
    label: 'Agro Projects Funded',
    value: 860,
    prefix: '',
    suffix: '',
    description: 'Infrastructure, cold storage hubs and mechanization centres nationwide.'
  },
  {
    id: 'communities',
    key: 'communitiesReached',
    label: 'Farming Communities',
    value: 2340,
    prefix: '',
    suffix: '',
    description: 'Rural cooperatives integrated into sustainable value-chain networks.'
  },
  {
    id: 'jobs',
    key: 'jobsCreated',
    label: 'Direct Jobs Created',
    value: 94200,
    prefix: '',
    suffix: '+',
    description: 'In precision field mechanics, drone flight operations and processing lines.'
  },
  {
    id: 'partnerships',
    key: 'agriculturalPartnerships',
    label: 'Institutional Partners',
    value: 78,
    prefix: '',
    suffix: '',
    description: 'Development finance institutions, multilateral agencies and research centers.'
  }
];

export const initialLeaders: Leader[] = [
  {
    id: 'ceo',
    name: 'Luke Chukwunta',
    position: 'Founder, Owner & Chief Executive Officer',
    category: 'executive',
    photo: '/luke_chukwunta_ceo.png',
    bio: 'Luke Chukwunta is a Nigerian entrepreneur and business owner with professional interests spanning agricultural enterprise, digital services, creative content development, and business innovation. He is the founder and owner of De LUKE Ezeiji Agro Palm Nigeria Limited, specializing in quality F1 Hybrid Tenera oil palm seedlings, and the founder of Luke Chukwunta International.',
    qualifications: 'Primary: Community School 1, Ezinesi, Oduma, Aninri, Enugu State · Secondary: Community Secondary School, Amankanu, Ohofia Oduma, Aninri, Enugu State'
  },
  {
    id: 'agropalm-dir',
    name: 'De LUKE Ezeiji Agro Palm Operations',
    position: 'Agricultural Production & Seedling Nursery Division',
    category: 'executive',
    photo: '/luke_chukwunta_logo.jpg',
    bio: 'Specializing in supplying quality F1 Hybrid Tenera oil palm seedlings at 1-month, 3-month, 8-month, and 1-year stages to farmers, plantation investors, and commercial projects across Enugu, Anambra, Ebonyi, Abia, Imo, and Nigeria.',
    qualifications: 'F1 Hybrid Tenera Seedling Specialization · Agbanoke, Ohofia Oduma, Aninri LGA, Enugu State'
  },
  {
    id: 'cfo',
    name: 'Marcus Sterling, CFA',
    position: 'Chief Financial Officer & Head of Capital Allocation',
    category: 'executive',
    photo: '/luke_chukwunta_logo.jpg',
    bio: 'Specialist in blended agricultural finance, carbon debt securities, and multilateral sovereign guarantees. Previously Managing Director at Stanbic Agri Capital.',
    qualifications: 'FCA, CFA Charterholder, B.Sc. Accounting & Finance (LSE)'
  },
  {
    id: 'board-chair',
    name: 'Amb. Hakeem Balogun',
    position: 'Chairman, Board of Directors',
    category: 'board',
    photo: '/luke_chukwunta_logo.jpg',
    bio: 'Distinguished statesman, former Federal Permanent Secretary of Agriculture, and advisor to the Food and Agriculture Organization (FAO) on West African food sovereignty.',
    qualifications: 'M.P.A. (Harvard Kennedy School), Fellow of the Institute of Agricultural Directors'
  },
  {
    id: 'board-member-1',
    name: 'Prof. Elena Rostova',
    position: 'Independent Non-Executive Director',
    category: 'board',
    photo: '/luke_chukwunta_logo.jpg',
    bio: 'Chair of Global Soil Dynamics at Zurich Agritech Institute; pioneer in hyper-spectral subterranean moisture modeling and drought-resistant crop genomes.',
    qualifications: 'Ph.D. Soil Biochemistry (ETH Zurich)'
  },
  {
    id: 'mgmt-agronomy',
    name: 'Dr. Tariq Al-Mansoor',
    position: 'Head of Agronomy & Research Innovations',
    category: 'management',
    photo: '/images/gallery/IMG_0188.jpg',
    bio: 'Oversees 14 experimental cultivation stations, seed multiplication nurseries, and biological pest disruption protocols.',
    qualifications: 'Ph.D. Plant Genetics (UC Davis)'
  },
  {
    id: 'mgmt-credit',
    name: 'Grace Adebayo',
    position: 'Head of Agribusiness Credit & Risk Underwriting',
    category: 'management',
    photo: '/luke_chukwunta_logo.jpg',
    bio: 'Leads proprietary credit-scoring algorithms combining historical satellite vegetation indices (NDVI) with weather derivatives for unbanked smallholders.',
    qualifications: 'M.Sc. Risk Management, Fellow of the Chartered Institute of Bankers'
  }
];

export const initialThematicAreas: ThematicArea[] = [
  {
    id: 'seedlings-agribusiness',
    title: 'Oil Palm Seedling Cultivation',
    subtitle: 'High-Yield F1 Hybrid Tenera Systems',
    stats: 'Certified Seedlings · High-Yield Production',
    description: 'Transforming oil palm plantation agriculture through certified F1 Hybrid Tenera seedlings, specialized nursery beds, and plantation consulting.',
    desc: 'Transforming oil palm plantation agriculture through certified F1 Hybrid Tenera seedlings, specialized nursery beds, and plantation consulting.',
    image: '/images/gallery/IMG_0186.jpg',
    bulletPoints: [
      'Certified F1 Hybrid Tenera seedlings across 4 growth stages',
      '1-Month, 3-Month (₦700), 8-Month (₦1,000), and 1-Year (₦1,500)',
      'Targeted 30+ tons per hectare FFB fruit bunch yields'
    ],
    initiatives: [
      'Certified F1 Hybrid Tenera seedlings across 4 growth stages',
      '1-Month, 3-Month (₦700), 8-Month (₦1,000), and 1-Year (₦1,500)',
      'Targeted 30+ tons per hectare FFB fruit bunch yields'
    ]
  },
  {
    id: 'ebook-publishing',
    title: 'Ebook & Book Publishing',
    subtitle: 'Author Advisory & Manuscript Design',
    stats: '15+ Published Books · Global Distribution',
    description: 'End-to-end writing, editing, biography development, formatting, and international digital distribution for authors and thought leaders.',
    desc: 'End-to-end writing, editing, biography development, formatting, and international digital distribution for authors and thought leaders.',
    image: '/images/gallery/IMG_0178.jpg',
    bulletPoints: [
      'Ghostwriting, manuscript polishing, and biography development',
      'Cover art design, ISBN assignment, and digital distribution',
      'Downloadable PDF and Kindle ebook formatting'
    ],
    initiatives: [
      'Ghostwriting, manuscript polishing, and biography development',
      'Cover art design, ISBN assignment, and digital distribution',
      'Downloadable PDF and Kindle ebook formatting'
    ]
  },
  {
    id: 'web-digital',
    title: 'Websites & Digital Solutions',
    subtitle: 'Full-Stack Web Engineering',
    stats: '25+ Web Projects · Custom Web Portals',
    description: 'Building modern, high-performance web applications, enterprise portals, e-commerce platforms, and admin dashboards for organizations.',
    desc: 'Building modern, high-performance web applications, enterprise portals, e-commerce platforms, and admin dashboards for organizations.',
    image: '/images/gallery/IMG_0183.jpg',
    bulletPoints: [
      'Custom React, TypeScript & Tailwind CSS web applications',
      'Supabase & cloud database architecture integration',
      'Responsive UI/UX, security hardening, and admin dashboards'
    ],
    initiatives: [
      'Custom React, TypeScript & Tailwind CSS web applications',
      'Supabase & cloud database architecture integration',
      'Responsive UI/UX, security hardening, and admin dashboards'
    ]
  },
  {
    id: 'graphic-branding',
    title: 'Graphic Design & Branding',
    subtitle: 'Visual Identity & Media Production',
    stats: 'Brand Systems · Corporate Marketing',
    description: 'Designing distinctive logos, corporate identities, publication layouts, marketing graphics, and brand strategy for commercial growth.',
    desc: 'Designing distinctive logos, corporate identities, publication layouts, marketing graphics, and brand strategy for commercial growth.',
    image: '/images/gallery/IMG_0177.jpg',
    bulletPoints: [
      'Corporate logo design & brand style guides',
      'Book cover art, magazine layouts, and promotional media',
      'High-impact social media graphics and press kits'
    ],
    initiatives: [
      'Corporate logo design & brand style guides',
      'Book cover art, magazine layouts, and promotional media',
      'High-impact social media graphics and press kits'
    ]
  },
  {
    id: 'executive-advisory',
    title: 'Institutional & Enterprise Advisory',
    subtitle: 'Strategic Project Leadership',
    stats: 'Enterprise Strategy · Sovereign Policy',
    description: 'Advising public institutions, private corporations, and development partners on strategic execution, governance, and capital allocation.',
    desc: 'Advising public institutions, private corporations, and development partners on strategic execution, governance, and capital allocation.',
    image: '/images/gallery/IMG_0190.jpg',
    bulletPoints: [
      'Project feasibility modeling & operational execution',
      'Development finance & institutional fundraising advisory',
      'Sovereign partnership and stakeholder alignment'
    ],
    initiatives: [
      'Project feasibility modeling & operational execution',
      'Development finance & institutional fundraising advisory',
      'Sovereign partnership and stakeholder alignment'
    ]
  },
  {
    id: 'community-capacity',
    title: 'Community Impact & Training',
    subtitle: 'Mentorship & Youth Empowerment',
    stats: 'Capacity Building · Skills Acquisition',
    description: 'Empowering young agripreneurs, aspiring authors, and digital creators through structured mentorship, masterclasses, and field workshops.',
    desc: 'Empowering young agripreneurs, aspiring authors, and digital creators through structured mentorship, masterclasses, and field workshops.',
    image: '/images/gallery/IMG_0189.jpg',
    bulletPoints: [
      'Agribusiness and nursery management workshops',
      'Digital publishing masterclasses for upcoming writers',
      'Youth empowerment and technology skills training'
    ],
    initiatives: [
      'Agribusiness and nursery management workshops',
      'Digital publishing masterclasses for upcoming writers',
      'Youth empowerment and technology skills training'
    ]
  }
];

export const initialProducts: ProductItem[] = [
  {
    id: 'tenera-1year',
    name: 'F1 Hybrid Tenera Seedlings (1-Year-Old)',
    category: 'Agricultural Business',
    description: 'Field-ready, fully hardened F1 Hybrid Tenera oil palm seedlings ready for direct permanent field plantation establishment. High oil extraction and disease resistance.',
    image: '/images/gallery/IMG_0177.jpg',
    features: ['Price: ₦1,500 per seedling', 'Thin shell with thick fleshy mesocarp', 'Ready for direct field transplanting', 'High oil-bearing potential'],
    specs: 'Age: 12 months · Pre-hardened in polybags · De LUKE Ezeiji Agro Palm Nigeria Limited'
  },
  {
    id: 'tenera-8month',
    name: 'F1 Hybrid Tenera Seedlings (8-Month-Old)',
    category: 'Agricultural Business',
    description: 'Vigorous 8-month-old Tenera nursery seedlings exhibiting robust root establishment, ideal for intermediate nursery acclimation before plantation transplant.',
    image: '/images/gallery/IMG_0188.jpg',
    features: ['Price: ₦1,000 per seedling', 'Certified hybrid genetic vigor', 'High survival rate under nursery transfer', 'Bulk wholesale availability'],
    specs: 'Age: 8 months · Superior leaf development · Delivery available across Nigeria'
  },
  {
    id: 'tenera-young',
    name: 'F1 Hybrid Tenera Seedlings (1 & 3 Months)',
    category: 'Agricultural Business',
    description: 'Early-stage Tenera seedlings cultivated under controlled nursery beds, perfect for agricultural entrepreneurs establishing their own regional secondary nursery.',
    image: '/images/gallery/IMG_0195.jpg',
    features: ['3-Month Stage: ₦700 per seedling', '1-Month Nursery Starters available on enquiry', 'Nursery management and planting guidance provided', 'Discount on commercial bulk quantities'],
    specs: 'Stages: 1-month & 3-month · Sourced from Agbanoke, Ohofia Oduma, Enugu State'
  },
  {
    id: 'ebook-writing',
    name: 'Professional Ebook & Book Writing Suite',
    category: 'Digital Services',
    description: 'End-to-end writing and publishing preparation. From ideation to full manuscripts: novels, business guides, agricultural manuals, and educational books.',
    image: '/assets/clean/annual-report-2023.jpg',
    features: ['Novel, fiction, and business book writing', 'Editing, proofreading, and formatting', 'Kindle and PDF publishing preparation', 'Ebook cover design included'],
    specs: 'Luke Chukwunta International · Revisions included · Confidential ghostwriting'
  },
  {
    id: 'biography-service',
    name: 'Professional Biography & Profile Writing',
    category: 'Digital Services',
    description: 'Documenting personal journeys, achievements, and career milestones through engaging biographies, autobiographies, founder profiles, and executive dossiers.',
    image: '/assets/clean/mou-signing.jpg',
    features: ['Personal & professional biographies', 'Entrepreneur & founder profiles', 'Corporate executive profiles', 'Polished storytelling for print and web'],
    specs: 'Full interview consultation · High-impact narrative · Luke Chukwunta International'
  },
  {
    id: 'web-development',
    name: 'Modern Website Design & Online Presence',
    category: 'Digital Services',
    description: 'Helping businesses, entrepreneurs, and agribusinesses establish a strong international digital presence with modern, responsive, mobile-optimized websites.',
    image: '/assets/clean/tech-hub.jpg',
    features: ['Business & company profile websites', 'Personal biography & portfolio websites', 'Product showcase & landing pages', 'Mobile-responsive with WhatsApp integration'],
    specs: 'Custom design · Fast performance · SEO optimized for Google visibility'
  },
  {
    id: 'graphic-branding',
    name: 'Creative Graphic Design & Brand Identity',
    category: 'Digital Services',
    description: 'Professional visual design solutions to strengthen brand credibility: logos, business cards, advertising banners, ebook covers, and social media graphics.',
    image: '/agrotech_digital_field.jpg',
    features: ['Custom business logo design', 'Advertising banners and posters', 'Ebook & book cover illustrations', 'Complete corporate branding packages'],
    specs: 'High-resolution print and digital formats · Fast turnaround · International quality'
  }
];

export const initialProgrammes: ProgrammeItem[] = [
  {
    id: 'empower',
    title: 'Smallholder Agritech Empowerment Initiative (SAEI)',
    category: 'Farmer Empowerment',
    description: 'Subsidized provision of precision soil sensors, high-germination seed packages, and guaranteed off-take contracts for rural women and youth farmers.',
    targetBeneficiaries: '65,000 Smallholder Family Farms',
    impactSummary: 'Over $42M in direct farmer off-take payments disbursed across 18 states.',
    image: '/images/gallery/IMG_0186.jpg'
  },
  {
    id: 'food-sec',
    title: 'National Food Security Commercial Accelerator',
    category: 'Food Security',
    description: 'Low-interest structured equipment loans for grain and tuber commercial producers to double harvest volume and curb staple food inflation.',
    targetBeneficiaries: '1,200 Commercial Scale Agribusinesses',
    impactSummary: 'Added 340,000 Metric Tons of high-grade cereals to the strategic national grain reserve.',
    image: '/images/gallery/IMG_0177.jpg'
  },
  {
    id: 'water-resilience',
    title: 'AquaTerra Solar Irrigation Corridors',
    category: 'Agricultural Development',
    description: 'Constructing solar-powered communal irrigation canals, boreholes, and drip systems to enable year-round triple-cropping during dry seasons.',
    targetBeneficiaries: '320 Farming Cooperatives',
    impactSummary: 'Conserved 4.8 Billion liters of aquifer water while increasing off-season crop yields by 64%.',
    image: '/images/gallery/IMG_0188.jpg'
  }
];

export const initialInvestments: InvestmentOpportunity[] = [
  {
    id: 'inv-grain-corridor',
    title: 'Northern Grain Processing & Export Hub',
    sector: 'Agro-processing & Logistics',
    expectedReturn: '18.5% IRR (Fixed + Performance)',
    minTicket: '$25,000 USD (or Local Currency Equivalent)',
    description: 'Co-financing a 50,000-ton state-of-the-art cereal cleaning, packaging, and rail-linked warehousing facility in Kaduna Agricultural Free Zone.',
    status: 'Open',
    timeline: '5-Year Senior Debt / Mezzanine Note'
  },
  {
    id: 'inv-solar-irrigation',
    title: 'CleanWater Solar Agri-Infrastructure Bond',
    sector: 'Irrigation & Renewable Energy',
    expectedReturn: '14.2% Annual Coupon (Tax Exempt)',
    minTicket: '$10,000 USD',
    description: 'Green bond facility funding 1,500 solar-powered deep aquifer irrigation systems across drought-vulnerable smallholder clusters.',
    status: 'Open',
    timeline: '7-Year Sovereign Backed Green Bond'
  },
  {
    id: 'inv-drone-mechanisation',
    title: 'Autonomous Tractor & Drone Fleet Expansion',
    sector: 'Agricultural Technology & Fleet',
    expectedReturn: '22.0% Projected Equity IRR',
    minTicket: '$50,000 USD',
    description: 'Equity participation in deploying 400 telematics-enabled high-capacity harvesters and 120 spraying drones on pay-per-hectare revenue share.',
    status: 'Closing Soon',
    timeline: 'Series B Agrotech Growth Capital'
  }
];

export const initialPublications: Publication[] = [
  {
    id: 'ar-2025',
    title: 'Granoo Agrotech Annual Performance & Impact Report 2025',
    category: 'Annual Reports',
    date: 'February 2026',
    pages: 148,
    fileSize: '8.4 MB',
    abstract: 'Comprehensive audited review of operational milestones, $380M credit portfolio performance, farmer livelihood indexes, and institutional balance sheet.'
  },
  {
    id: 'soil-carbon-study',
    title: 'National Soil Carbon & Agronomic Telemetry Study 2026',
    category: 'Agricultural Research',
    date: 'January 2026',
    pages: 92,
    fileSize: '5.2 MB',
    abstract: 'Empirical data collected from 18,000 ground sensor probes outlining subterranean moisture retention, nitrogen leakage, and biochar enrichment kinetics.'
  },
  {
    id: 'irrigation-policy',
    title: 'Policy Framework for Solar-Powered Smallholder Irrigation',
    category: 'Policy Documents',
    date: 'November 2025',
    pages: 64,
    fileSize: '3.9 MB',
    abstract: 'Strategic recommendation dossier presented to the Federal Ministry of Agriculture and Water Resources for scaling community aquifer stewardship.'
  },
  {
    id: 'grain-storage-manual',
    title: 'Post-Harvest Loss Prevention & Hermetic Storage Manual',
    category: 'Farming Guidelines',
    date: 'October 2025',
    pages: 48,
    fileSize: '2.6 MB',
    abstract: 'Best-practice handbook for cooperative managers detailing temperature regulation, fumigation protocols, and aflatoxin mitigation.'
  }
];

export const initialNews: NewsArticle[] = [
  {
    id: 'news-boi-facility',
    title: 'De LUKE Ezeiji Agro Palm Expands F1 Hybrid Tenera Seedling Nursery to 250,000 Capacity',
    category: 'Agro Palm Expansion',
    date: 'November 09, 2026',
    readTime: '4 min read',
    excerpt: 'The Agbanoke, Ohofia Oduma nursery facility now holds over 250,000 vigorous F1 Hybrid Tenera seedlings across 1-month, 3-month (₦700), 8-month (₦1,000), and 1-year (₦1,500) stages.',
    content: 'De LUKE Ezeiji Agro Palm Nigeria Limited, founded and led by Luke Chukwunta, has announced the successful completion of its expanded nursery shaded canopy facility in Enugu State, offering certified high-yield oil palm varieties...',
    image: '',
    author: 'Editorial Desk'
  },
  {
    id: 'news-drought-resilience',
    title: 'Field Plantation Trials Confirm Superior Mesocarp Oil Yields for Tenera Palms',
    category: 'Agronomy Innovation',
    date: 'October 24, 2026',
    readTime: '3 min read',
    excerpt: 'Field trials confirm over 25-28% oil-to-bunch extraction ratio with thin shells and early ground-level harvesting within 3 years of field transplanting.',
    content: 'Commercial plantations utilizing De LUKE Ezeiji Agro Palm F1 Hybrid Tenera seedlings report rapid canopy establishment and early bearing, significantly outperforming uncertified local wild dura palm varieties...',
    image: '',
    author: 'Agronomy Team'
  },
  {
    id: 'news-export-packaging',
    title: 'Luke Chukwunta International Launches Global Writing & Web Solutions Portal',
    category: 'Digital Innovation',
    date: 'September 15, 2026',
    readTime: '5 min read',
    excerpt: 'Connecting clients in Nigeria, India, United States, United Kingdom, and Canada with ghostwriting, biography publishing, and corporate web development.',
    content: 'Luke Chukwunta International has consolidated its creative services into an integrated 5-step ordering process, offering transparent quotations and milestone reviews...',
    image: '',
    author: 'Operations Team'
  }
];

export const initialEvents: EventItem[] = [
  {
    id: 'event-summit-2026',
    title: 'South-East Oil Palm Plantation & Agritech Conference 2026',
    type: 'Agro Palm Summit',
    date: 'December 12 - 14, 2026',
    venue: 'Enugu International Conference Centre',
    location: 'Enugu State, Nigeria',
    description: 'Bringing together 1,500 oil palm farmers, investors, plantation managers, and agricultural researchers for high-yield Tenera seedling masterclasses.',
    image: '',
    registrationOpen: true
  },
  {
    id: 'event-farmer-bootcamp',
    title: 'De LUKE Ezeiji Palm Nursery & Plantation Spacing Workshop',
    type: 'Farmer Workshop',
    date: 'January 18 - 20, 2027',
    venue: 'Agro Palm Nursery Complex, Agbanoke',
    location: 'Ohofia Oduma, Aninri LGA, Enugu State',
    description: 'Hands-on practical training on nursery acclimation, root-ball transplanting, triangular spacing (143 palms/ha), and organic fertilization.',
    image: '/images/gallery/IMG_0188.jpg',
    registrationOpen: true
  },
  {
    id: 'event-export-expo',
    title: 'International Business Authors & Digital Creatives Expo',
    type: 'Creative Exhibition',
    date: 'March 05 - 08, 2027',
    venue: 'Eko Convention Centre',
    location: 'Lagos, Nigeria',
    description: 'Showcasing published books, corporate biographies, and modern web platforms developed by Luke Chukwunta International to global buyers.',
    image: '/images/gallery/IMG_0189.jpg',
    registrationOpen: true
  }
];

export const initialSuccessStories: SuccessStory[] = [
  {
    id: 'story-musa',
    farmerName: 'Chief Emeka Nwankwo',
    location: 'Aninri, Enugu State',
    farmType: 'Commercial Palm Plantation (40 Hectares)',
    quote: 'We planted 5,800 F1 Hybrid Tenera seedlings from De LUKE Ezeiji Agro Palm. Survival rate was over 98% and our trees started producing heavy fruit bunches by year three!',
    metrics: '+98% Survival Rate · Early 3-Yr Harvest · High Oil Content',
    image: '/images/gallery/IMG_0183.jpg',
    fullStory: 'Chief Emeka purchased 1-year hardened Tenera seedlings at ₦1,500 each. With guidance on 9m triangular spacing and fertilizer application, his farm now produces tons of fresh fruit bunches monthly.'
  },
  {
    id: 'story-amina',
    farmerName: 'Engr. David Okon',
    location: 'Owerri, Imo State',
    farmType: 'Tenera Palm Estate & Nursery Expansion (25 Hectares)',
    quote: 'Luke Chukwunta and his team delivered our order of 3,500 8-month-old seedlings directly to our site in prime condition. The growth vigor has been remarkable.',
    metrics: '3,500 Seedlings Planted · 100% Intact Delivery · ₦1,000/Unit',
    image: '/images/gallery/IMG_0177.jpg',
    fullStory: 'Engr. Okon established his oil palm plantation with De LUKE Ezeiji Agro Palm. The transparent tiered pricing and expert planting advisory saved his project millions of Naira in establishment costs.'
  }
];

export const initialPartners: Partner[] = [
  { id: 'boi', name: 'Bank of Industry (BOI)', category: 'Development Finance', initials: 'BOI' },
  { id: 'cbn', name: 'Central Bank Agri-Credit Guarantee', category: 'Central Regulatory', initials: 'CBN' },
  { id: 'afdb', name: 'African Development Bank (AfDB)', category: 'Multilateral Finance', initials: 'AfDB' },
  { id: 'fao', name: 'Food & Agriculture Organization', category: 'United Nations', initials: 'FAO' },
  { id: 'iita', name: 'International Institute of Tropical Agriculture', category: 'Research Partner', initials: 'IITA' },
  { id: 'ifad', name: 'International Fund for Agricultural Development', category: 'Development Partner', initials: 'IFAD' },
  { id: 'usda', name: 'Global Agricultural Science Alliance', category: 'Agronomy Alliance', initials: 'GASA' },
  { id: 'wfp', name: 'World Food Programme Procurement', category: 'Food Security Partner', initials: 'WFP' }
];

export const initialApplications: FarmerApplication[] = [];

export const initialUsers: User[] = [
  {
    id: 'usr-admin-01',
    fullName: 'System Administrator',
    email: 'admin@agrotech.org',
    phone: '+234 800 000 0000',
    country: 'Nigeria',
    state: 'FCT Abuja',
    address: 'Agrotech Towers, Plot 402 Central Business District',
    category: 'Admin',
    dateRegistered: '2026-01-01',
    isVerified: true
  },
  {
    id: 'usr-farmer-01',
    fullName: 'Alhaji Musa Danladi',
    email: 'musa.danladi@kanofarms.ng',
    phone: '+234 802 334 5566',
    country: 'Nigeria',
    state: 'Kano State',
    address: 'No. 14 Farm Settlement Road, Zaria Express',
    category: 'Farmer',
    dateRegistered: '2026-02-14',
    isVerified: true
  },
  {
    id: 'usr-investor-01',
    fullName: 'Claire Sterling',
    email: 'claire@sterlingcapital.com',
    phone: '+1 212 555 0198',
    country: 'United States',
    state: 'New York',
    address: '55 Wall Street, Suite 400, New York',
    category: 'Investor',
    dateRegistered: '2026-03-01',
    isVerified: true
  }
];

export const initialJobVacancies: JobVacancy[] = [
  {
    id: 'JOB-AGRO-01',
    title: 'Senior Agronomist & Precision Farming Specialist',
    department: 'Agronomy Operations',
    location: 'Kaduna Regional Hub / Field Operations',
    type: 'Full-time',
    status: 'Active',
    deadline: '2026-05-15',
    salaryRange: '$45,000 - $65,000 / annum',
    description: 'Lead large-scale crop advisory services, soil health telemetry analysis, and variable-rate fertilisation protocols across commercial client farms.',
    requirements: [
      'M.Sc. or Ph.D. in Agronomy, Soil Science, or Crop Protection',
      'Minimum of 6 years field agronomy management experience',
      'Proficiency in satellite NDVI interpretation and digital soil mapping',
      'Valid driving license and willingness to travel regionally'
    ],
    responsibilities: [
      'Design site-specific nutrient management recommendations',
      'Conduct multi-locational field trials for high-yield hybrid seed varieties',
      'Train local cooperative extension agents on IoT sensor placement',
      'Author monthly agronomic impact and yield forecasting reports'
    ]
  },
  {
    id: 'JOB-ENG-02',
    title: 'Drone Operations & Remote Sensing Engineer',
    department: 'Agritech & Remote Sensing',
    location: 'Abuja HQ / Regional Flights',
    type: 'Full-time',
    status: 'Active',
    deadline: '2026-05-20',
    salaryRange: '$40,000 - $55,000 / annum',
    description: 'Manage our multi-spectral drone fleet, autonomous RTK spray missions, and geospatial canopy imagery processing pipeline.',
    requirements: [
      'B.Sc. in Aerospace Engineering, Geoinformatics, or Computer Science',
      'Certified Commercial Remote Pilot License (Drone Flight Certification)',
      'Hands-on experience with QGIS, Pix4D, or ArcGIS software',
      'Strong diagnostic skills in drone hardware maintenance and firmware updates'
    ],
    responsibilities: [
      'Schedule and execute automated multi-spectral field mapping flights',
      'Process aerial thermal and multispectral telemetry into crop health maps',
      'Calibrate autonomous bio-fungicide payload spray drones',
      'Maintain flight safety logs and FAA/Civil Aviation compliance documentation'
    ]
  },
  {
    id: 'JOB-FIN-03',
    title: 'Agribusiness Credit Risk & Underwriting Analyst',
    department: 'Agricultural Finance',
    location: 'Lagos Financial Office',
    type: 'Full-time',
    status: 'Active',
    deadline: '2026-05-30',
    salaryRange: '$38,000 - $50,000 / annum',
    description: 'Underwrite agricultural loan and equipment lease applications using satellite vegetation metrics, cash-flow models, and credit scoring algorithms.',
    requirements: [
      'B.Sc. in Finance, Economics, Agricultural Economics, or Accounting',
      'Minimum 3 years underwriting experience in agri-finance or banking',
      'Strong quantitative modeling skills in Excel/Python',
      'Knowledge of central bank agricultural guarantee programs'
    ],
    responsibilities: [
      'Assess credit risk profiles for commercial smallholder cooperatives',
      'Synthesize satellite NDVI history with borrower financial statements',
      'Monitor loan portfolio non-performing asset indicators',
      'Structure structured equipment leasing agreements'
    ]
  },
  {
    id: 'JOB-EXT-04',
    title: 'Regional Farm Extension Lead',
    department: 'Farmer Relations & Extension',
    location: 'Ibadan Extension Center',
    type: 'Full-time',
    status: 'Active',
    deadline: '2026-06-10',
    salaryRange: '$30,000 - $42,000 / annum',
    description: 'Direct community extension officers, manage farmer onboarding bootcamps, and facilitate cooperative cluster registration.',
    requirements: [
      'Degree in Agricultural Extension, Rural Development, or Sociology',
      'Fluency in English and local languages (Yoruba / Hausa / Igbo)',
      'Proven record of rural community mobilization'
    ],
    responsibilities: [
      'Organize farmer field schools and precision hardware demonstrations',
      'Oversee cooperative registration and KYC document verification',
      'Manage dispute resolution and off-take delivery scheduling'
    ]
  },
  {
    id: 'JOB-GT-05',
    title: 'Graduate Trainee - Agricultural Innovation Program 2026',
    department: 'Executive Development',
    location: 'Abuja HQ (Rotational)',
    type: 'Graduate Trainee',
    status: 'Active',
    deadline: '2026-06-30',
    salaryRange: 'Competitive Trainee Stipend',
    description: '18-month fast-track rotational program across Agronomy, Ag-Tech IoT, Credit Risk, and Commodity Logistics for top-tier graduates.',
    requirements: [
      'First-Class or Second-Class Upper Degree in Agriculture, Engineering, Economics or Tech',
      'Graduated within the last 24 months',
      'Exceptional leadership, analytical, and communication skills'
    ],
    responsibilities: [
      'Complete rotations across 4 operational departments',
      'Deliver a capstone agricultural development strategy project',
      'Participate in field deployment missions across farming hubs'
    ]
  }
];

export const initialJobApplications: JobApplication[] = [];

export const initialInvestmentApplications: InvestmentApplication[] = [];

export const initialFarmerRegistrations: FarmerRegistration[] = [];

export const initialEnquiries: EnquiryMessage[] = [];

export const initialAuditLogs: AuditLog[] = [];

export const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    about: 'About',
    products: 'Products & Solutions',
    impact: 'Impact',
    investment: 'Investment',
    resources: 'Resources',
    portal: 'Services',
    admin: 'Admin CMS',
    heroBadge: 'Luke Chukwunta International',
    heroTitle1: 'Turning Ideas Into',
    heroTitle2: 'Opportunities.',
    heroSubtitle: 'Welcome to Luke Chukwunta International & De LUKE Ezeiji Agro Palm Nigeria Limited. Turning ideas into professional books, modern websites, creative branding, and supplying high-yield F1 Hybrid Tenera oil palm seedlings.',
    getStarted: 'Explore Services',
    learnMore: 'About Founder',
    ourMission: 'Our Mission',
    ourVision: 'Our Vision',
    ourImpact: 'Our Enterprise',
    accessPortal: 'Access Farmer Services',
    whoWeServe: 'Who We Serve',
    thematicAreas: 'Our Thematic Areas',
    programmes: 'Agricultural Programmes',
    latestNews: 'Latest News & Insights',
    upcomingEvents: 'Upcoming Events & Exhibitions',
    readMore: 'Read More',
    downloadPdf: 'Download Document',
    subscribeNewsletter: 'Subscribe to Enterprise Updates',
    chatWhatsApp: 'Chat on WhatsApp',
    online: 'Online',
    welcomeChat: 'Hello! Welcome to Luke Chukwunta International & De LUKE Ezeiji Agro Palm. How can we assist you today?'
  },
  es: {
    home: 'Inicio',
    about: 'Nosotros',
    products: 'Productos y Soluciones',
    impact: 'Impacto',
    investment: 'Inversión',
    resources: 'Recursos',
    portal: 'Servicios',
    admin: 'CMS Admin',
    heroBadge: 'Organización de Agricultura Sostenible',
    heroTitle1: 'Llevando Innovación a',
    heroTitle2: 'Su Viaje Agrícola.',
    heroSubtitle: 'Desde la agricultura de precisión hasta prácticas sostenibles, le ayudamos a cultivar con mayor eficiencia y rentabilidad.',
    getStarted: 'Comenzar',
    learnMore: 'Conocer Más',
    ourMission: 'Nuestra Misión',
    ourVision: 'Nuestra Visión',
    ourImpact: 'Nuestro Impacto',
    accessPortal: 'Acceder a Servicios Agrícolas',
    whoWeServe: 'A Quién Servimos',
    thematicAreas: 'Áreas Temáticas',
    programmes: 'Programas Agrícolas',
    latestNews: 'Últimas Noticias y Perspectivas',
    upcomingEvents: 'Próximos Eventos y Ferias',
    readMore: 'Leer Más',
    downloadPdf: 'Descargar Documento',
    subscribeNewsletter: 'Suscríbete a Inteligencia Agrícola',
    chatWhatsApp: 'Chatear por WhatsApp',
    online: 'En Línea',
    welcomeChat: '¡Hola! Por favor indíquenos cómo podemos ayudarle hoy.'
  },
  'pt-br': {
    home: 'Início',
    about: 'Sobre Nós',
    products: 'Produtos e Soluções',
    impact: 'Impacto',
    investment: 'Investimentos',
    resources: 'Recursos',
    portal: 'Serviços',
    admin: 'Painel Admin',
    heroBadge: 'Organização de Agricultura Sustentável',
    heroTitle1: 'Trazendo Inovação para',
    heroTitle2: 'Sua Jornada Agrícola.',
    heroSubtitle: 'Da agricultura de precisão às práticas sustentáveis, ajudamos você a produzir com mais eficiência e rentabilidade.',
    getStarted: 'Começar Agora',
    learnMore: 'Saiba Mais',
    ourMission: 'Nossa Missão',
    ourVision: 'Nossa Visão',
    ourImpact: 'Nosso Impacto',
    accessPortal: 'Acessar Serviços do Produtor',
    whoWeServe: 'A Quem Atendemos',
    thematicAreas: 'Áreas Temáticas',
    programmes: 'Programas Agropecuários',
    latestNews: 'Últimas Notícias e Análises',
    upcomingEvents: 'Próximos Eventos e Feiras',
    readMore: 'Ler Mais',
    downloadPdf: 'Baixar Documento',
    subscribeNewsletter: 'Assine Nossa Inteligência Agrícola',
    chatWhatsApp: 'Conversar no WhatsApp',
    online: 'Online',
    welcomeChat: 'Olá! Por favor, conte-nos como podemos ajudar você hoje.'
  },
  pt: {
    home: 'Início',
    about: 'Sobre Nós',
    products: 'Produtos e Soluções',
    impact: 'Impacto',
    investment: 'Investimento',
    resources: 'Recursos',
    portal: 'Serviços',
    admin: 'Painel Admin',
    heroBadge: 'Agricultura Sustentável',
    heroTitle1: 'Inovação e Tecnologia para',
    heroTitle2: 'O Seu Percurso Agrícola.',
    heroSubtitle: 'Da agricultura de precisão às práticas sustentáveis, apoiamos o seu cultivo com máxima eficiência e rentabilidade.',
    getStarted: 'Começar',
    learnMore: 'Saber Mais',
    ourMission: 'A Nossa Missão',
    ourVision: 'A Nossa Visão',
    ourImpact: 'O Nosso Impacto',
    accessPortal: 'Aceder aos Serviços Agrícolas',
    whoWeServe: 'A Quem Servimos',
    thematicAreas: 'Áreas Temáticas',
    programmes: 'Programas Agrícolas',
    latestNews: 'Últimas Notícias e Análises',
    upcomingEvents: 'Próximos Eventos e Congressos',
    readMore: 'Ler Mais',
    downloadPdf: 'Descarregar Documento',
    subscribeNewsletter: 'Subscrever Boletim Agrícola',
    chatWhatsApp: 'Falar no WhatsApp',
    online: 'Disponível',
    welcomeChat: 'Olá! Diga-nos em que podemos ser úteis hoje.'
  },
  fr: {
    home: 'Accueil',
    about: 'À Propos',
    products: 'Produits & Solutions',
    impact: 'Impact',
    investment: 'Investissement',
    resources: 'Ressources',
    portal: 'Services',
    admin: 'Admin CMS',
    heroBadge: 'Organisation d’Agriculture Durable',
    heroTitle1: 'Apporter l’Innovation à',
    heroTitle2: 'Votre Parcours Agricole.',
    heroSubtitle: 'De l’agriculture de précision aux pratiques durables, nous vous aidons à produire avec plus d’efficacité et de rentabilité.',
    getStarted: 'Commencer',
    learnMore: 'En Savoir Plus',
    ourMission: 'Notre Mission',
    ourVision: 'Notre Vision',
    ourImpact: 'Notre Impact',
    accessPortal: 'Accéder aux Services Agricoles',
    whoWeServe: 'Qui Nous Servons',
    thematicAreas: 'Domaines Thématiques',
    programmes: 'Programmes Agricoles',
    latestNews: 'Actualités & Analyses',
    upcomingEvents: 'Événements & Expositions',
    readMore: 'Lire Plus',
    downloadPdf: 'Télécharger le Document',
    subscribeNewsletter: 'Abonnez-vous aux Analyses Agricoles',
    chatWhatsApp: 'Discuter sur WhatsApp',
    online: 'En Ligne',
    welcomeChat: 'Bonjour ! Comment pouvons-nous vous aider aujourd’hui ?'
  }
};

export const initialServices: ServiceItem[] = [
  {
    id: 'ebook-writing',
    title: 'Ebook & Book Writing Services',
    tagline: 'Transforming ideas and manuscripts into well-organized publications',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
    category: 'Writing',
    description: 'From ideation to full manuscripts: novels, fiction, business guides, agricultural manuals, and educational publications ready for Amazon Kindle and print.',
    items: [
      'Professional ebook writing & ghostwriting',
      'Novel, fiction, and creative storytelling',
      'Agricultural & palm plantation manuals',
      'Business & entrepreneurship publications',
      'Editing, proofreading & formatting',
      'Kindle & print-ready cover design'
    ]
  },
  {
    id: 'biography-dev',
    title: 'Professional Biography Development',
    tagline: 'Everyone has a story worth telling — presented with prestige and credibility',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1000&q=80',
    category: 'Biography',
    description: 'Documenting personal journeys, achievements, and career milestones through engaging biographies, autobiographies, founder profiles, and corporate dossiers.',
    items: [
      'Personal journey & milestone biographies',
      'Professional & academic career profiles',
      'Entrepreneur & startup founder stories',
      'Corporate leadership & executive dossiers',
      'Full-length memoirs & legacy books',
      'Executive speaking & media backgrounders'
    ]
  },
  {
    id: 'web-dev',
    title: 'Website Design & Development',
    tagline: 'Modern, mobile-friendly websites that establish your global online presence',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    category: 'Web',
    description: 'Helping businesses, entrepreneurs, and agribusinesses establish a strong international digital presence with modern, responsive, mobile-optimized websites.',
    items: [
      'Modern corporate & enterprise websites',
      'Personal portfolio & biography sites',
      'Agribusiness showcase & product catalogs',
      'Mobile-responsive with WhatsApp integration',
      'SEO optimization for Google ranking',
      'Fast, modern, high-converting layouts'
    ]
  },
  {
    id: 'graphic-branding',
    title: 'Creative Graphic Design & Branding',
    tagline: 'Visual communication solutions that strengthen brand identity',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80',
    category: 'Design',
    description: 'Professional visual design solutions to strengthen brand credibility: logos, business cards, advertising banners, ebook covers, and social media flyers.',
    items: [
      'Custom corporate logo design',
      'Professional business cards & stationery',
      'Digital advertising & promotional banners',
      'Ebook & print book cover design',
      'Social media marketing graphics',
      'Complete brand identity guidelines'
    ]
  },
  {
    id: 'agro-palm',
    title: 'De LUKE Ezeiji Agro Palm Seedlings',
    tagline: 'Quality F1 Hybrid Tenera Oil Palm Seedlings (₦700 – ₦1,500)',
    image: '/images/gallery/IMG_0186.jpg',
    category: 'Agriculture',
    description: 'Certified F1 Hybrid Tenera oil palm seedlings across 1-month, 3-month (₦700), 8-month (₦1,000), and 1-year (₦1,500) growth stages with direct delivery and plantation support.',
    items: [
      '1-Month-Old Tenera seedlings (Nursery starter — Enquiry)',
      '3-Month-Old Tenera seedlings (₦700 / unit)',
      '8-Month-Old Tenera seedlings (₦1,000 / unit)',
      '1-Year-Old Tenera seedlings (₦1,500 / unit — Field-ready)',
      'Retail & wholesale bulk plantation supply',
      'Planting spacing & nursery management guidance'
    ]
  }
];

export const initialBooks: BookPublication[] = [
  {
    id: 'book-1',
    title: 'Plant The Vision: The Comprehensive Guide to F1 Hybrid Tenera Oil Palm Farming',
    subtitle: 'From Seedling Selection to High-Yield Commercial Plantation Harvesting',
    author: 'Luke Chukwunta',
    category: 'Agro-Business Manuals',
    description: 'An authoritative, step-by-step master handbook written by entrepreneur Luke Chukwunta on establishing, managing, and scaling commercial oil palm estates in Nigeria and West Africa.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    fileName: 'Plant_The_Vision_Oil_Palm_Guide.pdf',
    pages: 148,
    fileSize: '4.8 MB',
    readTime: '35 min read',
    featured: true,
    publishDate: 'Nov 2026',
    downloadCount: 342,
    format: 'PDF Document',
    sampleExcerpt: 'The journey of every prosperous plantation begins not in the soil, but in the precision of the seed. When you plant certified F1 Hybrid Tenera, you invest in four decades of compounding agricultural returns. This guide covers the complete germination, spacing geometry, and nutrient management required for exceptional yields.'
  },
  {
    id: 'book-2',
    title: 'Turning Ideas Into Opportunities',
    subtitle: 'The Strategic Playbook for African Agripreneurs and Digital Builders',
    author: 'Luke Chukwunta',
    category: 'Entrepreneurship',
    description: 'A transformative business manifesto detailing actionable frameworks for taking raw entrepreneurial concepts in writing, digital services, and farming, and turning them into profitable sustainable enterprises.',
    coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    fileName: 'Turning_Ideas_Into_Opportunities.pdf',
    pages: 210,
    fileSize: '6.2 MB',
    readTime: '45 min read',
    featured: true,
    publishDate: 'Oct 2026',
    downloadCount: 518,
    format: 'PDF Document',
    sampleExcerpt: 'Opportunity does not announce itself with fanfare; it hides inside everyday bottlenecks waiting for an entrepreneur with the courage to build systems. Whether publishing books, designing digital architectures, or planting oil palm groves, disciplined execution always separates dreaming from lasting enterprise.'
  },
  {
    id: 'book-3',
    title: 'Echoes of Heritage: The Oduma Chronicles',
    subtitle: 'A Memoir and Cultural Biography of Community, Resilience, and Destiny',
    author: 'Luke Chukwunta',
    category: 'Biographies & Memoirs',
    description: 'A deeply personal biography capturing the rich cultural roots of Aninri, Enugu State, lessons in tenacity, communal leadership, and the enduring spirit of African industry.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    fileName: 'Echoes_of_Heritage_Memoir.pdf',
    pages: 180,
    fileSize: '5.1 MB',
    readTime: '40 min read',
    featured: true,
    publishDate: 'Sept 2026',
    downloadCount: 289,
    format: 'PDF Document',
    sampleExcerpt: 'Growing up under the vast Enugu skies, the earth was more than dirt; it was a teacher of patience, resilience, and unshakeable hope. Every elder told stories not just of the past, but of the responsibility we carry to build institutions that outlast our generation.'
  },
  {
    id: 'book-4',
    title: 'The Digital Blueprint: Modern Web Architecture for Small Enterprises',
    subtitle: 'Creating High-Converting Online Platforms Without Bloat',
    author: 'Luke Chukwunta',
    category: 'Articles & Essays',
    description: 'A practical technical guide for business owners on building fast, mobile-responsive web platforms, search engine optimization, and direct client conversions.',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    fileName: 'The_Digital_Blueprint_Websites.pdf',
    pages: 94,
    fileSize: '3.4 MB',
    readTime: '25 min read',
    featured: false,
    publishDate: 'Nov 2026',
    downloadCount: 195,
    format: 'PDF Document',
    sampleExcerpt: 'In 2026 and beyond, your website is your 24/7 global headquarters. Speed, clean aesthetics, and immediate clarity of value determine whether visitors become lifelong partners.'
  }
];

export const initialSiteVisuals: Record<string, SiteVisualSlot> = {
  hero_main: {
    slotKey: 'hero_main',
    title: 'Homepage Main Hero Visual',
    targetPage: 'Homepage',
    imageUrl: '/granoo-hero-field.jpg',
    caption: 'Formal agricultural furrowed farm field at sunrise',
    updatedAt: '2026-11-11'
  },
  homepage_spotlight: {
    slotKey: 'homepage_spotlight',
    title: 'Homepage Founder & Spotlight Card',
    targetPage: 'Homepage',
    imageUrl: '/luke_chukwunta_ceo.png',
    caption: 'Luke Chukwunta Founder & CEO',
    updatedAt: '2026-11-11'
  },
  homepage_books_banner: {
    slotKey: 'homepage_books_banner',
    title: 'Books & Publishing Showcase Header',
    targetPage: 'Homepage',
    imageUrl: '/images/gallery/IMG_0178.jpg',
    caption: 'Writing and publishing collection banner',
    updatedAt: '2026-11-11'
  },
  digital_solutions_hero: {
    slotKey: 'digital_solutions_hero',
    title: 'Digital Solutions & Web Design Hero',
    targetPage: 'Digital Solutions',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    caption: 'Web engineering and software architecture',
    updatedAt: '2026-11-11'
  },
  services_main: {
    slotKey: 'services_main',
    title: 'Products & Services Overview Banner',
    targetPage: 'Services',
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=80',
    caption: 'Comprehensive service offerings studio',
    updatedAt: '2026-11-11'
  },
  fertilizer_hero: {
    slotKey: 'fertilizer_hero',
    title: 'Fertilizer & Soil Nutrition Hero Banner',
    targetPage: 'Fertilizers',
    imageUrl: fertilizerHeroImg,
    caption: 'Oil palm plantation nutrient application at golden hour',
    updatedAt: '2026-12-12'
  }
};


export const initialAgroGallery: MediaGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'De LUKE Ezeiji Shaded Canopy Nursery Facility',
    description: 'Over 250,000 F1 Hybrid Tenera oil palm seedlings neatly organized under protective thatch shading beds at Agbanoke, Ohofia Oduma.',
    type: 'image',
    url: '/images/gallery/IMG_0186.jpg',
    category: 'Nursery Facility',
    stage: 'Multi-Stage Beds',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-2',
    title: 'Field-Ready 1-Year F1 Hybrid Tenera Seedlings',
    description: 'Fully pre-hardened 12-month seedlings in heavy-duty polybags exhibiting robust root balls and thick vegetative vigor, ready for transplant.',
    type: 'image',
    url: '/images/gallery/IMG_0177.jpg',
    category: 'Field-Ready Seedlings',
    stage: '1-Year-Old (₦1,500)',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-3',
    title: 'High-Yielding Ripe Fresh Fruit Bunches (FFB)',
    description: 'Heavily laden oil palm tree displaying dense clusters of ripe black-and-red Tenera fruits with exceptional mesocarp oil extraction yield.',
    type: 'image',
    url: '/images/gallery/IMG_0183.jpg',
    category: 'Mature Harvest',
    stage: 'FFB Clusters',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-4',
    title: 'Vigorous Polybag Seedlings in Rapid Growth Stage',
    description: 'Healthy, pest-free Tenera seedlings receiving specialized organic nutrient fortification and daily micro-sprinkler irrigation.',
    type: 'image',
    url: '/images/gallery/IMG_0188.jpg',
    category: 'Nursery Stock',
    stage: '8-Month-Old (₦1,000)',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-5',
    title: 'Low-Stem Heavy-Fruiting Mature Tenera Palm',
    description: 'Demonstrating early maturity and compact canopy structure of certified F1 Hybrid Tenera trees, allowing effortless ground harvesting.',
    type: 'image',
    url: '/images/gallery/IMG_0189.jpg',
    category: 'Mature Harvest',
    stage: 'Early Maturity',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-6',
    title: 'Sprouted Germinated Seeds in Nursery Seedbeds',
    description: 'Carefully tended 1-month-old germinated palm sprouts developing their primary taproots in fine potting loam.',
    type: 'image',
    url: '/images/gallery/IMG_0179.jpg',
    category: 'Germination Stage',
    stage: '1-Month-Old',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-7',
    title: 'Elaeis Guineensis Palm Grove & Field Growth',
    description: 'Young Tenera oil palm established in fertile soil demonstrating rapid canopy spread and deep anchorage.',
    type: 'image',
    url: '/images/gallery/IMG_0190.jpg',
    category: 'Field Plantation',
    stage: 'Field Growth',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-8',
    title: '3 to 8-Month Seedlings Under Controlled Canopy',
    description: 'Intermediate nursery stage sheltered from excessive tropical sun while acclimating toward full field resilience.',
    type: 'image',
    url: '/images/gallery/IMG_0195.jpg',
    category: 'Nursery Stock',
    stage: '3-Month-Old (₦700)',
    dateAdded: '2026-11-09'
  },
  {
    id: 'gal-9',
    title: 'Healthy Frond Spines & Root Base Development',
    description: 'Close inspection of vigorous seedling stem base showing complete freedom from crown rot or fungal deficiency.',
    type: 'image',
    url: '/images/gallery/IMG_0178.jpg',
    category: 'Seedling Quality',
    stage: 'Inspection Verified',
    dateAdded: '2026-11-09'
  }
];

export const initialWebProjects: WebProject[] = [
  {
    id: 'web-1',
    title: 'De LUKE Ezeiji Agro Palm Portal',
    client: 'De LUKE Ezeiji Agro Palm Nig. Ltd',
    category: 'Agro-Platform',
    description: 'Modern agricultural commerce platform with real-time seedling catalog, WhatsApp ordering, plantation guidance, and inventory management.',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    url: 'https://lukechukwunta.com',
    tags: ['React', 'Tailwind CSS', 'TypeScript', 'Responsive Design', 'WhatsApp API'],
    status: 'Live',
    featured: true,
    dateAdded: '2026-11-01'
  },
  {
    id: 'web-2',
    title: 'Apex Sovereign Capital & Investment Portal',
    client: 'Apex Global Financial Advisory',
    category: 'Corporate',
    description: 'High-end institutional corporate website featuring investor relations portals, bond term sheets, SEC filing archives, and interactive financial calculators.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    url: 'https://apex-capital-demo.com',
    tags: ['Next.js', 'Tailwind', 'Interactive Charts', 'SEO Optimized'],
    status: 'Live',
    featured: true,
    dateAdded: '2026-10-15'
  },
  {
    id: 'web-3',
    title: 'Author & Biography Publishing Showcase',
    client: 'Heritage Literary Group & Global Authors',
    category: 'Portfolio & Author',
    description: 'Elegant personal branding and book marketing platform with digital chapter previews, e-reader integration, sample downloads, and direct order workflows.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    url: 'https://authorportfolio-demo.com',
    tags: ['Modern UI', 'E-commerce', 'Stripe/Paystack', 'Speed Optimized'],
    status: 'Live',
    featured: true,
    dateAdded: '2026-09-28'
  },
  {
    id: 'web-4',
    title: 'AfriMarket Superstore E-Commerce Platform',
    client: 'Pan-African Agro Exporters',
    category: 'E-Commerce',
    description: 'Scalable multi-currency online store featuring shopping cart, automated inventory alerts, coupon engine, customer reviews, and payment gateway integration.',
    image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80',
    url: 'https://afrimarket-store-demo.com',
    tags: ['Full-Stack', 'Payment Gateway', 'Cart System', 'Inventory Sync'],
    status: 'In Development',
    featured: false,
    dateAdded: '2026-11-05'
  },
  {
    id: 'web-5',
    title: 'Logistics Fleet & Cargo Telematics Dashboard',
    client: 'Trans-Sahara Logistics Network',
    category: 'Web Application',
    description: 'Real-time vehicle tracking interface, dispatch management system, automated delivery receipts, and live driver communication dashboard.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    url: 'https://trans-cargo-demo.com',
    tags: ['Real-Time', 'GPS Tracking', 'Dashboard UI', 'WebSockets'],
    status: 'In Development',
    featured: false,
    dateAdded: '2026-10-20'
  }
];

export const initialFertilizers: FertilizerProduct[] = [
  {
    id: 'fert-indorama-urea-46',
    name: 'Indorama Fertilizer Urea (N 46%+)',
    category: 'Nitrogen & Potash',
    formula: 'N 46%+ Granular Urea',
    bagWeight: '50 kg Bag',
    price: 55000,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/indorama-urea.jpg',
    description:
      'Authentic Indorama Fertilizer Urea N 46%+ delivering concentrated fast-acting nitrogen for rapid vegetative frond growth, healthy dark-green leaves, and vigorous crop canopy expansion.',
    applicationGuide: 'Apply 150–250g per young palm ring during rainy season; side-dress maize and rice.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-golden-npk-201010',
    name: "Golden Fertilizer NPK 20-10-10 (Farmers' Friend)",
    category: 'Compound NPK',
    formula: 'NPK 20-10-10',
    bagWeight: '25 kg Bag',
    price: 75000,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/golden-npk-201010.jpg',
    description:
      "Genuine Golden Fertilizer NPK 20-10-10 (Farmers' Friend, BAGCO 25kg) high-nitrogen compound blend engineered for nursery seedlings, maize, cassava, vegetables, and oil palm establishment.",
    applicationGuide: 'Apply 150–200g per nursery or newly transplanted Tenera seedling twice yearly.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-masterchem-npk-3mgo',
    name: 'Masterchem Fertilizer NPK 12:12:17 + 3MgO',
    category: 'Palm & Organic',
    formula: 'NPK 12:12:17 + 3MgO',
    bagWeight: '50 kg Bag',
    price: 72000,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/masterchem-npk-3mgo.jpg',
    description:
      'Masterchem Fertilizer NPK 12:12:17 + 3MgO formulated for bearing and mature oil palm plantations, rich in potassium and elevated magnesium (3MgO) for heavy Fresh Fruit Bunch (FFB) yields.',
    applicationGuide: 'Apply 1.5–2.0 kg per mature fruiting palm tree in circular ring twice yearly.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-masterchem-npk-2mgo',
    name: 'Masterchem Fertilizer NPK 12:12:17 + 2MgO',
    category: 'Palm & Organic',
    formula: 'NPK 12:12:17 + 2MgO',
    bagWeight: '50 kg Bag',
    price: 60000,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/masterchem-npk-2mgo.jpg',
    description:
      'SON MANCAP-certified Masterchem Fertilizer NPK 12:12:17 + 2MgO (50 kg Net) balanced oil palm and tree crop compound blend driving bunch weight and trunk vigor.',
    applicationGuide: 'Apply 1.0–1.5 kg per young bearing palm at onset and peak of rains.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-golden-npk-121217',
    name: 'Golden Fertilizer NPK 12-12-17 + 2% MgO',
    category: 'Compound NPK',
    formula: 'NPK 12-12-17 + 2% MgO',
    bagWeight: '50 kg Bag',
    price: 46000,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/golden-npk-121217.jpg',
    description:
      'Golden Fertilizer NPK 12-12-17 + 2% MgO (50 kg Net) premium potassium-magnesium compound fertilizer promoting dense palm fruit bunches, higher oil extraction, and tuber bulking.',
    applicationGuide: 'Broadcast 1.0–1.5 kg within the weeded circle around palm canopy drip line.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-masterchem-kieserite',
    name: 'Master Chemicals Kieserite Granules (Mg 15% · S 12%)',
    category: 'Palm & Organic',
    formula: 'Mg: 15% min · S: 12% min',
    bagWeight: '50 kg Bag',
    price: 34000,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/masterchem-kieserite.jpg',
    description:
      'Master Chemicals Kieserite Granules (Mg 15% min, S 12% min) specialty magnesium and sulphur soil nutrient preventing frond yellowing (orange frond disease) and boosting oil synthesis in Tenera palms.',
    applicationGuide: 'Apply 0.5–1.0 kg per palm annually alongside NPK or MOP applications.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-mop-standard-bag',
    name: 'MOP Muriate of Potash (0-0-60) — Standard Bag',
    category: 'Nitrogen & Potash',
    formula: 'K₂O 60% High Potash',
    bagWeight: '50 kg Bag',
    price: 42500,
    stockStatus: 'In Stock',
    image: '/images/fertilizers/mop-standard.jpg',
    description:
      'High-purity Muriate of Potash (MOP 50kg Net) essential for oil palm fruit bunch development, starch storage, kernel weight, and dry-season stress tolerance.',
    applicationGuide: 'Apply 1.0–1.5 kg per fruiting palm tree annually in two split applications.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-mop-depot-stack',
    name: 'MOP Muriate of Potash (0-0-60) — Estate Depot Stock',
    category: 'Nitrogen & Potash',
    formula: 'K₂O 60% Granular Potash',
    bagWeight: '50 kg Bag',
    price: 42000,
    stockStatus: 'Bulk Available',
    image: '/images/fertilizers/mop-depot.jpg',
    description:
      'Ready-for-dispatch warehouse pallet stacks of MOP (50kg Net) supplying cooperative growers, commercial oil palm plantations, and cassava/yam estates.',
    applicationGuide: 'Apply 200–300 kg per hectare per season based on soil potash index.',
    dateAdded: '2026-12-12'
  },
  {
    id: 'fert-mop-bulk-lot',
    name: 'MOP Muriate of Potash (0-0-60) — Commercial Plantation Lot',
    category: 'Nitrogen & Potash',
    formula: 'K₂O 60% Wholesale Tonnage',
    bagWeight: '50 kg Bag',
    price: 41500,
    stockStatus: 'Bulk Available',
    image: '/images/fertilizers/mop-commercial.jpg',
    description:
      'Discounted commercial plantation allocation of MOP (50kg Net) for multi-hectare estates and outgrower associations ordering truckload quantities.',
    applicationGuide: 'Ideal for bulk plantation fertilization schedules alongside Urea and Kieserite.',
    dateAdded: '2026-12-12'
  }
];






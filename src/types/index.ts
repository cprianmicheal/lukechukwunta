export type Language = 'en' | 'es' | 'pt-br' | 'pt' | 'fr';

export type PageId =
  | 'home'
  | 'about'
  | 'about/overview'
  | 'about/mission-vision'
  | 'about/leadership'
  | 'about/board-of-directors'
  | 'about/partners'
  | 'about/impact'
  | 'agriculture'
  | 'fertilizer'
  | 'products'
  | 'services'
  | 'investment'
  | 'farmers'
  | 'projects'
  | 'programmes'
  | 'research'
  | 'news'
  | 'media'
  | 'publications'
  | 'careers'
  | 'careers/jobs'
  | 'careers/status'
  | 'contact'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'reset-password'
  | 'verify-email'
  | 'dashboard'
  | 'admin'
  | string;

export type AccountCategory =
  | 'Farmer'
  | 'Investor'
  | 'Agricultural Partner'
  | 'Customer'
  | 'Researcher'
  | 'Cooperative'
  | 'General User'
  | 'Admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  address: string;
  category: AccountCategory;
  dateRegistered: string;
  isVerified?: boolean;
}

export interface Leader {
  id: string;
  name: string;
  position: string;
  category: 'executive' | 'board' | 'management';
  photo: string;
  bio: string;
  qualifications: string;
}

export interface ImpactStat {
  id: string;
  key: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  description: string;
}

export interface ThematicArea {
  id: string;
  title: string;
  subtitle?: string;
  stats?: string;
  description?: string;
  desc?: string;
  image: string;
  bulletPoints?: string[];
  initiatives?: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  features: string[];
  specs?: string;
}

export interface ProgrammeItem {
  id: string;
  title: string;
  category: string;
  description: string;
  targetBeneficiaries: string;
  impactSummary: string;
  image: string;
}

export interface InvestmentOpportunity {
  id: string;
  title: string;
  sector: string;
  expectedReturn: string;
  minTicket: string;
  description: string;
  status: 'Open' | 'Fully Subscribed' | 'Closing Soon';
  timeline: string;
}

export interface Publication {
  id: string;
  title: string;
  category: string;
  date: string;
  pages: number;
  fileSize: string;
  abstract: string;
  downloadUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: string;
  date: string;
  venue: string;
  location: string;
  description: string;
  image: string;
  registrationOpen: boolean;
}

export interface SuccessStory {
  id: string;
  farmerName: string;
  location: string;
  farmType: string;
  quote: string;
  metrics: string;
  image: string;
  fullStory: string;
}

export interface Partner {
  id: string;
  name: string;
  category: string;
  initials: string;
}

export interface JobVacancy {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Graduate Trainee';
  status: 'Active' | 'Closed' | 'Draft';
  deadline: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  salaryRange?: string;
}

export interface JobApplication {
  id: string;
  trackingId: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  education: string;
  experienceYears: string;
  cvFileName: string;
  coverLetter: string;
  status: 'Submitted' | 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Approved' | 'Rejected';
  interviewDate?: string;
  interviewNotes?: string;
  dateSubmitted: string;
}

export interface InvestmentApplication {
  id: string;
  trackingId: string;
  opportunityId: string;
  opportunityTitle: string;
  investorName: string;
  email: string;
  phone: string;
  investorType: string;
  amount: string;
  message?: string;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  dateSubmitted: string;
}

export interface FarmerRegistration {
  id: string;
  trackingId: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  address: string;
  farmLocation: string;
  farmSize: string;
  farmType: string;
  cooperativeName?: string;
  documentsCount: number;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  dateSubmitted: string;
  notes?: string;
}

export interface EnquiryMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  type: 'General' | 'Complaint' | 'Partnership' | 'Media';
  dateSubmitted: string;
  status: 'New' | 'In Progress' | 'Resolved';
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  details: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'admin';
  text: string;
  timestamp: string;
  read?: boolean;
}

export interface FarmerApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  farmName: string;
  location: string;
  acreage: string;
  farmType: string;
  category: 'Equipment Financing' | 'Agri-Credit Loan' | 'Precision Grant' | 'Regenerative Subsidy';
  amountRequested: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Documentation Required';
  dateSubmitted: string;
  notes?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  image: string;
  description: string;
  category: 'Writing' | 'Biography' | 'Web' | 'Design' | 'Agriculture';
  items: string[];
}

export interface MediaGalleryItem {
  id: string;
  title: string;
  description: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  category: string;
  stage?: string;
  dateAdded: string;
}

export interface WebProject {
  id: string;
  title: string;
  client: string;
  category: 'Corporate' | 'E-Commerce' | 'Web Application' | 'Portfolio & Author' | 'Agro-Platform';
  description: string;
  image: string;
  url?: string;
  tags: string[];
  status: 'Live' | 'In Development' | 'Completed';
  featured?: boolean;
  dateAdded: string;
}

export interface BookPublication {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  category: 'Novels & Fiction' | 'Agro-Business Manuals' | 'Biographies & Memoirs' | 'Entrepreneurship' | 'Articles & Essays';
  description: string;
  coverImage: string;
  pdfUrl?: string; // Data URL or direct file download link
  fileName?: string;
  pages?: number;
  fileSize?: string;
  readTime?: string;
  featured: boolean;
  publishDate: string;
  downloadCount?: number;
  format: 'PDF Document' | 'Ebook (EPUB)' | 'Print' | 'Article';
  sampleExcerpt?: string;
}

export interface SiteVisualSlot {
  slotKey: string;
  title: string;
  targetPage: string;
  imageUrl: string;
  caption?: string;
  updatedAt: string;
}

export interface FertilizerProduct {
  id: string;
  name: string;
  category:
    | 'Compound NPK'
    | 'Palm & Organic'
    | 'Nitrogen & Potash'
    | 'Micronutrients & Foliar'
    | 'Insecticides & Chemicals';
  formula?: string;
  bagWeight: string;
  price: number;
  stockStatus: 'In Stock' | 'Bulk Available' | 'Pre-Order';
  image: string;
  description: string;
  applicationGuide?: string;
  showOnHomepage?: boolean;
  dateAdded: string;
}

// === Global CMS, Media Management, Image Collections & Publishing System ===

export interface MediaAsset {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  fileSize: string;
  fileSizeBytes: number;
  width?: number;
  height?: number;
  category: 'Hero & Banners' | 'Farm & Nursery' | 'Books & Publishing' | 'Web & Design' | 'Fertilizers' | 'Thematic Areas' | 'General';
  uploadDate: string;
  altText?: string;
  focalPoint?: { x: number; y: number }; // 0-100 percentage
  storageProvider: 'supabase' | 'local';
}

export type GalleryDisplayMode = 'random' | 'manual' | 'slideshow' | 'fixed';

export interface ImageCollectionConfig {
  id: string;
  sectionKey:
    | 'hero_gallery'
    | 'agro_farm_gallery'
    | 'featured_projects'
    | 'farmer_stories'
    | 'programme_banners'
    | 'background_collections'
    | 'thematic_gallery';
  name: string;
  description: string;
  mode: GalleryDisplayMode;
  imageIds: string[]; // ordered array of MediaAsset IDs (or direct asset URLs fallback)
  fixedImageId?: string;
  intervalMs: number;
  enabled: boolean;
  protectedNotice?: string;
}

export interface CmsPriceItem {
  id: string;
  key: string; // e.g. seedling_one_month, seedling_three_month, service_ebook_base
  label: string;
  category: 'Seedlings' | 'Fertilizers' | 'Creative & Digital Services' | 'Publishing Packages' | 'Discounts & Promos';
  amount: number | null; // null = Enquiry Only / Price Hidden
  originalAmount?: number | null; // for promo strikethrough
  promoBadge?: string;
  unitLabel: string; // e.g. '/ seedling', '/ 50kg bag', '/ project'
  description: string;
  visible: boolean;
  linkedTarget?: string; // links directly to seedlingPrices tier or service quote
}

export interface NavLinkConfig {
  id: string;
  label: string;
  pageId: PageId;
  visible: boolean;
  order: number;
  hasDropdown?: boolean;
  children?: { id: string; label: string; pageId: PageId; visible: boolean }[];
}

export interface AnnouncementBanner {
  id: string;
  title: string;
  message: string;
  ctaLabel?: string;
  ctaPage?: PageId;
  active: boolean;
  variant: 'emerald' | 'gold' | 'alert';
}

export interface HeroSlideContent {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  ctaLabel: string;
  ctaPage: PageId;
  imageUrl?: string; // optional override or linked from hero gallery
  visible: boolean;
}

export interface WhoWeServeCardContent {
  id: string;
  title: string;
  text: string;
  image: string;
  targetPage: PageId;
  visible: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrFarm: string;
  location: string;
  quote: string;
  metrics: string;
  image: string;
  visible: boolean;
}

export interface SiteContentConfig {
  brandName: string;
  brandTagline: string;
  currencySymbol: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  heroSlides: HeroSlideContent[];
  overviewEyebrow: string;
  overviewHeading: string;
  overviewParagraph: string;
  ceoName: string;
  ceoTitle: string;
  ceoQuote: string;
  ceoBio: string;
  featuredBannerEyebrow: string;
  featuredBannerTitle: string;
  featuredBannerDesc: string;
  featuredBannerImage: string;
  featuredBannerVisible: boolean;
  aboutMission: string;
  aboutVision: string;
  aboutOverview: string;
  contactAddress: string;
  contactPhone: string;
  contactWhatsapp: string;
  contactEmail: string;
  contactHours: string;
  footerDescription: string;
  footerCopyright: string;
  bottomCtaHeading: string;
  bottomCtaSubheading: string;
  whoWeServe: WhoWeServeCardContent[];
  testimonials: TestimonialItem[];
  navLinks: NavLinkConfig[];
  announcements: AnnouncementBanner[];
  publishedSections: {
    hero: boolean;
    overview: boolean;
    featuredBanner: boolean;
    whoWeServe: boolean;
    thematicAreas: boolean;
    productsAcrossSectors: boolean;
    testimonials: boolean;
    newsMedia: boolean;
    bottomCta: boolean;
  };
}

export interface CmsSnapshot {
  id: string;
  label: string;
  timestamp: string;
  siteContent: SiteContentConfig;
  cmsPrices: CmsPriceItem[];
  imageCollections: ImageCollectionConfig[];
  seedlingPrices: {
    oneMonth: number | null;
    threeMonth: number;
    eightMonth: number;
    oneYear: number;
  };
}

export interface CmsPublishState {
  status: 'published' | 'draft' | 'scheduled' | 'unpublished';
  lastSavedAt: string;
  lastPublishedAt: string;
  scheduledFor?: string;
  hasUnpublishedChanges: boolean;
}

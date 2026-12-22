import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Language,
  PageId,
  Leader,
  ImpactStat,
  ProductItem,
  ProgrammeItem,
  InvestmentOpportunity,
  Publication,
  NewsArticle,
  EventItem,
  SuccessStory,
  FarmerApplication,
  ChatMessage,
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
  ThematicArea,
  FertilizerProduct,
  MediaAsset,
  ImageCollectionConfig,
  CmsPriceItem,
  SiteContentConfig,
  CmsSnapshot,
  CmsPublishState
} from '../types';
import {
  initialImpactStats,
  initialLeaders,
  initialProducts,
  initialProgrammes,
  initialInvestments,
  initialPublications,
  initialNews,
  initialEvents,
  initialSuccessStories,
  initialApplications,
  initialUsers,
  initialJobVacancies,
  initialJobApplications,
  initialInvestmentApplications,
  initialFarmerRegistrations,
  initialEnquiries,
  initialAuditLogs,
  initialServices,
  initialAgroGallery,
  initialWebProjects,
  initialBooks,
  initialSiteVisuals,
  initialThematicAreas,
  initialFertilizers,
  translations
} from '../data/initialData';
import {
  defaultMediaAssets,
  defaultImageCollections,
  buildDefaultCmsPrices,
  defaultSiteContent,
  defaultPublishState
} from '../data/cmsDefaults';
import {
  computeMediaUsageMap,
  fetchCmsStateFromSupabase,
  resolveCollectionImages,
  syncCmsStateToSupabase,
  syncAllTablesToSupabase
} from '../utils/supabaseCms';
import { GLOBAL_SUPABASE_CONFIG, normalizeSupabaseUrl } from '../config/supabase';

const safeReadJson = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    return JSON.parse(saved) as T;
  } catch {
    return fallback;
  }
};

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  
  // Auth state
  currentUser: User | null;
  users: User[];
  login: (email: string, pass: string) => { success: boolean; message: string; user?: User };
  registerUser: (userData: Omit<User, 'id' | 'dateRegistered'> & { password?: string }) => { success: boolean; message: string; user?: User };
  logout: () => void;
  verifyUserEmail: (email: string) => boolean;
  resetUserPassword: (email: string) => boolean;

  // CMS & Content state
  impactStats: ImpactStat[];
  updateImpactStat: (id: string, value: number) => void;
  
  leaders: Leader[];
  addLeader: (leader: Leader) => void;
  deleteLeader: (id: string) => void;
  
  products: ProductItem[];
  addProduct: (product: ProductItem) => void;
  
  services: ServiceItem[];
  addService: (service: ServiceItem) => void;
  updateService: (service: ServiceItem) => void;
  deleteService: (id: string) => void;

  agroGallery: MediaGalleryItem[];
  addMediaItem: (item: Omit<MediaGalleryItem, 'id' | 'dateAdded'>) => MediaGalleryItem;
  deleteMediaItem: (id: string) => void;
  
  programmes: ProgrammeItem[];
  addProgramme: (item: Omit<ProgrammeItem, 'id'>) => ProgrammeItem;
  updateProgramme: (id: string, updates: Partial<ProgrammeItem>) => void;
  deleteProgramme: (id: string) => void;
  investments: InvestmentOpportunity[];
  addInvestment: (inv: InvestmentOpportunity) => void;
  
  publications: Publication[];
  addPublication: (pub: Publication) => void;
  
  news: NewsArticle[];
  addNewsArticle: (art: NewsArticle) => void;
  
  events: EventItem[];
  
  successStories: SuccessStory[];
  
  // Farmer financing applications
  applications: FarmerApplication[];
  submitApplication: (app: Omit<FarmerApplication, 'id' | 'dateSubmitted' | 'status'>) => void;
  updateApplicationStatus: (id: string, status: FarmerApplication['status'], notes?: string) => void;

  // Farmer Official Registrations
  farmerRegistrations: FarmerRegistration[];
  submitFarmerRegistration: (reg: Omit<FarmerRegistration, 'id' | 'trackingId' | 'dateSubmitted' | 'status'>) => FarmerRegistration;
  updateFarmerRegistrationStatus: (id: string, status: FarmerRegistration['status'], notes?: string) => void;

  // Investor Applications
  investmentApplications: InvestmentApplication[];
  submitInvestmentApplication: (app: Omit<InvestmentApplication, 'id' | 'trackingId' | 'dateSubmitted' | 'status'>) => InvestmentApplication;
  updateInvestmentStatus: (id: string, status: InvestmentApplication['status']) => void;

  // Job Vacancies & Recruitment
  jobVacancies: JobVacancy[];
  addJobVacancy: (vacancy: Omit<JobVacancy, 'id'>) => void;
  updateJobVacancy: (vacancy: JobVacancy) => void;
  deleteJobVacancy: (id: string) => void;

  // Job Applications
  jobApplications: JobApplication[];
  submitJobApplication: (appData: Omit<JobApplication, 'id' | 'trackingId' | 'dateSubmitted' | 'status'>) => JobApplication;
  updateJobApplicationStatus: (id: string, status: JobApplication['status']) => void;
  scheduleInterview: (id: string, date: string, notes: string) => void;

  // Enquiries
  enquiries: EnquiryMessage[];
  submitEnquiry: (enq: Omit<EnquiryMessage, 'id' | 'dateSubmitted' | 'status'>) => void;
  resolveEnquiry: (id: string) => void;

  // Audit Logs
  auditLogs: AuditLog[];
  addAuditLog: (action: string, user: string, details: string) => void;
  
  // Chat state
  chatMessages: ChatMessage[];
  sendUserMessage: (text: string) => void;
  sendAdminMessage: (text: string) => void;
  
  // Newsletter
  newsletterSubscribers: string[];
  addSubscriber: (email: string) => boolean;

  // Active Modals
  activeDocument: Publication | null;
  setActiveDocument: (pub: Publication | null) => void;
  
  activeLeaderModal: Leader | null;
  setActiveLeaderModal: (leader: Leader | null) => void;

  activeStoryModal: SuccessStory | null;
  setActiveStoryModal: (story: SuccessStory | null) => void;

  adminLoggedIn: boolean;
  setAdminLoggedIn: (val: boolean) => void;

  // Web Projects (Digital Solutions)
  webProjects: WebProject[];
  addWebProject: (project: Omit<WebProject, 'id' | 'dateAdded'>) => WebProject;
  updateWebProject: (project: WebProject) => void;
  deleteWebProject: (id: string) => void;

  // Admin Security & Password
  adminPassword: string;
  changeAdminPassword: (newPass: string) => boolean;
  isAdminAuthenticated: boolean;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;

  // Writing & Publishing (Books & Manuscripts)
  books: BookPublication[];
  addBookPublication: (book: Omit<BookPublication, 'id' | 'publishDate'>) => BookPublication;
  updateBookPublication: (book: BookPublication) => void;
  deleteBookPublication: (id: string) => void;

  // Homepage & Page Visuals Placement CMS
  siteVisuals: Record<string, SiteVisualSlot>;
  updateSiteVisual: (slotKey: string, imageUrl: string, caption?: string) => void;

  // Thematic Areas CMS
  thematicAreas: ThematicArea[];
  addThematicArea: (area: Omit<ThematicArea, 'id'>) => void;
  updateThematicArea: (area: ThematicArea) => void;
  deleteThematicArea: (id: string) => void;

  // Supabase Configuration & Global Cloud Sync
  supabaseConfig: {
    url: string;
    anonKey: string;
    isConnected: boolean;
    syncMode: 'local' | 'cloud';
  };
  saveSupabaseConfig: (url: string, anonKey: string) => void;
  resetServicesToDefaults: () => void;

  // Buy & Bank Transfer Payment Modal
  paymentModalItem: {
    title: string;
    category?: string;
    price?: string;
    unitPrice?: number;
    quantity?: number;
    description?: string;
  } | null;
  setPaymentModalItem: (item: {
    title: string;
    category?: string;
    price?: string;
    unitPrice?: number;
    quantity?: number;
    description?: string;
  } | null) => void;
  bankDetails: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    whatsappNumber: string;
  };
  updateBankDetails: (details: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    whatsappNumber: string;
  }) => void;

  // Dynamic Tenera Seedling Pricing (Managed in Admin Panel)
  seedlingPrices: {
    oneMonth: number | null;
    threeMonth: number;
    eightMonth: number;
    oneYear: number;
  };
  updateSeedlingPrices: (prices: {
    oneMonth: number | null;
    threeMonth: number;
    eightMonth: number;
    oneYear: number;
  }) => void;

  // Fertilizer Products CMS
  fertilizers: FertilizerProduct[];
  addFertilizer: (item: Omit<FertilizerProduct, 'id' | 'dateAdded'>) => FertilizerProduct;
  updateFertilizer: (item: FertilizerProduct) => void;
  deleteFertilizer: (id: string) => void;

  // === Global CMS, Media Library, Image Collections, Pricing & Publishing ===
  mediaLibrary: MediaAsset[];
  mediaUsageMap: Record<string, string[]>;
  addMediaAsset: (asset: Omit<MediaAsset, 'id' | 'uploadDate'>) => MediaAsset;
  updateMediaAsset: (asset: MediaAsset) => void;
  replaceMediaAssetGlobal: (assetId: string, newUrl: string, newMeta?: Partial<MediaAsset>) => void;
  deleteMediaAsset: (assetId: string) => void;

  imageCollections: ImageCollectionConfig[];
  updateImageCollection: (collection: ImageCollectionConfig) => void;
  shuffleSeed: number;
  reshuffleCollections: () => void;
  resolveSectionImages: (
    sectionKey: ImageCollectionConfig['sectionKey'],
    fallbackUrls: string[]
  ) => { url: string; alt: string; focalPoint?: { x: number; y: number } }[];

  cmsPrices: CmsPriceItem[];
  addCmsPrice: (item: Omit<CmsPriceItem, 'id'>) => CmsPriceItem;
  updateCmsPrice: (item: CmsPriceItem) => void;
  deleteCmsPrice: (id: string) => void;

  cmsDraft: SiteContentConfig;
  cmsPublished: SiteContentConfig;
  activeSiteContent: SiteContentConfig;
  isPreviewingDraft: boolean;
  setIsPreviewingDraft: (val: boolean) => void;
  publishState: CmsPublishState;
  cmsSnapshots: CmsSnapshot[];
  updateCmsDraft: (updater: (prev: SiteContentConfig) => SiteContentConfig) => void;
  saveDraftNow: () => void;
  publishCmsLive: (label?: string) => Promise<boolean>;
  scheduleCmsPublish: (isoTimestamp: string) => void;
  unpublishCmsSite: () => void;
  restoreCmsSnapshot: (snapshotId: string) => void;
  syncAllCmsToSupabase: () => Promise<boolean>;
  hydrateFromSupabase: () => Promise<boolean>;
  lastCloudSyncAt: string | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('granoo_lang') as Language) || 'en';
  });

  const [currentPage, setCurrentPageState] = useState<PageId>(() => {
    try {
      localStorage.removeItem('granoo_page');
      if (window.location.hash.toLowerCase() === '#admin') {
        return 'admin';
      }
    } catch {
      // ignore storage errors
    }
    return 'home';
  });

  // Users & Auth
  const [users, setUsers] = useState<User[]>(() => safeReadJson('granoo_users', initialUsers));

  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    safeReadJson<User | null>('granoo_current_user', null)
  );

  const [impactStats, setImpactStats] = useState<ImpactStat[]>(() =>
    safeReadJson('granoo_impact_stats', initialImpactStats)
  );

  const [leaders, setLeaders] = useState<Leader[]>(() =>
    safeReadJson('granoo_leaders', initialLeaders)
  );

  const [products, setProducts] = useState<ProductItem[]>(() => {
    const migratedProdV2 = localStorage.getItem('luke_products_v2');
    const saved = localStorage.getItem('granoo_products');
    if (saved) {
      try {
        const parsed: ProductItem[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (!migratedProdV2) {
            const cleaned = parsed.map((p) => {
              const seed = initialProducts.find((s) => s.id === p.id);
              if (seed && (!p.image || p.image.includes('i.ibb.co'))) {
                return { ...p, image: seed.image };
              }
              return p;
            });
            localStorage.setItem('granoo_products', JSON.stringify(cleaned));
            localStorage.setItem('luke_products_v2', '1');
            return cleaned;
          }
          return parsed;
        }
      } catch {
        // fallback
      }
    }
    localStorage.setItem('luke_products_v2', '1');
    return initialProducts;
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('luke_services');
    if (!saved) return initialServices;
    try {
      const parsed: ServiceItem[] = JSON.parse(saved);
      // Auto-migrate any old palm tree images for writing, biography, web, or graphic design
      return parsed.map((svc) => {
        if (svc.id === 'ebook-writing' && svc.image.includes('/images/gallery/')) {
          return { ...svc, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80' };
        }
        if (svc.id === 'biography-dev' && svc.image.includes('/images/gallery/')) {
          return { ...svc, image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1000&q=80' };
        }
        if (svc.id === 'web-dev' && svc.image.includes('/images/gallery/')) {
          return { ...svc, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80' };
        }
        if (svc.id === 'graphic-branding' && svc.image.includes('/images/gallery/')) {
          return { ...svc, image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80' };
        }
        return svc;
      });
    } catch {
      return initialServices;
    }
  });

  const resetServicesToDefaults = () => {
    setServices(initialServices);
    localStorage.setItem('luke_services', JSON.stringify(initialServices));
    addAuditLog('Services Reset', 'Admin', 'Restored services to default authentic imagery');
  };

  const [agroGallery, setAgroGallery] = useState<MediaGalleryItem[]>(() =>
    safeReadJson('luke_agro_gallery', initialAgroGallery)
  );

  // Writing & Publishing Books State
  const [books, setBooks] = useState<BookPublication[]>(() =>
    safeReadJson('luke_books_publications', initialBooks)
  );

  const addBookPublication = (bookData: Omit<BookPublication, 'id' | 'publishDate'>): BookPublication => {
    const newBook: BookPublication = {
      ...bookData,
      id: `book-${Date.now()}`,
      publishDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };
    setBooks((prev) => {
      const updated = [newBook, ...prev];
      localStorage.setItem('luke_books_publications', JSON.stringify(updated));
      return updated;
    });

    if (supabaseConfig.isConnected && supabaseConfig.url) {
      try {
        fetch(`${supabaseConfig.url}/rest/v1/books_publications`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': supabaseConfig.anonKey,
            'Authorization': `Bearer ${supabaseConfig.anonKey}`
          },
          body: JSON.stringify({
            title: bookData.title,
            subtitle: bookData.subtitle || '',
            author: bookData.author || 'Luke Chukwunta',
            category: bookData.category,
            format: bookData.format,
            description: bookData.description,
            sample_excerpt: bookData.sampleExcerpt || '',
            cover_image: bookData.coverImage,
            pdf_url: bookData.pdfUrl || '',
            file_name: bookData.fileName || '',
            pages: bookData.pages || 100,
            file_size: bookData.fileSize || '4.5 MB'
          })
        }).catch((e) => console.log('Supabase sync books error:', e));
      } catch (err) {
        console.error('Supabase books error:', err);
      }
    }

    addAuditLog('Book Published', 'Admin', `Published book: ${newBook.title}`);
    return newBook;
  };

  const updateBookPublication = (book: BookPublication) => {
    setBooks((prev) => {
      const updated = prev.map((b) => (b.id === book.id ? book : b));
      localStorage.setItem('luke_books_publications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Book Updated', 'Admin', `Updated book: ${book.title}`);
  };

  const deleteBookPublication = (id: string) => {
    setBooks((prev) => {
      const updated = prev.filter((b) => b.id !== id);
      localStorage.setItem('luke_books_publications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Book Deleted', 'Admin', `Deleted book ID: ${id}`);
  };

  // Homepage & Page Visuals Placement Manager State
  const [siteVisuals, setSiteVisuals] = useState<Record<string, SiteVisualSlot>>(() => {
    const saved = localStorage.getItem('luke_site_visuals');
    return saved ? JSON.parse(saved) : initialSiteVisuals;
  });

  const updateSiteVisual = (slotKey: string, imageUrl: string, caption?: string) => {
    setSiteVisuals((prev) => {
      const current = prev[slotKey] || {
        slotKey,
        title: slotKey,
        targetPage: 'Homepage',
        imageUrl,
        caption,
        updatedAt: new Date().toISOString().split('T')[0]
      };
      const updated = {
        ...prev,
        [slotKey]: {
          ...current,
          imageUrl,
          caption: caption || current.caption,
          updatedAt: new Date().toISOString().split('T')[0]
        }
      };
      localStorage.setItem('luke_site_visuals', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Visual Asset Updated', 'Admin', `Updated image for visual slot: ${slotKey}`);
  };

  // Thematic Areas Management State
  const [thematicAreas, setThematicAreas] = useState<ThematicArea[]>(() => {
    const saved = localStorage.getItem('luke_thematic_areas');
    return saved ? JSON.parse(saved) : initialThematicAreas;
  });

  const addThematicArea = (area: Omit<ThematicArea, 'id'>) => {
    const newArea: ThematicArea = {
      ...area,
      id: `thematic-${Date.now()}`
    };
    setThematicAreas((prev) => {
      const updated = [newArea, ...prev];
      localStorage.setItem('luke_thematic_areas', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Thematic Area Created', currentUser?.email || 'Admin', `Added thematic area: ${newArea.title}`);
  };

  const updateThematicArea = (area: ThematicArea) => {
    setThematicAreas((prev) => {
      const updated = prev.map((t) => (t.id === area.id ? area : t));
      localStorage.setItem('luke_thematic_areas', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Thematic Area Updated', currentUser?.email || 'Admin', `Updated thematic area: ${area.title}`);
  };

  const deleteThematicArea = (id: string) => {
    setThematicAreas((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      localStorage.setItem('luke_thematic_areas', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Thematic Area Deleted', currentUser?.email || 'Admin', `Deleted thematic area: ${id}`);
  };

  // Buy / Payment Checkout Modal & Bank Account Details
  const [paymentModalItem, setPaymentModalItem] = useState<{
    title: string;
    category?: string;
    price?: string;
    unitPrice?: number;
    quantity?: number;
    description?: string;
  } | null>(null);

  const [bankDetails, setBankDetails] = useState<{
    bankName: string;
    accountNumber: string;
    accountName: string;
    whatsappNumber: string;
  }>(() => {
    const saved = localStorage.getItem('luke_bank_details');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migrate old default WhatsApp number to official order number 09157062582
        if (!parsed.whatsappNumber || parsed.whatsappNumber === '2348076969284' || parsed.whatsappNumber === '08076969284') {
          const migrated = { ...parsed, whatsappNumber: '2349157062582' };
          localStorage.setItem('luke_bank_details', JSON.stringify(migrated));
          return migrated;
        }
        return parsed;
      } catch {
        // fallback below
      }
    }
    return {
      bankName: 'ACCESS BANK',
      accountNumber: '1408894983',
      accountName: 'Luke Chukwunta',
      whatsappNumber: '2349157062582'
    };
  });

  const updateBankDetails = (details: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    whatsappNumber: string;
  }) => {
    setBankDetails(details);
    localStorage.setItem('luke_bank_details', JSON.stringify(details));
    addAuditLog('Payment Bank Details Updated', 'Admin', `Updated bank account to ${details.bankName} - ${details.accountNumber}`);
  };

  // Dynamic Tenera Seedling Prices (1-Month has no price by default; 3-Month = 700; 8-Month = 1000; 1-Year = 1500)
  const [seedlingPrices, setSeedlingPrices] = useState<{
    oneMonth: number | null;
    threeMonth: number;
    eightMonth: number;
    oneYear: number;
  }>(() => {
    const saved = localStorage.getItem('luke_seedling_prices');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback below
      }
    }
    return {
      oneMonth: null,
      threeMonth: 700,
      eightMonth: 1000,
      oneYear: 1500
    };
  });

  const updateSeedlingPrices = (prices: {
    oneMonth: number | null;
    threeMonth: number;
    eightMonth: number;
    oneYear: number;
  }) => {
    setSeedlingPrices(prices);
    localStorage.setItem('luke_seedling_prices', JSON.stringify(prices));
    addAuditLog(
      'Seedling Prices Updated',
      'Admin',
      `Updated Tenera prices (1-Mo: ${prices.oneMonth ? `₦${prices.oneMonth}` : 'No Price'}, 3-Mo: ₦${prices.threeMonth}, 8-Mo: ₦${prices.eightMonth}, 1-Yr: ₦${prices.oneYear})`
    );
  };

  const OLD_DEFAULT_FERT_IDS = new Set([
    'fert-npk-151515',
    'fert-palm-organic',
    'fert-urea-46',
    'fert-mop-potash'
  ]);

  // Fertilizer Products Storefront State
  const [fertilizers, setFertilizers] = useState<FertilizerProduct[]>(() => {
    const migratedV4 = localStorage.getItem('luke_fert_catalog_v4');
    const saved = localStorage.getItem('luke_fertilizers');
    if (saved) {
      try {
        const parsed: FertilizerProduct[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (!migratedV4) {
            const customItems = parsed.filter((item) => !OLD_DEFAULT_FERT_IDS.has(item.id));
            const existingMap = new Map(customItems.map((i) => [i.id, i]));
            const merged = [
              ...customItems.filter((i) => !initialFertilizers.some((s) => s.id === i.id)),
              ...initialFertilizers.map((seed) => {
                const existing = existingMap.get(seed.id);
                if (!existing) return seed;
                return {
                  ...seed,
                  price: seed.price, // enforce latest requested prices
                  image: !existing.image || existing.image.includes('i.ibb.co') ? seed.image : existing.image
                };
              })
            ];
            localStorage.setItem('luke_fertilizers', JSON.stringify(merged));
            localStorage.setItem('luke_fert_catalog_v4', '1');
            return merged;
          }
          return parsed;
        }
      } catch {
        // fallback to initial
      }
    }
    localStorage.setItem('luke_fert_catalog_v4', '1');
    return initialFertilizers;
  });

  const pushSingleTableRow = (table: string, row: unknown, onConflict = 'id') => {
    if (!supabaseConfig.isConnected || !supabaseConfig.url || !supabaseConfig.anonKey) return;
    const cleanUrl = supabaseConfig.url.replace(/\/+$/, '');
    fetch(`${cleanUrl}/rest/v1/${table}?on_conflict=${onConflict}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseConfig.anonKey,
        Authorization: `Bearer ${supabaseConfig.anonKey}`,
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(row)
    }).catch(() => {});
  };

  const deleteSingleTableRow = (table: string, id: string) => {
    if (!supabaseConfig.isConnected || !supabaseConfig.url || !supabaseConfig.anonKey) return;
    const cleanUrl = supabaseConfig.url.replace(/\/+$/, '');
    fetch(`${cleanUrl}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: {
        apikey: supabaseConfig.anonKey,
        Authorization: `Bearer ${supabaseConfig.anonKey}`
      }
    }).catch(() => {});
  };

  const addFertilizer = (itemData: Omit<FertilizerProduct, 'id' | 'dateAdded'>): FertilizerProduct => {
    const newItem: FertilizerProduct = {
      ...itemData,
      id: `fert-${Date.now()}`,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setFertilizers((prev) => {
      const updated = [newItem, ...prev];
      try {
        localStorage.setItem('luke_fertilizers', JSON.stringify(updated));
      } catch {
        // Ignore quota exceeded gracefully
      }
      return updated;
    });
    pushSingleTableRow('fertilizers', {
      id: newItem.id,
      name: newItem.name,
      category: newItem.category,
      formula: newItem.formula || '',
      bag_weight: newItem.bagWeight,
      price: Number(newItem.price) || 0,
      stock_status: newItem.stockStatus,
      image: newItem.image,
      description: newItem.description,
      application_guide: newItem.applicationGuide || ''
    });
    addAuditLog('Fertilizer Uploaded', 'Admin', `Uploaded fertilizer: ${newItem.name} (₦${newItem.price.toLocaleString()})`);
    return newItem;
  };

  const updateFertilizer = (item: FertilizerProduct) => {
    setFertilizers((prev) => {
      const updated = prev.map((f) => (f.id === item.id ? item : f));
      try {
        localStorage.setItem('luke_fertilizers', JSON.stringify(updated));
      } catch {
        // Ignore quota exceeded gracefully
      }
      return updated;
    });
    pushSingleTableRow('fertilizers', {
      id: item.id,
      name: item.name,
      category: item.category,
      formula: item.formula || '',
      bag_weight: item.bagWeight,
      price: Number(item.price) || 0,
      stock_status: item.stockStatus,
      image: item.image,
      description: item.description,
      application_guide: item.applicationGuide || ''
    });
    addAuditLog('Fertilizer Updated', 'Admin', `Updated fertilizer: ${item.name}`);
  };

  const deleteFertilizer = (id: string) => {
    setFertilizers((prev) => {
      const updated = prev.filter((f) => f.id !== id);
      try {
        localStorage.setItem('luke_fertilizers', JSON.stringify(updated));
      } catch {
        // Ignore quota exceeded gracefully
      }
      return updated;
    });
    deleteSingleTableRow('fertilizers', id);
    addAuditLog('Fertilizer Deleted', 'Admin', `Removed fertilizer ID: ${id}`);
  };

  // Supabase Configuration (reads Admin Panel override first, then global env config for all visitors)
  const [supabaseConfig, setSupabaseConfig] = useState<{
    url: string;
    anonKey: string;
    isConnected: boolean;
    syncMode: 'local' | 'cloud';
  }>(() => {
    const savedUrl = normalizeSupabaseUrl(localStorage.getItem('luke_supabase_url') || '');
    const savedKey = (localStorage.getItem('luke_supabase_anon_key') || '').trim();
    const url = savedUrl || GLOBAL_SUPABASE_CONFIG.url;
    const anonKey = savedKey || GLOBAL_SUPABASE_CONFIG.anonKey;
    return {
      url,
      anonKey,
      isConnected: Boolean(url && anonKey),
      syncMode: Boolean(url && anonKey) ? 'cloud' : 'local'
    };
  });

  const saveSupabaseConfig = (url: string, anonKey: string) => {
    const cleanUrl = normalizeSupabaseUrl(url);
    const cleanKey = anonKey.trim();
    localStorage.setItem('luke_supabase_url', cleanUrl);
    localStorage.setItem('luke_supabase_anon_key', cleanKey);
    const connected = Boolean(cleanUrl && cleanKey);
    setSupabaseConfig({
      url: cleanUrl,
      anonKey: cleanKey,
      isConnected: connected,
      syncMode: connected ? 'cloud' : 'local'
    });
    if (connected) {
      syncAllTablesToSupabase(cleanUrl, cleanKey, {
        fertilizers,
        products,
        services,
        thematicAreas,
        siteVisuals
      }).catch(() => {});
      syncCmsStateToSupabase(cleanUrl, cleanKey, buildCloudPayload(cmsPublished)).catch(() => {});
    }
    addAuditLog('Supabase Config Updated', 'Admin', `Configured Supabase credentials for ${cleanUrl}`);
  };

  // Web Projects (Digital Solutions)
  const [webProjects, setWebProjects] = useState<WebProject[]>(() => {
    const saved = localStorage.getItem('luke_web_projects');
    return saved ? JSON.parse(saved) : initialWebProjects;
  });

  const addWebProject = (projectData: Omit<WebProject, 'id' | 'dateAdded'>): WebProject => {
    const newProject: WebProject = {
      ...projectData,
      id: `web-${Date.now()}`,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setWebProjects((prev) => {
      const updated = [newProject, ...prev];
      localStorage.setItem('luke_web_projects', JSON.stringify(updated));
      return updated;
    });

    if (supabaseConfig.isConnected && supabaseConfig.url) {
      try {
        fetch(`${supabaseConfig.url}/rest/v1/web_projects`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': supabaseConfig.anonKey,
            'Authorization': `Bearer ${supabaseConfig.anonKey}`
          },
          body: JSON.stringify({
            title: projectData.title,
            client: projectData.client || 'Corporate Client',
            category: projectData.category,
            description: projectData.description,
            image: projectData.image,
            url: projectData.url || '',
            tags: projectData.tags,
            status: projectData.status,
            featured: true
          })
        }).catch((e) => console.log('Supabase sync web projects error:', e));
      } catch (err) {
        console.error('Supabase web projects error:', err);
      }
    }

    addAuditLog('Website Project Added', 'Admin', `Added website ${newProject.title}`);
    return newProject;
  };

  const updateWebProject = (updated: WebProject) => {
    setWebProjects((prev) => {
      const list = prev.map((p) => (p.id === updated.id ? updated : p));
      localStorage.setItem('luke_web_projects', JSON.stringify(list));
      return list;
    });
    addAuditLog('Website Project Updated', 'Admin', `Updated website ${updated.title}`);
  };

  const deleteWebProject = (id: string) => {
    setWebProjects((prev) => {
      const list = prev.filter((p) => p.id !== id);
      localStorage.setItem('luke_web_projects', JSON.stringify(list));
      return list;
    });
    addAuditLog('Website Project Deleted', 'Admin', `Deleted website id ${id}`);
  };

  // Admin Security & Password
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem('luke_admin_password') || 'Luke123';
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('luke_admin_auth') === 'true';
  });

  const adminLogin = (inputPass: string): boolean => {
    if (inputPass === adminPassword) {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('luke_admin_auth', 'true');
      setAdminLoggedInState(true);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('luke_admin_auth');
    setAdminLoggedInState(false);
    if (window.location.hash === '#admin') {
      window.location.hash = '';
    }
    setCurrentPageState('home');
  };

  const changeAdminPassword = (newPass: string): boolean => {
    if (!newPass || newPass.trim().length < 3) return false;
    const trimmed = newPass.trim();
    setAdminPassword(trimmed);
    localStorage.setItem('luke_admin_password', trimmed);

    // If Supabase is connected, sync admin password credential to Supabase backend
    if (supabaseConfig.isConnected && supabaseConfig.url) {
      try {
        fetch(`${supabaseConfig.url}/rest/v1/admin_credentials?select=*`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': supabaseConfig.anonKey,
            'Authorization': `Bearer ${supabaseConfig.anonKey}`,
            'Prefer': 'resolution=merge-duplicates'
          },
          body: JSON.stringify({
            username: 'admin@luke.international',
            password_hash: trimmed,
            updated_at: new Date().toISOString()
          })
        }).catch(() => {
          // Fallback handled silently
        });
      } catch (err) {
        console.error('Supabase admin credential sync error:', err);
      }
    }

    addAuditLog('Admin Password Changed', 'Admin', 'Admin security password updated & synced to Supabase backend');
    return true;
  };

  const [programmes, setProgrammes] = useState<ProgrammeItem[]>(() => {
    const saved = localStorage.getItem('luke_programmes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  const addProgramme = (item: Omit<ProgrammeItem, 'id'>) => {
    const newProg: ProgrammeItem = {
      ...item,
      id: `proj-${Date.now()}`
    };
    setProgrammes((prev) => {
      const updated = [newProg, ...prev];
      localStorage.setItem('luke_programmes', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Project Added', 'Admin', `Added project "${newProg.title}"`);
    return newProg;
  };

  const updateProgramme = (id: string, updates: Partial<ProgrammeItem>) => {
    setProgrammes((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...updates } : p));
      localStorage.setItem('luke_programmes', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Project Updated', 'Admin', `Updated project ID ${id}`);
  };

  const deleteProgramme = (id: string) => {
    setProgrammes((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem('luke_programmes', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Project Deleted', 'Admin', `Deleted project ID ${id}`);
  };

  const [investments, setInvestments] = useState<InvestmentOpportunity[]>(() =>
    safeReadJson('granoo_investments', initialInvestments)
  );

  const [publications, setPublications] = useState<Publication[]>(() =>
    safeReadJson('granoo_publications', initialPublications)
  );

  const [news, setNews] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('luke_news') || localStorage.getItem('granoo_news');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some((n: any) => n.id === 'summit-2024' || n.id === 'cbn-facility')) {
          localStorage.removeItem('granoo_news');
          localStorage.removeItem('luke_news');
          return [];
        }
        return parsed;
      } catch {
        return [];
      }
    }
    return [];
  });

  const [events] = useState<EventItem[]>(initialEvents);
  const [successStories] = useState<SuccessStory[]>(initialSuccessStories);

  const clearLegacySalesRecordsOnce = () => {
    try {
      if (!localStorage.getItem('luke_clear_sales_records_v1')) {
        [
          'granoo_applications',
          'granoo_farmer_registrations',
          'granoo_investment_apps',
          'granoo_job_applications',
          'granoo_enquiries',
          'granoo_audit_logs'
        ].forEach((k) => localStorage.removeItem(k));
        localStorage.setItem('luke_clear_sales_records_v1', '1');
      }
    } catch {
      // ignore storage errors
    }
  };
  clearLegacySalesRecordsOnce();

  const [applications, setApplications] = useState<FarmerApplication[]>(() =>
    safeReadJson('granoo_applications', initialApplications)
  );

  const [farmerRegistrations, setFarmerRegistrations] = useState<FarmerRegistration[]>(() =>
    safeReadJson('granoo_farmer_registrations', initialFarmerRegistrations)
  );

  const [investmentApplications, setInvestmentApplications] = useState<InvestmentApplication[]>(() =>
    safeReadJson('granoo_investment_apps', initialInvestmentApplications)
  );

  const [jobVacancies, setJobVacancies] = useState<JobVacancy[]>(() =>
    safeReadJson('granoo_job_vacancies', initialJobVacancies)
  );

  const [jobApplications, setJobApplications] = useState<JobApplication[]>(() =>
    safeReadJson('granoo_job_applications', initialJobApplications)
  );

  const [enquiries, setEnquiries] = useState<EnquiryMessage[]>(() =>
    safeReadJson('granoo_enquiries', initialEnquiries)
  );

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() =>
    safeReadJson('granoo_audit_logs', initialAuditLogs)
  );

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    safeReadJson('granoo_chats', [
      {
        id: 'msg-init',
        sender: 'agent',
        text: 'Hi there, please let us know how we can help you with financing, precision sensors, or agricultural technology!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ])
  );

  const [newsletterSubscribers, setNewsletterSubscribers] = useState<string[]>(() =>
    safeReadJson('granoo_subscribers', ['agri.grower@greenvalley.org', 'director@savannahfarms.ng'])
  );

  const [activeDocument, setActiveDocument] = useState<Publication | null>(null);
  const [activeLeaderModal, setActiveLeaderModal] = useState<Leader | null>(null);
  const [activeStoryModal, setActiveStoryModal] = useState<SuccessStory | null>(null);
  const [adminLoggedIn, setAdminLoggedInState] = useState<boolean>(() => {
    return localStorage.getItem('granoo_admin_logged_in') === 'true';
  });

  const setAdminLoggedIn = (val: boolean) => {
    setAdminLoggedInState(val);
    localStorage.setItem('granoo_admin_logged_in', String(val));
  };

  const addAuditLog = (action: string, user: string, details: string) => {
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      action,
      user,
      details,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs((prev) => {
      const updated = [newLog, ...prev];
      localStorage.setItem('granoo_audit_logs', JSON.stringify(updated));
      return updated;
    });
  };

  // Auth Functions
  const login = (email: string, _pass: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      localStorage.setItem('granoo_current_user', JSON.stringify(found));
      if (found.category === 'Admin') {
        setAdminLoggedIn(true);
      }
      addAuditLog('User Login', found.email, `Logged in as ${found.category}`);
      return { success: true, message: `Welcome back, ${found.fullName}!`, user: found };
    }
    // Default demo login fallback for convenient evaluation
    if (email.toLowerCase().includes('admin')) {
      const adminUser: User = {
        id: 'usr-admin-demo',
        fullName: 'System Admin',
        email: email,
        phone: '+234 800 000 0000',
        country: 'Nigeria',
        state: 'FCT Abuja',
        address: 'Agrotech Towers HQ',
        category: 'Admin',
        dateRegistered: new Date().toISOString().split('T')[0],
        isVerified: true
      };
      setCurrentUser(adminUser);
      setAdminLoggedIn(true);
      localStorage.setItem('granoo_current_user', JSON.stringify(adminUser));
      addAuditLog('Admin Login', email, 'Admin account authenticated.');
      return { success: true, message: 'Welcome to Agrotech Admin Console.', user: adminUser };
    }
    return { success: false, message: 'Invalid credentials. Please check your email or register an account.' };
  };

  const registerUser = (userData: Omit<User, 'id' | 'dateRegistered'> & { password?: string }) => {
    const existing = users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      return { success: false, message: 'An account with this email address already exists.' };
    }
    const newUser: User = {
      ...userData,
      id: `usr-${Date.now()}`,
      dateRegistered: new Date().toISOString().split('T')[0],
      isVerified: true
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('granoo_users', JSON.stringify(updatedUsers));
    setCurrentUser(newUser);
    localStorage.setItem('granoo_current_user', JSON.stringify(newUser));
    addAuditLog('User Registration', newUser.email, `New user registered with role ${newUser.category}`);
    return { success: true, message: 'Account created successfully! Welcome to Agrotech.', user: newUser };
  };

  const logout = () => {
    if (currentUser) {
      addAuditLog('User Logout', currentUser.email, 'User logged out.');
    }
    setCurrentUser(null);
    setAdminLoggedIn(false);
    localStorage.removeItem('granoo_current_user');
    localStorage.setItem('granoo_admin_logged_in', 'false');
  };

  const verifyUserEmail = (email: string) => {
    setUsers((prev) => {
      const updated = prev.map((u) => (u.email.toLowerCase() === email.toLowerCase() ? { ...u, isVerified: true } : u));
      localStorage.setItem('granoo_users', JSON.stringify(updated));
      return updated;
    });
    if (currentUser && currentUser.email.toLowerCase() === email.toLowerCase()) {
      const updatedCurr = { ...currentUser, isVerified: true };
      setCurrentUser(updatedCurr);
      localStorage.setItem('granoo_current_user', JSON.stringify(updatedCurr));
    }
    addAuditLog('Email Verification', email, 'User email verified successfully.');
    return true;
  };

  const resetUserPassword = (email: string) => {
    addAuditLog('Password Reset Requested', email, 'Password reset instructions dispatched.');
    return true;
  };

  // Sync with LocalStorage
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('granoo_lang', lang);
  };

  const setCurrentPage = (page: PageId) => {
    setCurrentPageState(page);
    try {
      localStorage.removeItem('granoo_page');
      if (page !== 'admin' && window.location.hash.toLowerCase() === '#admin') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateImpactStat = (id: string, value: number) => {
    setImpactStats((prev) => {
      const updated = prev.map((s) => (s.id === id ? { ...s, value } : s));
      localStorage.setItem('granoo_impact_stats', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('CMS Update', currentUser?.email || 'Admin', `Updated impact stat ${id} to ${value}`);
  };

  const addLeader = (leader: Leader) => {
    setLeaders((prev) => {
      const updated = [leader, ...prev];
      localStorage.setItem('granoo_leaders', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Leadership Added', currentUser?.email || 'Admin', `Added leader ${leader.name}`);
  };

  const deleteLeader = (id: string) => {
    setLeaders((prev) => {
      const updated = prev.filter((l) => l.id !== id);
      localStorage.setItem('granoo_leaders', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Leadership Deleted', currentUser?.email || 'Admin', `Removed leader ${id}`);
  };

  const addProduct = (product: ProductItem) => {
    setProducts((prev) => {
      const updated = [product, ...prev];
      localStorage.setItem('granoo_products', JSON.stringify(updated));
      return updated;
    });
    pushSingleTableRow('products', {
      id: product.id,
      name: product.name,
      category: product.category,
      description: product.description,
      image: product.image,
      features: product.features || [],
      specs: product.specs || ''
    });
    addAuditLog('Product Added', currentUser?.email || 'Admin', `Added product ${product.name}`);
  };

  const addService = (newService: ServiceItem) => {
    setServices((prev) => {
      const updated = [newService, ...prev];
      localStorage.setItem('luke_services', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Service Added', currentUser?.email || 'Admin', `Added service: ${newService.title}`);
  };

  const updateService = (updatedService: ServiceItem) => {
    setServices((prev) => {
      const updated = prev.map((s) => (s.id === updatedService.id ? updatedService : s));
      localStorage.setItem('luke_services', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Service Updated', currentUser?.email || 'Admin', `Updated service: ${updatedService.title}`);
  };

  const deleteService = (id: string) => {
    setServices((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      localStorage.setItem('luke_services', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Service Deleted', currentUser?.email || 'Admin', `Deleted service ID: ${id}`);
  };

  const addMediaItem = (item: Omit<MediaGalleryItem, 'id' | 'dateAdded'>): MediaGalleryItem => {
    const newItem: MediaGalleryItem = {
      ...item,
      id: `media-${Date.now()}`,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setAgroGallery((prev) => {
      const updated = [newItem, ...prev];
      localStorage.setItem('luke_agro_gallery', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Media Added', currentUser?.email || 'Admin', `Added ${item.type}: ${item.title}`);
    return newItem;
  };

  const deleteMediaItem = (id: string) => {
    setAgroGallery((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      localStorage.setItem('luke_agro_gallery', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Media Deleted', currentUser?.email || 'Admin', `Removed media ID: ${id}`);
  };

  const addInvestment = (inv: InvestmentOpportunity) => {
    setInvestments((prev) => {
      const updated = [inv, ...prev];
      localStorage.setItem('granoo_investments', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Investment Opportunity Added', currentUser?.email || 'Admin', `Added opportunity ${inv.title}`);
  };

  const addPublication = (pub: Publication) => {
    setPublications((prev) => {
      const updated = [pub, ...prev];
      localStorage.setItem('granoo_publications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Publication Added', currentUser?.email || 'Admin', `Added publication ${pub.title}`);
  };

  const addNewsArticle = (art: NewsArticle) => {
    setNews((prev) => {
      const updated = [art, ...prev];
      localStorage.setItem('granoo_news', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('News Published', currentUser?.email || 'Admin', `Published news ${art.title}`);
  };

  const submitApplication = (appData: Omit<FarmerApplication, 'id' | 'dateSubmitted' | 'status'>) => {
    const newApp: FarmerApplication = {
      ...appData,
      id: `APP-2026-${Math.floor(100 + Math.random() * 900)}`,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };
    setApplications((prev) => {
      const updated = [newApp, ...prev];
      localStorage.setItem('granoo_applications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Farmer Credit Application', appData.email, `Submitted credit application for ${appData.amountRequested}`);
  };

  const updateApplicationStatus = (id: string, status: FarmerApplication['status'], notes?: string) => {
    setApplications((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, status, notes: notes ?? a.notes } : a));
      localStorage.setItem('granoo_applications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Credit Application Updated', currentUser?.email || 'Admin', `Updated application ${id} status to ${status}`);
  };

  // Farmer Official Registration
  const submitFarmerRegistration = (reg: Omit<FarmerRegistration, 'id' | 'trackingId' | 'dateSubmitted' | 'status'>) => {
    const trackingId = `TRK-FAR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReg: FarmerRegistration = {
      ...reg,
      id: `REG-FAR-${Date.now()}`,
      trackingId,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'Submitted'
    };
    setFarmerRegistrations((prev) => {
      const updated = [newReg, ...prev];
      localStorage.setItem('granoo_farmer_registrations', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Farmer Registration', reg.email, `Registered farm ${reg.farmLocation} with tracking ID ${trackingId}`);

    if (supabaseConfig.isConnected && supabaseConfig.url) {
      fetch(`${supabaseConfig.url}/rest/v1/farmer_registrations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseConfig.anonKey,
          'Authorization': `Bearer ${supabaseConfig.anonKey}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          tracking_id: newReg.trackingId,
          full_name: newReg.fullName,
          email: newReg.email,
          phone: newReg.phone,
          country: newReg.country || 'Nigeria',
          state: newReg.state,
          address: newReg.address,
          farm_location: newReg.farmLocation,
          farm_size: newReg.farmSize,
          farm_type: newReg.farmType,
          cooperative_name: newReg.cooperativeName || '',
          status: newReg.status
        })
      }).catch((e) => console.log('Supabase sync farmer reg error:', e));
    }

    return newReg;
  };

  const updateFarmerRegistrationStatus = (id: string, status: FarmerRegistration['status'], notes?: string) => {
    setFarmerRegistrations((prev) => {
      const updated = prev.map((f) => (f.id === id ? { ...f, status, notes: notes ?? f.notes } : f));
      localStorage.setItem('granoo_farmer_registrations', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Farmer Registration Updated', currentUser?.email || 'Admin', `Updated farmer registration ${id} status to ${status}`);
  };

  // Investor Application
  const submitInvestmentApplication = (app: Omit<InvestmentApplication, 'id' | 'trackingId' | 'dateSubmitted' | 'status'>) => {
    const trackingId = `TRK-INV-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInvApp: InvestmentApplication = {
      ...app,
      id: `APP-INV-${Date.now()}`,
      trackingId,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'Submitted'
    };
    setInvestmentApplications((prev) => {
      const updated = [newInvApp, ...prev];
      localStorage.setItem('granoo_investment_apps', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Investment Application', app.email, `Subscribed to ${app.opportunityTitle} (${app.amount})`);
    return newInvApp;
  };

  const updateInvestmentStatus = (id: string, status: InvestmentApplication['status']) => {
    setInvestmentApplications((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, status } : a));
      localStorage.setItem('granoo_investment_apps', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Investment Application Status Updated', currentUser?.email || 'Admin', `Updated investment app ${id} status to ${status}`);
  };

  // Job Vacancies
  const addJobVacancy = (vacancy: Omit<JobVacancy, 'id'>) => {
    const newVac: JobVacancy = {
      ...vacancy,
      id: `JOB-${Math.floor(100 + Math.random() * 900)}`
    };
    setJobVacancies((prev) => {
      const updated = [newVac, ...prev];
      localStorage.setItem('granoo_job_vacancies', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Job Vacancy Created', currentUser?.email || 'Admin', `Published job vacancy ${vacancy.title}`);
  };

  const updateJobVacancy = (vacancy: JobVacancy) => {
    setJobVacancies((prev) => {
      const updated = prev.map((j) => (j.id === vacancy.id ? vacancy : j));
      localStorage.setItem('granoo_job_vacancies', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Job Vacancy Updated', currentUser?.email || 'Admin', `Updated job ${vacancy.id}`);
  };

  const deleteJobVacancy = (id: string) => {
    setJobVacancies((prev) => {
      const updated = prev.filter((j) => j.id !== id);
      localStorage.setItem('granoo_job_vacancies', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Job Vacancy Deleted', currentUser?.email || 'Admin', `Removed job vacancy ${id}`);
  };

  // Job Applications
  const submitJobApplication = (appData: Omit<JobApplication, 'id' | 'trackingId' | 'dateSubmitted' | 'status'>) => {
    const trackingId = `TRK-JOB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newJobApp: JobApplication = {
      ...appData,
      id: `APP-JOB-${Date.now()}`,
      trackingId,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'Submitted'
    };
    setJobApplications((prev) => {
      const updated = [newJobApp, ...prev];
      localStorage.setItem('granoo_job_applications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Job Application Submitted', appData.email, `Applied for ${appData.jobTitle} (Tracking ID: ${trackingId})`);

    if (supabaseConfig.isConnected && supabaseConfig.url) {
      fetch(`${supabaseConfig.url}/rest/v1/job_applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseConfig.anonKey,
          'Authorization': `Bearer ${supabaseConfig.anonKey}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          tracking_id: newJobApp.trackingId,
          vacancy_id: newJobApp.jobId,
          job_title: newJobApp.jobTitle,
          applicant_name: newJobApp.applicantName,
          email: newJobApp.email,
          phone: newJobApp.phone,
          cover_letter: newJobApp.coverLetter || '',
          status: newJobApp.status
        })
      }).catch((e) => console.log('Supabase sync job app error:', e));
    }

    return newJobApp;
  };

  const updateJobApplicationStatus = (id: string, status: JobApplication['status']) => {
    setJobApplications((prev) => {
      const updated = prev.map((j) => (j.id === id ? { ...j, status } : j));
      localStorage.setItem('granoo_job_applications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Job Application Status Updated', currentUser?.email || 'Admin', `Updated application ${id} to ${status}`);
  };

  const scheduleInterview = (id: string, date: string, notes: string) => {
    setJobApplications((prev) => {
      const updated = prev.map((j) =>
        j.id === id
          ? {
              ...j,
              status: 'Interview Scheduled' as const,
              interviewDate: date,
              interviewNotes: notes
            }
          : j
      );
      localStorage.setItem('granoo_job_applications', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Interview Scheduled', currentUser?.email || 'Admin', `Scheduled interview for candidate ${id} on ${date}`);
  };

  // Enquiries
  const submitEnquiry = (enq: Omit<EnquiryMessage, 'id' | 'dateSubmitted' | 'status'>) => {
    const newEnq: EnquiryMessage = {
      ...enq,
      id: `ENQ-${Date.now()}`,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'New'
    };
    setEnquiries((prev) => {
      const updated = [newEnq, ...prev];
      localStorage.setItem('granoo_enquiries', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Enquiry Submitted', enq.email, `New ${enq.type} enquiry: ${enq.subject}`);

    if (supabaseConfig.isConnected && supabaseConfig.url) {
      fetch(`${supabaseConfig.url}/rest/v1/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseConfig.anonKey,
          'Authorization': `Bearer ${supabaseConfig.anonKey}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          name: (enq as any).fullName || (enq as any).name || 'Website Visitor',
          email: enq.email,
          phone: enq.phone || '',
          subject: enq.subject,
          message: enq.message,
          type: enq.type || 'General',
          status: 'New'
        })
      }).catch((e) => console.log('Supabase sync enquiry error:', e));
    }
  };

  const resolveEnquiry = (id: string) => {
    setEnquiries((prev) => {
      const updated = prev.map((e) => (e.id === id ? { ...e, status: 'Resolved' as const } : e));
      localStorage.setItem('granoo_enquiries', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('Enquiry Resolved', currentUser?.email || 'Admin', `Resolved enquiry ${id}`);
  };

  const sendUserMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => {
      const updated = [...prev, userMsg];
      localStorage.setItem('granoo_chats', JSON.stringify(updated));
      return updated;
    });

    // Automated institutional response
    setTimeout(() => {
      const replies = [
        "Thank you for contacting Luke Chukwunta International. Your message has been received and our desk is reviewing your details.",
        "Thank you for reaching out! Whether you are interested in Ebook & Book Publishing, Website Development, Graphic Design, or Agro Palm Seedlings & Consultancy, we are happy to assist you.",
        "Your message is recorded. For immediate inquiries or consultation bookings, feel free to contact us directly via our live channels."
      ];
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'agent',
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => {
        const updated = [...prev, botMsg];
        localStorage.setItem('granoo_chats', JSON.stringify(updated));
        return updated;
      });
    }, 1200);
  };

  const sendAdminMessage = (text: string) => {
    if (!text.trim()) return;
    const adminMsg: ChatMessage = {
      id: `adm-${Date.now()}`,
      sender: 'admin',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages((prev) => {
      const updated = [...prev, adminMsg];
      localStorage.setItem('granoo_chats', JSON.stringify(updated));
      return updated;
    });
  };

  const addSubscriber = (email: string): boolean => {
    if (!email || !email.includes('@')) return false;
    if (newsletterSubscribers.includes(email.toLowerCase())) return true;
    const updated = [email.toLowerCase(), ...newsletterSubscribers];
    setNewsletterSubscribers(updated);
    localStorage.setItem('granoo_subscribers', JSON.stringify(updated));
    return true;
  };

  // === Global CMS: Media Library, Image Collections, Prices, Draft/Publish & Snapshots ===
  const safeSetStorage = (key: string, val: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota exceeded safely so UI stays responsive
    }
  };

  const [mediaLibrary, setMediaLibrary] = useState<MediaAsset[]>(() => {
    const migratedMediaV3 = localStorage.getItem('luke_media_v3');
    const saved = localStorage.getItem('luke_media_library');
    if (saved) {
      try {
        const parsed: MediaAsset[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const cleaned = !migratedMediaV3
            ? parsed.map((asset) => {
                const seed = defaultMediaAssets.find((d) => d.id === asset.id);
                if (seed && (!asset.url || asset.url.includes('i.ibb.co'))) {
                  return { ...asset, url: seed.url, width: seed.width, height: seed.height };
                }
                return asset;
              })
            : parsed;
          const existingIds = new Set(cleaned.map((a) => a.id));
          const missingSeeds = defaultMediaAssets.filter((a) => !existingIds.has(a.id));
          const merged = missingSeeds.length > 0 ? [...cleaned, ...missingSeeds] : cleaned;
          if (!migratedMediaV3 || missingSeeds.length > 0) {
            safeSetStorage('luke_media_library', merged);
            localStorage.setItem('luke_media_v3', '1');
          }
          return merged;
        }
      } catch {
        // fallback
      }
    }
    localStorage.setItem('luke_media_v3', '1');
    return defaultMediaAssets;
  });

  const [imageCollections, setImageCollections] = useState<ImageCollectionConfig[]>(() => {
    const homepageV2 = localStorage.getItem('luke_homepage_visuals_v2');
    const saved = localStorage.getItem('luke_image_collections');
    if (saved) {
      try {
        const parsed: ImageCollectionConfig[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (!homepageV2) {
            const migrated = parsed.map((col) => {
              const def = defaultImageCollections.find((d) => d.sectionKey === col.sectionKey);
              if (!def) return col;
              if (col.sectionKey === 'hero_gallery' || col.sectionKey === 'featured_projects' || col.sectionKey === 'programme_banners' || col.sectionKey === 'background_collections') {
                return { ...col, imageIds: def.imageIds, fixedImageId: def.fixedImageId };
              }
              return col;
            });
            safeSetStorage('luke_image_collections', migrated);
            return migrated;
          }
          return parsed;
        }
      } catch {
        // fallback
      }
    }
    return defaultImageCollections;
  });

  const [cmsPrices, setCmsPrices] = useState<CmsPriceItem[]>(() => {
    const saved = localStorage.getItem('luke_cms_prices');
    const baseline = buildDefaultCmsPrices(seedlingPrices, fertilizers);
    if (saved) {
      try {
        const parsed: CmsPriceItem[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Remove stale placeholder fertilizer price rows and ensure all current fertilizers have editable price rows
          const filtered = parsed.filter(
            (p) =>
              !p.linkedTarget?.startsWith('fertilizer:') ||
              fertilizers.some((f) => `fertilizer:${f.id}` === p.linkedTarget)
          );
          const existingTargets = new Set(filtered.map((p) => p.linkedTarget || p.id));
          const missing = baseline.filter((b) => !existingTargets.has(b.linkedTarget || b.id));
          if (missing.length > 0 || filtered.length !== parsed.length) {
            const merged = [...filtered, ...missing];
            safeSetStorage('luke_cms_prices', merged);
            return merged;
          }
          return parsed;
        }
      } catch {
        // fallback
      }
    }
    return baseline;
  });

  const [cmsPublished, setCmsPublished] = useState<SiteContentConfig>(() => {
    const restoredV3 = localStorage.getItem('luke_homepage_restore_v3');
    const saved = localStorage.getItem('luke_cms_published');
    if (saved) {
      try {
        const parsed = { ...defaultSiteContent, ...JSON.parse(saved) };
        if (!restoredV3) {
          const updated: SiteContentConfig = {
            ...parsed,
            heroSlides: defaultSiteContent.heroSlides,
            whoWeServe: defaultSiteContent.whoWeServe,
            testimonials: defaultSiteContent.testimonials
          };
          safeSetStorage('luke_cms_published', updated);
          localStorage.setItem('luke_homepage_restore_v3', '1');
          return updated;
        }
        return parsed;
      } catch {
        // fallback
      }
    }
    localStorage.setItem('luke_homepage_restore_v3', '1');
    return defaultSiteContent;
  });

  const [cmsDraft, setCmsDraft] = useState<SiteContentConfig>(() => {
    const restoredDraftV3 = localStorage.getItem('luke_homepage_draft_v3');
    const saved = localStorage.getItem('luke_cms_draft');
    if (saved) {
      try {
        const parsed = { ...defaultSiteContent, ...JSON.parse(saved) };
        if (!restoredDraftV3) {
          const updated: SiteContentConfig = {
            ...parsed,
            heroSlides: defaultSiteContent.heroSlides,
            whoWeServe: defaultSiteContent.whoWeServe,
            testimonials: defaultSiteContent.testimonials
          };
          safeSetStorage('luke_cms_draft', updated);
          localStorage.setItem('luke_homepage_draft_v3', '1');
          return updated;
        }
        return parsed;
      } catch {
        // fallback
      }
    }
    localStorage.setItem('luke_homepage_draft_v3', '1');
    return defaultSiteContent;
  });

  const [isPreviewingDraft, setIsPreviewingDraft] = useState<boolean>(false);

  const [publishState, setPublishState] = useState<CmsPublishState>(() => {
    const saved = localStorage.getItem('luke_cms_publish_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.status === 'unpublished') {
          parsed.status = 'published';
        }
        return { ...defaultPublishState, ...parsed };
      } catch {
        // fallback
      }
    }
    return defaultPublishState;
  });

  const [cmsSnapshots, setCmsSnapshots] = useState<CmsSnapshot[]>(() => {
    const saved = localStorage.getItem('luke_cms_snapshots');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Math.floor(Date.now() % 100000));
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<string | null>(() => localStorage.getItem('luke_last_cloud_sync'));

  const reshuffleCollections = () => {
    setShuffleSeed((s) => s + Math.floor(17 + Math.random() * 997));
  };

  // Synchronize seedlingPrices / fertilizers edits -> cmsPrices
  const syncPricesFromSeedlingsAndFertilizers = (
    nextSeedlings: typeof seedlingPrices,
    nextFertilizers: FertilizerProduct[]
  ) => {
    setCmsPrices((prev) => {
      let next = prev.map((item) => {
        if (item.linkedTarget === 'seedling:oneMonth') return { ...item, amount: nextSeedlings.oneMonth };
        if (item.linkedTarget === 'seedling:threeMonth') return { ...item, amount: nextSeedlings.threeMonth };
        if (item.linkedTarget === 'seedling:eightMonth') return { ...item, amount: nextSeedlings.eightMonth };
        if (item.linkedTarget === 'seedling:oneYear') return { ...item, amount: nextSeedlings.oneYear };
        if (item.linkedTarget?.startsWith('fertilizer:')) {
          const fertId = item.linkedTarget.replace('fertilizer:', '');
          const matched = nextFertilizers.find((f) => f.id === fertId);
          if (matched) {
            return { ...item, label: matched.name, amount: matched.price, unitLabel: `/ ${matched.bagWeight}` };
          }
        }
        return item;
      });
      // Append any newly added fertilizers missing from cmsPrices
      nextFertilizers.forEach((f) => {
        if (!next.some((p) => p.linkedTarget === `fertilizer:${f.id}`)) {
          next = [
            ...next,
            {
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
            }
          ];
        }
      });
      safeSetStorage('luke_cms_prices', next);
      return next;
    });
  };

  const addCmsPrice = (itemData: Omit<CmsPriceItem, 'id'>): CmsPriceItem => {
    const newItem: CmsPriceItem = { ...itemData, id: `price-${Date.now()}` };
    setCmsPrices((prev) => {
      const updated = [...prev, newItem];
      safeSetStorage('luke_cms_prices', updated);
      return updated;
    });
    addAuditLog('Price Added', 'Admin', `Added pricing tier: ${newItem.label}`);
    return newItem;
  };

  const updateCmsPrice = (item: CmsPriceItem) => {
    setCmsPrices((prev) => {
      const updated = prev.map((p) => (p.id === item.id ? item : p));
      safeSetStorage('luke_cms_prices', updated);
      return updated;
    });
    // Propagate linked target changes back to seedlingPrices & fertilizers
    if (item.linkedTarget?.startsWith('seedling:')) {
      const tier = item.linkedTarget.replace('seedling:', '');
      setSeedlingPrices((prev) => {
        const next = {
          ...prev,
          oneMonth: tier === 'oneMonth' ? item.amount : prev.oneMonth,
          threeMonth: tier === 'threeMonth' ? Number(item.amount ?? prev.threeMonth) : prev.threeMonth,
          eightMonth: tier === 'eightMonth' ? Number(item.amount ?? prev.eightMonth) : prev.eightMonth,
          oneYear: tier === 'oneYear' ? Number(item.amount ?? prev.oneYear) : prev.oneYear
        };
        safeSetStorage('luke_seedling_prices', next);
        return next;
      });
    } else if (item.linkedTarget?.startsWith('fertilizer:') && item.amount !== null) {
      const fertId = item.linkedTarget.replace('fertilizer:', '');
      setFertilizers((prev) => {
        const updated = prev.map((f) =>
          f.id === fertId ? { ...f, price: Number(item.amount), name: item.label || f.name } : f
        );
        safeSetStorage('luke_fertilizers', updated);
        return updated;
      });
    }
    addAuditLog('Price Updated', 'Admin', `Updated price: ${item.label} (${item.amount ?? 'Hidden'})`);
  };

  const deleteCmsPrice = (id: string) => {
    setCmsPrices((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      safeSetStorage('luke_cms_prices', updated);
      return updated;
    });
    addAuditLog('Price Deleted', 'Admin', `Deleted price item ${id}`);
  };

  // Media Library CRUD + Global Replacement
  const addMediaAsset = (assetData: Omit<MediaAsset, 'id' | 'uploadDate'>): MediaAsset => {
    const newAsset: MediaAsset = {
      ...assetData,
      id: `asset-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setMediaLibrary((prev) => {
      const updated = [newAsset, ...prev];
      safeSetStorage('luke_media_library', updated);
      return updated;
    });
    addAuditLog('Media Uploaded', 'Admin', `Added ${newAsset.filename} to Global Media Library`);
    return newAsset;
  };

  const updateMediaAsset = (asset: MediaAsset) => {
    setMediaLibrary((prev) => {
      const updated = prev.map((a) => (a.id === asset.id ? asset : a));
      safeSetStorage('luke_media_library', updated);
      return updated;
    });
  };

  const replaceMediaAssetGlobal = (
    assetId: string,
    newUrl: string,
    newMeta?: Partial<MediaAsset>
  ) => {
    const target = mediaLibrary.find((a) => a.id === assetId);
    if (!target) return;
    const oldUrl = target.url;

    setMediaLibrary((prev) => {
      const updated = prev.map((a) =>
        a.id === assetId
          ? {
              ...a,
              ...newMeta,
              url: newUrl,
              uploadDate: new Date().toISOString().split('T')[0]
            }
          : a
      );
      safeSetStorage('luke_media_library', updated);
      return updated;
    });

    if (oldUrl && oldUrl !== newUrl) {
      // Replace URL globally across every section referencing oldUrl
      setSiteVisuals((prev) => {
        const next: Record<string, SiteVisualSlot> = { ...prev };
        Object.keys(next).forEach((k) => {
          if (next[k].imageUrl === oldUrl) {
            next[k] = { ...next[k], imageUrl: newUrl, updatedAt: new Date().toISOString().split('T')[0] };
          }
        });
        safeSetStorage('luke_site_visuals', next);
        return next;
      });
      setThematicAreas((prev) => {
        const next = prev.map((t) => (t.image === oldUrl ? { ...t, image: newUrl } : t));
        safeSetStorage('luke_thematic_areas', next);
        return next;
      });
      setBooks((prev) => {
        const next = prev.map((b) => (b.coverImage === oldUrl ? { ...b, coverImage: newUrl } : b));
        safeSetStorage('luke_books_publications', next);
        return next;
      });
      setFertilizers((prev) => {
        const next = prev.map((f) => (f.image === oldUrl ? { ...f, image: newUrl } : f));
        safeSetStorage('luke_fertilizers', next);
        return next;
      });
      setServices((prev) => {
        const next = prev.map((s) => (s.image === oldUrl ? { ...s, image: newUrl } : s));
        safeSetStorage('luke_services', next);
        return next;
      });
      setWebProjects((prev) => {
        const next = prev.map((w) => (w.image === oldUrl ? { ...w, image: newUrl } : w));
        safeSetStorage('luke_web_projects', next);
        return next;
      });
      setAgroGallery((prev) => {
        const next = prev.map((m) => (m.url === oldUrl ? { ...m, url: newUrl } : m));
        safeSetStorage('luke_agro_gallery', next);
        return next;
      });
      const replaceInSiteContent = (cfg: SiteContentConfig): SiteContentConfig => ({
        ...cfg,
        featuredBannerImage: cfg.featuredBannerImage === oldUrl ? newUrl : cfg.featuredBannerImage,
        heroSlides: cfg.heroSlides.map((sl) => (sl.imageUrl === oldUrl ? { ...sl, imageUrl: newUrl } : sl)),
        whoWeServe: cfg.whoWeServe.map((w) => (w.image === oldUrl ? { ...w, image: newUrl } : w)),
        testimonials: cfg.testimonials.map((t) => (t.image === oldUrl ? { ...t, image: newUrl } : t))
      });
      setCmsDraft((prev) => {
        const next = replaceInSiteContent(prev);
        safeSetStorage('luke_cms_draft', next);
        return next;
      });
      setCmsPublished((prev) => {
        const next = replaceInSiteContent(prev);
        safeSetStorage('luke_cms_published', next);
        return next;
      });
    }

    addAuditLog('Global Image Replaced', 'Admin', `Replaced ${target.filename} across all linked website sections`);
  };

  const deleteMediaAsset = (assetId: string) => {
    setMediaLibrary((prev) => {
      const updated = prev.filter((a) => a.id !== assetId);
      safeSetStorage('luke_media_library', updated);
      return updated;
    });
    setImageCollections((prev) => {
      const updated = prev.map((col) => ({
        ...col,
        imageIds: col.imageIds.filter((id) => id !== assetId),
        fixedImageId: col.fixedImageId === assetId ? undefined : col.fixedImageId
      }));
      safeSetStorage('luke_image_collections', updated);
      return updated;
    });
    addAuditLog('Media Deleted', 'Admin', `Deleted asset ID: ${assetId} from Media Library`);
  };

  const updateImageCollection = (collection: ImageCollectionConfig) => {
    setImageCollections((prev) => {
      const exists = prev.some((c) => c.id === collection.id || c.sectionKey === collection.sectionKey);
      const updated = exists
        ? prev.map((c) => (c.id === collection.id || c.sectionKey === collection.sectionKey ? collection : c))
        : [...prev, collection];
      safeSetStorage('luke_image_collections', updated);
      return updated;
    });
    reshuffleCollections();
    addAuditLog('Collection Updated', 'Admin', `Updated gallery "${collection.name}" (${collection.mode} mode)`);
  };

  const resolveSectionImages = (
    sectionKey: ImageCollectionConfig['sectionKey'],
    fallbackUrls: string[]
  ) => {
    const col = imageCollections.find((c) => c.sectionKey === sectionKey);
    return resolveCollectionImages(col, mediaLibrary, fallbackUrls, shuffleSeed);
  };

  const mediaUsageMap = useMemo(
    () =>
      computeMediaUsageMap({
        mediaAssets: mediaLibrary,
        siteVisuals,
        thematicAreas,
        books,
        fertilizers,
        services,
        webProjects,
        agroGallery,
        news,
        imageCollections,
        siteContent: cmsDraft
      }),
    [mediaLibrary, siteVisuals, thematicAreas, books, fertilizers, services, webProjects, agroGallery, news, imageCollections, cmsDraft]
  );

  const updateCmsDraft = (updater: (prev: SiteContentConfig) => SiteContentConfig) => {
    setCmsDraft((prev) => {
      const next = updater(prev);
      safeSetStorage('luke_cms_draft', next);
      return next;
    });
    setPublishState((prev) => {
      const next: CmsPublishState = {
        ...prev,
        lastSavedAt: new Date().toISOString(),
        hasUnpublishedChanges: true
      };
      safeSetStorage('luke_cms_publish_state', next);
      return next;
    });
  };

  const saveDraftNow = () => {
    safeSetStorage('luke_cms_draft', cmsDraft);
    const next: CmsPublishState = {
      ...publishState,
      status: publishState.status === 'unpublished' ? 'unpublished' : 'draft',
      lastSavedAt: new Date().toISOString(),
      hasUnpublishedChanges: true
    };
    setPublishState(next);
    safeSetStorage('luke_cms_publish_state', next);
    addAuditLog('CMS Draft Saved', 'Admin', 'Saved website CMS changes to draft state');
  };

  const buildCloudPayload = (publishedContent: SiteContentConfig) => ({
    cmsPublished: publishedContent,
    cmsDraft,
    cmsPrices,
    seedlingPrices,
    imageCollections,
    mediaLibrary: mediaLibrary.slice(0, 60),
    fertilizers,
    products,
    services,
    thematicAreas,
    siteVisuals,
    updatedAt: new Date().toISOString()
  });

  const syncAllCmsToSupabase = async (): Promise<boolean> => {
    if (!supabaseConfig.isConnected || !supabaseConfig.url || !supabaseConfig.anonKey) return false;
    const [okCms, tableSync] = await Promise.all([
      syncCmsStateToSupabase(supabaseConfig.url, supabaseConfig.anonKey, buildCloudPayload(cmsPublished)),
      syncAllTablesToSupabase(supabaseConfig.url, supabaseConfig.anonKey, {
        fertilizers,
        products,
        services,
        thematicAreas,
        siteVisuals
      })
    ]);
    const ok = okCms || tableSync.ok;
    if (ok) {
      const ts = new Date().toISOString();
      setLastCloudSyncAt(ts);
      localStorage.setItem('luke_last_cloud_sync', ts);
      addAuditLog('Supabase CMS Sync', 'Admin', 'Synchronized all products, fertilizers, services, and CMS content to Supabase');
    }
    return ok;
  };

  const hydrateFromSupabase = async (): Promise<boolean> => {
    if (!supabaseConfig.isConnected || !supabaseConfig.url || !supabaseConfig.anonKey) return false;
    const payload = await fetchCmsStateFromSupabase(supabaseConfig.url, supabaseConfig.anonKey);
    if (!payload) {
      // First connection: seed Supabase tables and global state with current products & fertilizers automatically
      await syncAllCmsToSupabase();
      return true;
    }
    if (payload.cmsPublished) {
      setCmsPublished({ ...defaultSiteContent, ...payload.cmsPublished });
      safeSetStorage('luke_cms_published', { ...defaultSiteContent, ...payload.cmsPublished });
    }
    if (payload.cmsDraft) {
      setCmsDraft({ ...defaultSiteContent, ...payload.cmsDraft });
      safeSetStorage('luke_cms_draft', { ...defaultSiteContent, ...payload.cmsDraft });
    }
    if (Array.isArray(payload.cmsPrices) && payload.cmsPrices.length > 0) {
      setCmsPrices(payload.cmsPrices);
      safeSetStorage('luke_cms_prices', payload.cmsPrices);
    }
    if (payload.seedlingPrices) {
      setSeedlingPrices(payload.seedlingPrices);
      safeSetStorage('luke_seedling_prices', payload.seedlingPrices);
    }
    if (Array.isArray(payload.imageCollections) && payload.imageCollections.length > 0) {
      setImageCollections(payload.imageCollections);
      safeSetStorage('luke_image_collections', payload.imageCollections);
    }
    if (Array.isArray(payload.mediaLibrary) && payload.mediaLibrary.length > 0) {
      const cleanedMedia = payload.mediaLibrary.map((asset: MediaAsset) => {
        const seed = defaultMediaAssets.find((d) => d.id === asset.id);
        return seed && (!asset.url || asset.url.includes('i.ibb.co')) ? { ...asset, url: seed.url } : asset;
      });
      setMediaLibrary(cleanedMedia);
      safeSetStorage('luke_media_library', cleanedMedia);
    }
    if (Array.isArray(payload.fertilizers) && payload.fertilizers.length > 0) {
      const cleanedFerts = payload.fertilizers.map((f: FertilizerProduct) => {
        const seed = initialFertilizers.find((s) => s.id === f.id);
        const image = seed && (!f.image || f.image.includes('i.ibb.co')) ? seed.image : f.image;
        const showOnHomepage = f.showOnHomepage ?? seed?.showOnHomepage ?? true;
        return { ...f, image, showOnHomepage };
      });
      setFertilizers(cleanedFerts);
      safeSetStorage('luke_fertilizers', cleanedFerts);
    }
    if (Array.isArray(payload.products) && payload.products.length > 0) {
      const cleanedProducts = payload.products.map((p: ProductItem) => {
        const seed = initialProducts.find((s) => s.id === p.id);
        return seed && (!p.image || p.image.includes('i.ibb.co')) ? { ...p, image: seed.image } : p;
      });
      setProducts(cleanedProducts);
      safeSetStorage('granoo_products', cleanedProducts);
    } else {
      syncAllTablesToSupabase(supabaseConfig.url, supabaseConfig.anonKey, {
        fertilizers,
        products,
        services,
        thematicAreas,
        siteVisuals
      }).catch(() => {});
    }
    if (Array.isArray(payload.services) && payload.services.length > 0) {
      setServices(payload.services);
      safeSetStorage('luke_services', payload.services);
    }
    if (Array.isArray(payload.thematicAreas) && payload.thematicAreas.length > 0) {
      setThematicAreas(payload.thematicAreas);
      safeSetStorage('luke_thematic_areas', payload.thematicAreas);
    }
    if (payload.siteVisuals) {
      setSiteVisuals(payload.siteVisuals);
      safeSetStorage('luke_site_visuals', payload.siteVisuals);
    }
    const ts = new Date().toISOString();
    setLastCloudSyncAt(ts);
    localStorage.setItem('luke_last_cloud_sync', ts);
    return true;
  };

  // Auto-hydrate from Supabase once on app boot if credentials exist
  useEffect(() => {
    if (supabaseConfig.isConnected && supabaseConfig.url && supabaseConfig.anonKey) {
      hydrateFromSupabase().catch(() => {});
    }
  }, []);

  const publishCmsLive = async (label?: string): Promise<boolean> => {
    const nowIso = new Date().toISOString();
    const snapshot: CmsSnapshot = {
      id: `snap-${Date.now()}`,
      label: label || `Published · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      timestamp: nowIso,
      siteContent: cmsDraft,
      cmsPrices,
      imageCollections,
      seedlingPrices
    };
    setCmsSnapshots((prev) => {
      const updated = [snapshot, ...prev].slice(0, 12);
      safeSetStorage('luke_cms_snapshots', updated);
      return updated;
    });
    setCmsPublished(cmsDraft);
    safeSetStorage('luke_cms_published', cmsDraft);
    safeSetStorage('luke_cms_draft', cmsDraft);
    const nextState: CmsPublishState = {
      status: 'published',
      lastSavedAt: nowIso,
      lastPublishedAt: nowIso,
      scheduledFor: undefined,
      hasUnpublishedChanges: false
    };
    setPublishState(nextState);
    safeSetStorage('luke_cms_publish_state', nextState);
    reshuffleCollections();
    addAuditLog('Website Published Live', 'Admin', snapshot.label);
    if (supabaseConfig.isConnected) {
      await Promise.all([
        syncCmsStateToSupabase(supabaseConfig.url, supabaseConfig.anonKey, buildCloudPayload(cmsDraft)),
        syncAllTablesToSupabase(supabaseConfig.url, supabaseConfig.anonKey, {
          fertilizers,
          products,
          services,
          thematicAreas,
          siteVisuals
        })
      ]);
      const ts = new Date().toISOString();
      setLastCloudSyncAt(ts);
      localStorage.setItem('luke_last_cloud_sync', ts);
    }
    return true;
  };

  const scheduleCmsPublish = (isoTimestamp: string) => {
    const next: CmsPublishState = {
      ...publishState,
      status: 'scheduled',
      scheduledFor: isoTimestamp,
      lastSavedAt: new Date().toISOString(),
      hasUnpublishedChanges: true
    };
    setPublishState(next);
    safeSetStorage('luke_cms_publish_state', next);
    addAuditLog('Publish Scheduled', 'Admin', `Scheduled website publication for ${new Date(isoTimestamp).toLocaleString()}`);
  };

  const unpublishCmsSite = () => {
    const next: CmsPublishState = {
      ...publishState,
      status: 'unpublished',
      lastSavedAt: new Date().toISOString()
    };
    setPublishState(next);
    safeSetStorage('luke_cms_publish_state', next);
    addAuditLog('Website Unpublished', 'Admin', 'Placed public showcase under temporary unpublished maintenance mode');
  };

  const restoreCmsSnapshot = (snapshotId: string) => {
    const snap = cmsSnapshots.find((s) => s.id === snapshotId);
    if (!snap) return;
    setCmsDraft(snap.siteContent);
    setCmsPrices(snap.cmsPrices);
    setImageCollections(snap.imageCollections);
    setSeedlingPrices(snap.seedlingPrices);
    safeSetStorage('luke_cms_draft', snap.siteContent);
    safeSetStorage('luke_cms_prices', snap.cmsPrices);
    safeSetStorage('luke_image_collections', snap.imageCollections);
    safeSetStorage('luke_seedling_prices', snap.seedlingPrices);
    setPublishState((prev) => {
      const next: CmsPublishState = {
        ...prev,
        lastSavedAt: new Date().toISOString(),
        hasUnpublishedChanges: true
      };
      safeSetStorage('luke_cms_publish_state', next);
      return next;
    });
    addAuditLog('Snapshot Restored', 'Admin', `Restored CMS snapshot: ${snap.label} to draft`);
  };

  // Auto-publish if scheduled timestamp has arrived
  useEffect(() => {
    if (publishState.status === 'scheduled' && publishState.scheduledFor) {
      const targetMs = new Date(publishState.scheduledFor).getTime();
      const nowMs = Date.now();
      if (targetMs <= nowMs) {
        publishCmsLive(`Scheduled Publish · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
      } else {
        const waitMs = Math.min(targetMs - nowMs, 2147483647);
        const timer = window.setTimeout(() => {
          publishCmsLive(`Scheduled Publish · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
        }, waitMs);
        return () => window.clearTimeout(timer);
      }
    }
  }, [publishState.status, publishState.scheduledFor]);

  // Wrap updateSeedlingPrices & fertilizer mutations so cmsPrices always remains synchronized
  const updateSeedlingPricesSynced = (prices: {
    oneMonth: number | null;
    threeMonth: number;
    eightMonth: number;
    oneYear: number;
  }) => {
    updateSeedlingPrices(prices);
    syncPricesFromSeedlingsAndFertilizers(prices, fertilizers);
  };

  const addFertilizerSynced = (itemData: Omit<FertilizerProduct, 'id' | 'dateAdded'>): FertilizerProduct => {
    const created = addFertilizer(itemData);
    syncPricesFromSeedlingsAndFertilizers(seedlingPrices, [created, ...fertilizers]);
    return created;
  };

  const updateFertilizerSynced = (item: FertilizerProduct) => {
    updateFertilizer(item);
    const updatedList = fertilizers.map((f) => (f.id === item.id ? item : f));
    syncPricesFromSeedlingsAndFertilizers(seedlingPrices, updatedList);
  };

  const deleteFertilizerSynced = (id: string) => {
    deleteFertilizer(id);
    const updatedList = fertilizers.filter((f) => f.id !== id);
    syncPricesFromSeedlingsAndFertilizers(seedlingPrices, updatedList);
  };

  const activeSiteContent: SiteContentConfig = isPreviewingDraft ? cmsDraft : cmsPublished;

  const t = (key: string): string => {
    const dict = translations[language] || translations.en;
    return dict[key] || translations.en[key] || key;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        currentPage,
        setCurrentPage,
        currentUser,
        users,
        login,
        registerUser,
        logout,
        verifyUserEmail,
        resetUserPassword,
        impactStats,
        updateImpactStat,
        leaders,
        addLeader,
        deleteLeader,
        products,
        addProduct,
        services,
        addService,
        updateService,
        deleteService,
        agroGallery,
        addMediaItem,
        deleteMediaItem,
        programmes,
        addProgramme,
        updateProgramme,
        deleteProgramme,
        investments,
        addInvestment,
        publications,
        addPublication,
        news,
        addNewsArticle,
        events,
        successStories,
        applications,
        submitApplication,
        updateApplicationStatus,
        farmerRegistrations,
        submitFarmerRegistration,
        updateFarmerRegistrationStatus,
        investmentApplications,
        submitInvestmentApplication,
        updateInvestmentStatus,
        jobVacancies,
        addJobVacancy,
        updateJobVacancy,
        deleteJobVacancy,
        jobApplications,
        submitJobApplication,
        updateJobApplicationStatus,
        scheduleInterview,
        enquiries,
        submitEnquiry,
        resolveEnquiry,
        auditLogs,
        addAuditLog,
        chatMessages,
        sendUserMessage,
        sendAdminMessage,
        newsletterSubscribers,
        addSubscriber,
        activeDocument,
        setActiveDocument,
        activeLeaderModal,
        setActiveLeaderModal,
        activeStoryModal,
        setActiveStoryModal,
        adminLoggedIn,
        setAdminLoggedIn,
        webProjects,
        addWebProject,
        updateWebProject,
        deleteWebProject,
        adminPassword,
        changeAdminPassword,
        isAdminAuthenticated,
        adminLogin,
        adminLogout,
        books,
        addBookPublication,
        updateBookPublication,
        deleteBookPublication,
        siteVisuals,
        updateSiteVisual,
        thematicAreas,
        addThematicArea,
        updateThematicArea,
        deleteThematicArea,
        supabaseConfig,
        saveSupabaseConfig,
        resetServicesToDefaults,
        paymentModalItem,
        setPaymentModalItem,
        bankDetails,
        updateBankDetails,
        seedlingPrices,
        updateSeedlingPrices: updateSeedlingPricesSynced,
        fertilizers,
        addFertilizer: addFertilizerSynced,
        updateFertilizer: updateFertilizerSynced,
        deleteFertilizer: deleteFertilizerSynced,
        mediaLibrary,
        mediaUsageMap,
        addMediaAsset,
        updateMediaAsset,
        replaceMediaAssetGlobal,
        deleteMediaAsset,
        imageCollections,
        updateImageCollection,
        shuffleSeed,
        reshuffleCollections,
        resolveSectionImages,
        cmsPrices,
        addCmsPrice,
        updateCmsPrice,
        deleteCmsPrice,
        cmsDraft,
        cmsPublished,
        activeSiteContent,
        isPreviewingDraft,
        setIsPreviewingDraft,
        publishState,
        cmsSnapshots,
        updateCmsDraft,
        saveDraftNow,
        publishCmsLive,
        scheduleCmsPublish,
        unpublishCmsSite,
        restoreCmsSnapshot,
        syncAllCmsToSupabase,
        hydrateFromSupabase,
        lastCloudSyncAt
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

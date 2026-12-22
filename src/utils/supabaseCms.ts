import {
  MediaAsset,
  ImageCollectionConfig,
  SiteVisualSlot,
  ThematicArea,
  BookPublication,
  FertilizerProduct,
  ProductItem,
  ServiceItem,
  WebProject,
  MediaGalleryItem,
  NewsArticle,
  SiteContentConfig
} from '../types';

export interface ProcessedImageResult {
  dataUrl: string;
  blob: Blob;
  width: number;
  height: number;
  fileSizeBytes: number;
  fileSizeLabel: string;
  mimeType: string;
}

export interface CropOptions {
  cropAspect?: number; // e.g., 16/9, 4/3, 1, or undefined for original
  cropZoom?: number; // >= 1
  focalX?: number; // 0-100
  focalY?: number; // 0-100
  maxWidth?: number;
  quality?: number;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function loadImageDimensions(src: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve({ width: img.naturalWidth || 1200, height: img.naturalHeight || 800 });
    img.onerror = () => resolve({ width: 1200, height: 800 });
    img.src = src;
  });
}

export async function processImageFile(
  file: File,
  options: CropOptions = {}
): Promise<ProcessedImageResult> {
  const maxWidth = options.maxWidth ?? 1600;
  const quality = options.quality ?? 0.86;
  const srcUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  return processImageDataUrl(srcUrl, {
    ...options,
    maxWidth,
    quality,
    fallbackMime: file.type === 'image/png' ? 'image/png' : file.type === 'image/webp' ? 'image/webp' : 'image/jpeg'
  });
}

export async function processImageDataUrl(
  srcUrl: string,
  options: CropOptions & { fallbackMime?: string } = {}
): Promise<ProcessedImageResult> {
  const maxWidth = options.maxWidth ?? 1600;
  const quality = options.quality ?? 0.86;
  const focalX = (options.focalX ?? 50) / 100;
  const focalY = (options.focalY ?? 50) / 100;
  const zoom = Math.max(1, options.cropZoom ?? 1);

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const natW = img.naturalWidth || 1200;
      const natH = img.naturalHeight || 800;

      // Determine source crop box
      let cropW = natW / zoom;
      let cropH = natH / zoom;

      if (options.cropAspect && options.cropAspect > 0) {
        const currentAspect = cropW / cropH;
        if (currentAspect > options.cropAspect) {
          cropW = cropH * options.cropAspect;
        } else {
          cropH = cropW / options.cropAspect;
        }
      }

      const maxStartX = Math.max(0, natW - cropW);
      const maxStartY = Math.max(0, natH - cropH);
      const sx = Math.min(maxStartX, Math.max(0, focalX * natW - cropW / 2));
      const sy = Math.min(maxStartY, Math.max(0, focalY * natH - cropH / 2));

      const outW = Math.round(Math.min(maxWidth, cropW));
      const outH = Math.max(1, Math.round((outW * cropH) / Math.max(1, cropW)));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, outW, outH);
      }

      const mimeType = options.fallbackMime || 'image/webp';
      let dataUrl = '';
      try {
        dataUrl = canvas.toDataURL(mimeType, quality);
        if (!dataUrl || dataUrl.length < 30) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
      } catch {
        dataUrl = srcUrl;
      }

      canvas.toBlob(
        (blob) => {
          const finalBlob = blob || new Blob();
          const approxBytes = finalBlob.size || Math.round((dataUrl.length * 3) / 4);
          resolve({
            dataUrl,
            blob: finalBlob,
            width: outW,
            height: outH,
            fileSizeBytes: approxBytes,
            fileSizeLabel: formatBytes(approxBytes),
            mimeType: finalBlob.type || mimeType
          });
        },
        mimeType === 'image/png' ? 'image/png' : 'image/jpeg',
        quality
      );
    };
    img.onerror = () => {
      resolve({
        dataUrl: srcUrl,
        blob: new Blob(),
        width: 1200,
        height: 800,
        fileSizeBytes: Math.round((srcUrl.length * 3) / 4),
        fileSizeLabel: formatBytes(Math.round((srcUrl.length * 3) / 4)),
        mimeType: 'image/jpeg'
      });
    };
    img.src = srcUrl;
  });
}

export async function uploadMediaToSupabaseStorage(
  supabaseUrl: string,
  anonKey: string,
  filename: string,
  blob: Blob,
  mimeType: string
): Promise<string | null> {
  if (!supabaseUrl || !anonKey) return null;
  const cleanUrl = supabaseUrl.replace(/\/+$/, '');
  const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const bucket = 'agrotech-media';
  const endpoint = `${cleanUrl}/storage/v1/object/${bucket}/${safeName}`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'Content-Type': mimeType || 'image/jpeg',
        'x-upsert': 'true'
      },
      body: blob
    });
    if (!res.ok) return null;
    return `${cleanUrl}/storage/v1/object/public/${bucket}/${safeName}`;
  } catch {
    return null;
  }
}

export async function syncCmsStateToSupabase(
  supabaseUrl: string,
  anonKey: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  if (!supabaseUrl || !anonKey) return false;
  const cleanUrl = supabaseUrl.replace(/\/+$/, '');
  try {
    const res = await fetch(`${cleanUrl}/rest/v1/site_cms_state?on_conflict=state_key`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify({
        state_key: 'global_cms',
        payload,
        updated_at: new Date().toISOString()
      })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchCmsStateFromSupabase(
  supabaseUrl: string,
  anonKey: string
): Promise<Record<string, any> | null> {
  if (!supabaseUrl || !anonKey) return null;
  const cleanUrl = supabaseUrl.replace(/\/+$/, '');
  try {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? window.setTimeout(() => controller.abort(), 5000) : null;
    const res = await fetch(
      `${cleanUrl}/rest/v1/site_cms_state?state_key=eq.global_cms&select=payload&limit=1`,
      {
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`
        },
        signal: controller?.signal
      }
    );
    if (timeoutId) window.clearTimeout(timeoutId);
    if (!res.ok) return null;
    const rows = await res.json();
    if (Array.isArray(rows) && rows[0]?.payload) {
      return rows[0].payload;
    }
    return null;
  } catch {
    return null;
  }
}

export async function syncAllTablesToSupabase(
  supabaseUrl: string,
  anonKey: string,
  data: {
    fertilizers: FertilizerProduct[];
    products: ProductItem[];
    services: ServiceItem[];
    thematicAreas: ThematicArea[];
    siteVisuals: Record<string, SiteVisualSlot>;
  }
): Promise<{ ok: boolean; syncedCount: number }> {
  if (!supabaseUrl || !anonKey) return { ok: false, syncedCount: 0 };
  const cleanUrl = supabaseUrl.replace(/\/+$/, '');
  const headers = {
    'Content-Type': 'application/json',
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    Prefer: 'resolution=merge-duplicates,return=minimal'
  };

  const upsertTable = async (endpoint: string, rows: unknown[]) => {
    if (!rows.length) return true;
    try {
      const res = await fetch(`${cleanUrl}/rest/v1/${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(rows)
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  const fertRows = data.fertilizers.map((f) => ({
    id: f.id,
    name: f.name,
    category: f.category,
    formula: f.formula || '',
    bag_weight: f.bagWeight,
    price: Number(f.price) || 0,
    stock_status: f.stockStatus,
    image: f.image,
    description: f.description,
    application_guide: f.applicationGuide || '',
    show_on_homepage: f.showOnHomepage ?? true
  }));

  const prodRows = data.products.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    image: p.image,
    features: p.features || [],
    specs: p.specs || ''
  }));

  const svcRows = data.services.map((s) => ({
    id: s.id,
    title: s.title,
    tagline: s.tagline || '',
    image: s.image,
    description: s.description,
    category: s.category,
    items: s.items || []
  }));

  const thematicRows = data.thematicAreas.map((t) => ({
    id: t.id,
    title: t.title,
    subtitle: t.subtitle || '',
    stats: t.stats || t.subtitle || '',
    description: t.description || t.desc || '',
    image: t.image,
    initiatives: t.initiatives || t.bulletPoints || []
  }));

  const visualRows = Object.values(data.siteVisuals).map((v) => ({
    slot_key: v.slotKey,
    title: v.title,
    target_page: v.targetPage,
    image_url: v.imageUrl,
    caption: v.caption || '',
    updated_at: v.updatedAt || new Date().toISOString().split('T')[0]
  }));

  const results = await Promise.all([
    upsertTable('fertilizers?on_conflict=id', fertRows),
    upsertTable('products?on_conflict=id', prodRows),
    upsertTable('services?on_conflict=id', svcRows),
    upsertTable('thematic_areas?on_conflict=id', thematicRows),
    upsertTable('site_visuals?on_conflict=slot_key', visualRows)
  ]);

  const syncedCount = results.filter(Boolean).length;
  return { ok: syncedCount > 0, syncedCount };
}

// Protected corporate assets that must NEVER be randomized away
export const PROTECTED_BRAND_ASSETS = new Set<string>([
  '/luke_chukwunta_logo.jpg',
  '/luke_chukwunta_ceo.png'
]);

export function resolveCollectionImages(
  collection: ImageCollectionConfig | undefined,
  mediaAssets: MediaAsset[],
  fallbackUrls: string[],
  shuffleSeed: number
): { url: string; alt: string; focalPoint?: { x: number; y: number } }[] {
  if (!collection || !collection.enabled) {
    return fallbackUrls.map((url, idx) => ({ url, alt: `Gallery visual ${idx + 1}` }));
  }

  const assetMap = new Map<string, MediaAsset>();
  mediaAssets.forEach((a) => assetMap.set(a.id, a));

  const resolvedList = collection.imageIds
    .map((idOrUrl) => {
      const found = assetMap.get(idOrUrl);
      if (found) {
        return {
          url: found.url,
          alt: found.altText || found.filename,
          focalPoint: found.focalPoint
        };
      }
      if (idOrUrl.startsWith('/') || idOrUrl.startsWith('http') || idOrUrl.startsWith('data:')) {
        return { url: idOrUrl, alt: collection.name };
      }
      return null;
    })
    .filter((item): item is { url: string; alt: string; focalPoint?: { x: number; y: number } } =>
      Boolean(item && !PROTECTED_BRAND_ASSETS.has(item.url))
    );

  // Deduplicate identical URLs so no image repeats needlessly
  const seenUrls = new Set<string>();
  const uniqueResolved = resolvedList.filter((item) => {
    if (seenUrls.has(item.url)) return false;
    seenUrls.add(item.url);
    return true;
  });

  if (uniqueResolved.length === 0) {
    return fallbackUrls.map((url, idx) => ({ url, alt: `Gallery visual ${idx + 1}` }));
  }

  if (collection.mode === 'fixed') {
    const fixedAsset = collection.fixedImageId ? assetMap.get(collection.fixedImageId) : undefined;
    if (fixedAsset && !PROTECTED_BRAND_ASSETS.has(fixedAsset.url)) {
      return [
        {
          url: fixedAsset.url,
          alt: fixedAsset.altText || fixedAsset.filename,
          focalPoint: fixedAsset.focalPoint
        }
      ];
    }
    return [uniqueResolved[0]];
  }

  if (collection.mode === 'random') {
    // Seeded deterministic shuffle per page load / publish cycle without back-to-back repeats
    const copy = [...uniqueResolved];
    let seed = Math.abs(shuffleSeed) + collection.id.length * 37;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // 'manual' or 'slideshow' preserve admin-defined order
  return uniqueResolved;
}

export function computeMediaUsageMap(params: {
  mediaAssets: MediaAsset[];
  siteVisuals: Record<string, SiteVisualSlot>;
  thematicAreas: ThematicArea[];
  books: BookPublication[];
  fertilizers: FertilizerProduct[];
  services: ServiceItem[];
  webProjects: WebProject[];
  agroGallery: MediaGalleryItem[];
  news: NewsArticle[];
  imageCollections: ImageCollectionConfig[];
  siteContent: SiteContentConfig;
}): Record<string, string[]> {
  const usage: Record<string, string[]> = {};
  params.mediaAssets.forEach((asset) => {
    usage[asset.id] = [];
  });

  const matchAndAdd = (urlOrId: string | undefined, locationLabel: string) => {
    if (!urlOrId) return;
    params.mediaAssets.forEach((asset) => {
      if (asset.id === urlOrId || asset.url === urlOrId) {
        if (!usage[asset.id].includes(locationLabel)) {
          usage[asset.id].push(locationLabel);
        }
      }
    });
  };

  Object.values(params.siteVisuals).forEach((slot) =>
    matchAndAdd(slot.imageUrl, `Visual Slot: ${slot.title}`)
  );
  params.thematicAreas.forEach((area) =>
    matchAndAdd(area.image, `Thematic Area: ${area.title}`)
  );
  params.books.forEach((book) =>
    matchAndAdd(book.coverImage, `Book Cover: ${book.title}`)
  );
  params.fertilizers.forEach((fert) =>
    matchAndAdd(fert.image, `Fertilizer: ${fert.name}`)
  );
  params.services.forEach((svc) =>
    matchAndAdd(svc.image, `Service: ${svc.title}`)
  );
  params.webProjects.forEach((proj) =>
    matchAndAdd(proj.image, `Web Project: ${proj.title}`)
  );
  params.agroGallery.forEach((gal) =>
    matchAndAdd(gal.url, `Agro Media: ${gal.title}`)
  );
  params.news.forEach((n) =>
    matchAndAdd(n.image, `News Article: ${n.title}`)
  );
  params.imageCollections.forEach((col) => {
    col.imageIds.forEach((id) => matchAndAdd(id, `Collection: ${col.name}`));
    if (col.fixedImageId) matchAndAdd(col.fixedImageId, `Collection (Fixed): ${col.name}`);
  });
  matchAndAdd(params.siteContent.featuredBannerImage, 'Homepage Event Banner');
  params.siteContent.whoWeServe.forEach((w) =>
    matchAndAdd(w.image, `Who We Serve: ${w.title}`)
  );
  params.siteContent.testimonials.forEach((t) =>
    matchAndAdd(t.image, `Testimonial: ${t.name}`)
  );
  params.siteContent.heroSlides.forEach((s, idx) =>
    matchAndAdd(s.imageUrl, `Hero Slide #${idx + 1}`)
  );

  return usage;
}

export function safeCopyText(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => resolve(true))
        .catch(() => {
          try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            resolve(ok);
          } catch {
            resolve(false);
          }
        });
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        resolve(ok);
      } catch {
        resolve(false);
      }
    }
  });
}

export const SUPABASE_MASTER_SQL = `-- Luke Chukwunta International & De LUKE Ezeiji Agro Palm
-- Complete CMS, Media Storage, Pricing, Enquiries & Enterprise Sync SQL Schema
-- Run in Supabase SQL Editor: https://supabase.com/dashboard

-- 1. Global CMS State Table (Stores Published + Draft Content, Nav, Collections, Prices, Media Metadata)
create table if not exists public.site_cms_state (
  id uuid default gen_random_uuid() primary key,
  state_key text unique not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- 2. Thematic Areas Table
create table if not exists public.thematic_areas (
  id text primary key,
  title text not null,
  subtitle text,
  stats text,
  description text,
  image text,
  initiatives jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

-- 3. Books & Publishing Table (matches /rest/v1/books_publications)
create table if not exists public.books_publications (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  subtitle text,
  author text,
  category text,
  format text,
  description text,
  sample_excerpt text,
  cover_image text,
  pdf_url text,
  file_name text,
  pages int default 100,
  file_size text,
  publish_date text,
  created_at timestamptz default now()
);

-- 4. Digital Web Projects Portfolio Table (matches /rest/v1/web_projects)
create table if not exists public.web_projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  client text,
  category text,
  description text,
  image text,
  url text,
  tags jsonb default '[]'::jsonb,
  status text default 'Live',
  featured boolean default true,
  created_at timestamptz default now()
);

-- 5. Fertilizers, Insecticides & Agro-Chemicals Table
create table if not exists public.fertilizers (
  id text primary key,
  name text not null,
  category text,
  formula text,
  bag_weight text,
  price numeric not null default 0,
  stock_status text,
  image text,
  description text,
  application_guide text,
  show_on_homepage boolean default true,
  created_at timestamptz default now()
);

-- Safe upgrade if the fertilizers table already existed without show_on_homepage
alter table public.fertilizers
  add column if not exists show_on_homepage boolean default true;

-- 5b. Core Products & Seedlings Catalog Table
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text,
  description text,
  image text,
  features jsonb default '[]'::jsonb,
  specs text,
  created_at timestamptz default now()
);

-- 5c. Enterprise Services Table
create table if not exists public.services (
  id text primary key,
  title text not null,
  tagline text,
  image text,
  description text,
  category text,
  items jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

-- 6. Visuals & Media Slots Table
create table if not exists public.site_visuals (
  slot_key text primary key,
  title text,
  target_page text,
  image_url text,
  caption text,
  updated_at text
);

-- 7. Farmer Registrations Table (matches /rest/v1/farmer_registrations)
create table if not exists public.farmer_registrations (
  id uuid default gen_random_uuid() primary key,
  tracking_id text not null,
  full_name text not null,
  email text,
  phone text,
  country text default 'Nigeria',
  state text,
  address text,
  farm_location text,
  farm_size text,
  farm_type text,
  cooperative_name text,
  status text default 'Submitted',
  created_at timestamptz default now()
);

-- 8. Job Applications Table (matches /rest/v1/job_applications)
create table if not exists public.job_applications (
  id uuid default gen_random_uuid() primary key,
  tracking_id text not null,
  vacancy_id text,
  job_title text,
  applicant_name text,
  email text,
  phone text,
  cover_letter text,
  status text default 'Submitted',
  created_at timestamptz default now()
);

-- 9. Website Enquiries & Order Messages Table (matches /rest/v1/enquiries)
create table if not exists public.enquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text,
  phone text,
  subject text,
  message text,
  type text default 'General',
  status text default 'New',
  created_at timestamptz default now()
);

-- 10. Admin Credentials Table (matches /rest/v1/admin_credentials)
create table if not exists public.admin_credentials (
  username text primary key,
  password_hash text not null,
  updated_at timestamptz default now()
);

-- 10b. Projects & Programmes Table
create table if not exists public.programmes (
  id text primary key,
  title text not null,
  category text default 'Agricultural Project',
  description text,
  target_beneficiaries text,
  impact_summary text,
  image text,
  created_at timestamptz default now()
);

-- 10c. News & Media Articles Table
create table if not exists public.news_articles (
  id text primary key,
  title text not null,
  category text default 'News',
  date text,
  read_time text,
  excerpt text,
  content text,
  image text,
  created_at timestamptz default now()
);

-- 11. Supabase Storage Bucket for Uploaded Media Assets
insert into storage.buckets (id, name, public)
values ('agrotech-media', 'agrotech-media', true)
on conflict (id) do nothing;

-- 12. Row Level Security & Public/CMS Access Policies
alter table public.site_cms_state enable row level security;
alter table public.thematic_areas enable row level security;
alter table public.books_publications enable row level security;
alter table public.web_projects enable row level security;
alter table public.fertilizers enable row level security;
alter table public.products enable row level security;
alter table public.services enable row level security;
alter table public.site_visuals enable row level security;
alter table public.farmer_registrations enable row level security;
alter table public.job_applications enable row level security;
alter table public.enquiries enable row level security;
alter table public.admin_credentials enable row level security;
alter table public.programmes enable row level security;
alter table public.news_articles enable row level security;

drop policy if exists "cms_state_public_access" on public.site_cms_state;
create policy "cms_state_public_access" on public.site_cms_state for all using (true) with check (true);

drop policy if exists "thematic_public_access" on public.thematic_areas;
create policy "thematic_public_access" on public.thematic_areas for all using (true) with check (true);

drop policy if exists "books_publications_public_access" on public.books_publications;
create policy "books_publications_public_access" on public.books_publications for all using (true) with check (true);

drop policy if exists "web_projects_public_access" on public.web_projects;
create policy "web_projects_public_access" on public.web_projects for all using (true) with check (true);

drop policy if exists "fertilizers_public_access" on public.fertilizers;
create policy "fertilizers_public_access" on public.fertilizers for all using (true) with check (true);

drop policy if exists "products_public_access" on public.products;
create policy "products_public_access" on public.products for all using (true) with check (true);

drop policy if exists "services_public_access" on public.services;
create policy "services_public_access" on public.services for all using (true) with check (true);

drop policy if exists "visuals_public_access" on public.site_visuals;
create policy "visuals_public_access" on public.site_visuals for all using (true) with check (true);

drop policy if exists "farmers_public_access" on public.farmer_registrations;
create policy "farmers_public_access" on public.farmer_registrations for all using (true) with check (true);

drop policy if exists "jobs_public_access" on public.job_applications;
create policy "jobs_public_access" on public.job_applications for all using (true) with check (true);

drop policy if exists "enquiries_public_access" on public.enquiries;
create policy "enquiries_public_access" on public.enquiries for all using (true) with check (true);

drop policy if exists "admin_creds_public_access" on public.admin_credentials;
create policy "admin_creds_public_access" on public.admin_credentials for all using (true) with check (true);

drop policy if exists "programmes_public_access" on public.programmes;
create policy "programmes_public_access" on public.programmes for all using (true) with check (true);

drop policy if exists "news_articles_public_access" on public.news_articles;
create policy "news_articles_public_access" on public.news_articles for all using (true) with check (true);

drop policy if exists "agrotech_media_read" on storage.objects;
create policy "agrotech_media_read" on storage.objects for select using (bucket_id = 'agrotech-media');

drop policy if exists "agrotech_media_insert" on storage.objects;
create policy "agrotech_media_insert" on storage.objects for insert with check (bucket_id = 'agrotech-media');

drop policy if exists "agrotech_media_update" on storage.objects;
create policy "agrotech_media_update" on storage.objects for update using (bucket_id = 'agrotech-media');

-- 13. Pre-Seed All 9 Commercial Fertilizer Products (Latest Updated Prices)
-- Categories supported: 'Compound NPK', 'Palm & Organic', 'Nitrogen & Potash', 'Micronutrients & Foliar', 'Insecticides & Chemicals'
insert into public.fertilizers (id, name, category, formula, bag_weight, price, stock_status, image, description, application_guide, show_on_homepage)
values
  ('fert-indorama-urea-46', 'Indorama Fertilizer Urea (N 46%+)', 'Nitrogen & Potash', 'N 46%+ Granular Urea', '50 kg Bag', 55000, 'In Stock', '/images/fertilizers/indorama-urea.jpg', 'Authentic Indorama Fertilizer Urea N 46%+ delivering concentrated fast-acting nitrogen for rapid vegetative frond growth, healthy dark-green leaves, and vigorous crop canopy expansion.', 'Apply 150-250g per young palm ring during rainy season; side-dress maize and rice.', true),
  ('fert-golden-npk-201010', 'Golden Fertilizer NPK 20-10-10 (Farmers'' Friend)', 'Compound NPK', 'NPK 20-10-10', '25 kg Bag', 75000, 'In Stock', '/images/fertilizers/golden-npk-201010.jpg', 'Genuine Golden Fertilizer NPK 20-10-10 (Farmers'' Friend, BAGCO 25kg) high-nitrogen compound blend engineered for nursery seedlings, maize, cassava, vegetables, and oil palm establishment.', 'Apply 150-200g per nursery or newly transplanted Tenera seedling twice yearly.', true),
  ('fert-masterchem-npk-3mgo', 'Masterchem Fertilizer NPK 12:12:17 + 3MgO', 'Palm & Organic', 'NPK 12:12:17 + 3MgO', '50 kg Bag', 72000, 'In Stock', '/images/fertilizers/masterchem-npk-3mgo.jpg', 'Masterchem Fertilizer NPK 12:12:17 + 3MgO formulated for bearing and mature oil palm plantations, rich in potassium and elevated magnesium (3MgO) for heavy Fresh Fruit Bunch (FFB) yields.', 'Apply 1.5-2.0 kg per mature fruiting palm tree in circular ring twice yearly.', true),
  ('fert-masterchem-npk-2mgo', 'Masterchem Fertilizer NPK 12:12:17 + 2MgO', 'Palm & Organic', 'NPK 12:12:17 + 2MgO', '50 kg Bag', 60000, 'In Stock', '/images/fertilizers/masterchem-npk-2mgo.jpg', 'SON MANCAP-certified Masterchem Fertilizer NPK 12:12:17 + 2MgO (50 kg Net) balanced oil palm and tree crop compound blend driving bunch weight and trunk vigor.', 'Apply 1.0-1.5 kg per young bearing palm at onset and peak of rains.', true),
  ('fert-golden-npk-121217', 'Golden Fertilizer NPK 12-12-17 + 2% MgO', 'Compound NPK', 'NPK 12-12-17 + 2% MgO', '50 kg Bag', 46000, 'In Stock', '/images/fertilizers/golden-npk-121217.jpg', 'Golden Fertilizer NPK 12-12-17 + 2% MgO (50 kg Net) premium potassium-magnesium compound fertilizer promoting dense palm fruit bunches, higher oil extraction, and tuber bulking.', 'Broadcast 1.0-1.5 kg within the weeded circle around palm canopy drip line.', false),
  ('fert-masterchem-kieserite', 'Master Chemicals Kieserite Granules (Mg 15% · S 12%)', 'Palm & Organic', 'Mg: 15% min · S: 12% min', '50 kg Bag', 34000, 'In Stock', '/images/fertilizers/masterchem-kieserite.jpg', 'Master Chemicals Kieserite Granules (Mg 15% min, S 12% min) specialty magnesium and sulphur soil nutrient preventing frond yellowing (orange frond disease) and boosting oil synthesis in Tenera palms.', 'Apply 0.5-1.0 kg per palm annually alongside NPK or MOP applications.', false),
  ('fert-mop-standard-bag', 'MOP Muriate of Potash (0-0-60) — Standard Bag', 'Nitrogen & Potash', 'K2O 60% High Potash', '50 kg Bag', 42500, 'In Stock', '/images/fertilizers/mop-standard.jpg', 'High-purity Muriate of Potash (MOP 50kg Net) essential for oil palm fruit bunch development, starch storage, kernel weight, and dry-season stress tolerance.', 'Apply 1.0-1.5 kg per fruiting palm tree annually in two split applications.', false),
  ('fert-mop-depot-stack', 'MOP Muriate of Potash (0-0-60) — Estate Depot Stock', 'Nitrogen & Potash', 'K2O 60% Granular Potash', '50 kg Bag', 42000, 'Bulk Available', '/images/fertilizers/mop-depot.jpg', 'Ready-for-dispatch warehouse pallet stacks of MOP (50kg Net) supplying cooperative growers, commercial oil palm plantations, and cassava/yam estates.', 'Apply 200-300 kg per hectare per season based on soil potash index.', false),
  ('fert-mop-bulk-lot', 'MOP Muriate of Potash (0-0-60) — Commercial Plantation Lot', 'Nitrogen & Potash', 'K2O 60% Wholesale Tonnage', '50 kg Bag', 41500, 'Bulk Available', '/images/fertilizers/mop-commercial.jpg', 'Discounted commercial plantation allocation of MOP (50kg Net) for multi-hectare estates and outgrower associations ordering truckload quantities.', 'Ideal for bulk plantation fertilization schedules alongside Urea and Kieserite.', false)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  formula = excluded.formula,
  bag_weight = excluded.bag_weight,
  price = excluded.price,
  stock_status = excluded.stock_status,
  image = excluded.image,
  description = excluded.description,
  application_guide = excluded.application_guide,
  show_on_homepage = excluded.show_on_homepage;

-- 14. Pre-Seed All 7 Core Website Products (Seedlings & Creative Packages)
insert into public.products (id, name, category, description, image, features, specs)
values
  ('tenera-1year', 'F1 Hybrid Tenera Seedlings (1-Year-Old)', 'Agricultural Business', 'Field-ready, fully hardened F1 Hybrid Tenera oil palm seedlings ready for direct permanent field plantation establishment. High oil extraction and disease resistance.', '/images/gallery/IMG_0177.jpg', '["Price: ₦1,500 per seedling","Thin shell with thick fleshy mesocarp","Ready for direct field transplanting","High oil-bearing potential"]'::jsonb, 'Age: 12 months · Pre-hardened in polybags · De LUKE Ezeiji Agro Palm Nigeria Limited'),
  ('tenera-8month', 'F1 Hybrid Tenera Seedlings (8-Month-Old)', 'Agricultural Business', 'Vigorous 8-month-old Tenera nursery seedlings exhibiting robust root establishment, ideal for intermediate nursery acclimation before plantation transplant.', '/images/gallery/IMG_0188.jpg', '["Price: ₦1,000 per seedling","Certified hybrid genetic vigor","High survival rate under nursery transfer","Bulk wholesale availability"]'::jsonb, 'Age: 8 months · Superior leaf development · Delivery available across Nigeria'),
  ('tenera-young', 'F1 Hybrid Tenera Seedlings (1 & 3 Months)', 'Agricultural Business', 'Early-stage Tenera seedlings cultivated under controlled nursery beds, perfect for agricultural entrepreneurs establishing their own regional secondary nursery.', '/images/gallery/IMG_0195.jpg', '["3-Month Stage: ₦700 per seedling","1-Month Nursery Starters available on enquiry","Nursery management and planting guidance provided","Discount on commercial bulk quantities"]'::jsonb, 'Stages: 1-month & 3-month · Sourced from Agbanoke, Ohofia Oduma, Enugu State'),
  ('ebook-writing', 'Professional Ebook & Book Writing Suite', 'Digital Services', 'End-to-end writing and publishing preparation. From ideation to full manuscripts: novels, business guides, agricultural manuals, and educational books.', '/assets/clean/annual-report-2023.jpg', '["Novel, fiction, and business book writing","Editing, proofreading, and formatting","Kindle and PDF publishing preparation","Ebook cover design included"]'::jsonb, 'Luke Chukwunta International · Revisions included · Confidential ghostwriting'),
  ('biography-service', 'Professional Biography & Profile Writing', 'Digital Services', 'Documenting personal journeys, achievements, and career milestones through engaging biographies, autobiographies, founder profiles, and executive dossiers.', '/assets/clean/mou-signing.jpg', '["Personal & professional biographies","Entrepreneur & founder profiles","Corporate executive profiles","Polished storytelling for print and web"]'::jsonb, 'Full interview consultation · High-impact narrative · Luke Chukwunta International'),
  ('web-development', 'Modern Website Design & Online Presence', 'Digital Services', 'Helping businesses, entrepreneurs, and agribusinesses establish a strong international digital presence with modern, responsive, mobile-optimized websites.', '/assets/clean/tech-hub.jpg', '["Business & company profile websites","Personal biography & portfolio websites","Product showcase & landing pages","Mobile-responsive with WhatsApp integration"]'::jsonb, 'Custom design · Fast performance · SEO optimized for Google visibility'),
  ('graphic-branding', 'Creative Graphic Design & Brand Identity', 'Digital Services', 'Professional visual design solutions to strengthen brand credibility: logos, business cards, advertising banners, ebook covers, and social media graphics.', '/agrotech_digital_field.jpg', '["Custom business logo design","Advertising banners and posters","Ebook & book cover illustrations","Complete corporate branding packages"]'::jsonb, 'High-resolution print and digital formats · Fast turnaround · International quality')
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  image = excluded.image,
  features = excluded.features,
  specs = excluded.specs;

-- 15. Pre-Seed All 6 Homepage Thematic Areas
insert into public.thematic_areas (id, title, subtitle, stats, description, image, initiatives)
values
  ('seedlings-agribusiness', 'Oil Palm Seedling Cultivation', 'High-Yield F1 Hybrid Tenera Systems', 'Certified Seedlings · High-Yield Production', 'Transforming oil palm plantation agriculture through certified F1 Hybrid Tenera seedlings, specialized nursery beds, and plantation consulting.', '/images/gallery/IMG_0186.jpg', '["Certified F1 Hybrid Tenera seedlings across 4 growth stages","1-Month, 3-Month (₦700), 8-Month (₦1,000), and 1-Year (₦1,500)","Targeted 30+ tons per hectare FFB fruit bunch yields"]'::jsonb),
  ('ebook-publishing', 'Ebook & Book Publishing', 'Author Advisory & Manuscript Design', '15+ Published Books · Global Distribution', 'End-to-end writing, editing, biography development, formatting, and international digital distribution for authors and thought leaders.', '/images/gallery/IMG_0178.jpg', '["Ghostwriting, manuscript polishing, and biography development","Cover art design, ISBN assignment, and digital distribution","Downloadable PDF and Kindle ebook formatting"]'::jsonb),
  ('web-digital', 'Websites & Digital Solutions', 'Full-Stack Web Engineering', '25+ Web Projects · Custom Web Portals', 'Building modern, high-performance web applications, enterprise portals, e-commerce platforms, and admin dashboards for organizations.', '/images/gallery/IMG_0183.jpg', '["Custom React, TypeScript & Tailwind CSS web applications","Supabase & cloud database architecture integration","Responsive UI/UX, security hardening, and admin dashboards"]'::jsonb),
  ('graphic-branding', 'Graphic Design & Branding', 'Visual Identity & Media Production', 'Brand Systems · Corporate Marketing', 'Designing distinctive logos, corporate identities, publication layouts, marketing graphics, and brand strategy for commercial growth.', '/images/gallery/IMG_0177.jpg', '["Corporate logo design & brand style guides","Book cover art, magazine layouts, and promotional media","High-impact social media graphics and press kits"]'::jsonb),
  ('executive-advisory', 'Institutional & Enterprise Advisory', 'Strategic Project Leadership', 'Enterprise Strategy · Sovereign Policy', 'Advising public institutions, private corporations, and development partners on strategic execution, governance, and capital allocation.', '/images/gallery/IMG_0190.jpg', '["Project feasibility modeling & operational execution","Development finance & institutional fundraising advisory","Sovereign partnership and stakeholder alignment"]'::jsonb),
  ('community-capacity', 'Community Impact & Training', 'Mentorship & Youth Empowerment', 'Capacity Building · Skills Acquisition', 'Empowering young agripreneurs, aspiring authors, and digital creators through structured mentorship, masterclasses, and field workshops.', '/images/gallery/IMG_0189.jpg', '["Agribusiness and nursery management workshops","Digital publishing masterclasses for upcoming writers","Youth empowerment and technology skills training"]'::jsonb)
on conflict (id) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  stats = excluded.stats,
  description = excluded.description,
  image = excluded.image,
  initiatives = excluded.initiatives;

-- 16. Pre-Seed Core Services Catalog
insert into public.services (id, title, tagline, image, description, category, items)
values
  ('ebook-writing', 'Ebook & Book Writing Services', 'Transforming ideas and manuscripts into well-organized publications', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80', 'From ideation to full manuscripts: novels, fiction, business guides, agricultural manuals, and educational publications ready for Amazon Kindle and print.', 'Writing', '["Professional ebook writing & ghostwriting","Novel, fiction, and creative storytelling","Agricultural & palm plantation manuals","Business & entrepreneurship publications"]'::jsonb),
  ('biography-dev', 'Professional Biography Development', 'Everyone has a story worth telling — presented with prestige and credibility', 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1000&q=80', 'Documenting personal journeys, achievements, and career milestones through engaging biographies, autobiographies, founder profiles, and corporate dossiers.', 'Biography', '["Personal journey & milestone biographies","Professional & academic career profiles","Entrepreneur & startup founder stories","Corporate leadership & executive dossiers"]'::jsonb),
  ('web-dev', 'Website Design & Development', 'Modern, mobile-friendly websites that establish your global online presence', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80', 'Helping businesses, entrepreneurs, and agribusinesses establish a strong international digital presence with modern, responsive, mobile-optimized websites.', 'Web', '["Modern corporate & enterprise websites","Personal portfolio & biography sites","Agribusiness showcase & product catalogs","Mobile-responsive with WhatsApp integration"]'::jsonb),
  ('graphic-branding', 'Creative Graphic Design & Branding', 'Visual communication solutions that strengthen brand identity', 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80', 'Professional visual design solutions to strengthen brand credibility: logos, business cards, advertising banners, ebook covers, and social media flyers.', 'Design', '["Custom corporate logo design","Professional business cards & stationery","Digital advertising & promotional banners","Ebook & print book cover design"]'::jsonb),
  ('agro-palm', 'De LUKE Ezeiji Agro Palm Seedlings', 'Quality F1 Hybrid Tenera Oil Palm Seedlings (₦700 – ₦1,500)', '/images/gallery/IMG_0186.jpg', 'Certified F1 Hybrid Tenera oil palm seedlings across 1-month, 3-month (₦700), 8-month (₦1,000), and 1-year (₦1,500) growth stages with direct delivery and plantation support.', 'Agriculture', '["1-Month-Old Tenera seedlings (Nursery starter — Enquiry)","3-Month-Old Tenera seedlings (₦700 / unit)","8-Month-Old Tenera seedlings (₦1,000 / unit)","1-Year-Old Tenera seedlings (₦1,500 / unit — Field-ready)"]'::jsonb)
on conflict (id) do update set
  title = excluded.title,
  tagline = excluded.tagline,
  image = excluded.image,
  description = excluded.description,
  category = excluded.category,
  items = excluded.items;
`;

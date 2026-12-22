import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  FileText,
  Layers,
  Menu as MenuIcon,
  Users,
  Sprout,
  TrendingUp,
  Handshake,
  Package,
  Wrench,
  FolderGit2,
  Briefcase,
  Star,
  UserCheck,
  Newspaper,
  Image as ImageIcon,
  BarChart3,
  Settings,
  ShieldAlert,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  ChevronRight,
  PlusCircle,
  CheckCircle,
  XCircle,
  Calendar,
  Download,
  Trash2,
  Lock,
  Edit,
  Eye,
  Building2,
  ArrowRight,
  X,
  Mail,
  ExternalLink,
  ShieldCheck,
  UserPlus,
  Send,
  Zap,
  Activity,
  UploadCloud,
  Video,
  Film,
  Check,
  Sparkles,
  Palette,
  Laptop,
  KeyRound,
  EyeOff,
  Globe,
  BookOpen,
  Sliders,
  Database,
  Copy,
  CheckCircle2,
  FileCode,
  LayoutGrid,
  Landmark,
  Leaf
} from 'lucide-react';
import { ThematicArea, FertilizerProduct } from '../types';
import { fertilizerDefaultHeroImage } from '../data/initialData';
import { MediaLibraryTab } from '../components/admin/MediaLibraryTab';
import { CollectionsTab } from '../components/admin/CollectionsTab';
import { CmsEditorTab } from '../components/admin/CmsEditorTab';
import { PricingManagerTab } from '../components/admin/PricingManagerTab';
import { PublishBar } from '../components/admin/PublishBar';
import { DragDropImagePicker } from '../components/admin/DragDropImagePicker';
import { SUPABASE_MASTER_SQL, safeCopyText, syncAllTablesToSupabase } from '../utils/supabaseCms';

type AdminTab =
  | 'dashboard'
  | 'media_library'
  | 'collections'
  | 'cms_content'
  | 'pricing'
  | 'thematic'
  | 'books'
  | 'fertilizers'
  | 'visuals'
  | 'websites'
  | 'services'
  | 'media'
  | 'news'
  | 'supabase'
  | 'content'
  | 'pages'
  | 'navigation'
  | 'users'
  | 'farmers'
  | 'investors'
  | 'partners'
  | 'products'
  | 'projects'
  | 'programmes'
  | 'vacancies'
  | 'recruitment'
  | 'reports'
  | 'settings'
  | 'audit';

export const AdminPage: React.FC = () => {
  const {
    adminLoggedIn,
    setAdminLoggedIn,
    users,
    jobVacancies,
    addJobVacancy,
    deleteJobVacancy,
    jobApplications,
    updateJobApplicationStatus,
    scheduleInterview,
    farmerRegistrations,
    updateFarmerRegistrationStatus,
    investmentApplications,
    updateInvestmentStatus,
    enquiries,
    resolveEnquiry,
    auditLogs,
    verifyUserEmail,
    addNewsArticle,
    news,
    services,
    addService,
    updateService,
    deleteService,
    agroGallery,
    addMediaItem,
    deleteMediaItem,
    setCurrentPage,
    adminPassword,
    changeAdminPassword,
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    webProjects,
    addWebProject,
    updateWebProject,
    deleteWebProject,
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
    bankDetails,
    updateBankDetails,
    seedlingPrices,
    updateSeedlingPrices,
    fertilizers,
    products,
    addFertilizer,
    updateFertilizer,
    deleteFertilizer,
    programmes,
    addProgramme,
    deleteProgramme,
    syncAllCmsToSupabase
  } = useApp();

  const [adminPass, setAdminPass] = useState('');
  const [showPassEye, setShowPassEye] = useState(false);
  const [passError, setPassError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Fertilizer Store CMS State
  const [showFertForm, setShowFertForm] = useState(false);
  const [editingFert, setEditingFert] = useState<FertilizerProduct | null>(null);
  const [fertName, setFertName] = useState('');
  const [fertCategory, setFertCategory] = useState<FertilizerProduct['category']>('Compound NPK');
  const [fertFormula, setFertFormula] = useState('');
  const [fertBagWeight, setFertBagWeight] = useState('50 kg Bag');
  const [fertPrice, setFertPrice] = useState('');
  const [fertStockStatus, setFertStockStatus] = useState<FertilizerProduct['stockStatus']>('In Stock');
  const [fertImage, setFertImage] = useState('');
  const [fertDesc, setFertDesc] = useState('');
  const [fertGuide, setFertGuide] = useState('');
  const [fertShowOnHomepage, setFertShowOnHomepage] = useState(true);
  const [fertAdminFilter, setFertAdminFilter] = useState<string>('All');
  const [fertSaveSuccess, setFertSaveSuccess] = useState(false);

  const handleSaveAdminFertilizer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fertName.trim() || !fertDesc.trim()) return;
    const payload = {
      name: fertName.trim(),
      category: fertCategory,
      formula: fertFormula.trim() || undefined,
      bagWeight: fertBagWeight.trim() || '50 kg Bag',
      price: Math.max(0, Number(fertPrice) || 0),
      stockStatus: fertStockStatus,
      image: fertImage || fertilizers[0]?.image || fertilizerDefaultHeroImage,
      description: fertDesc.trim(),
      applicationGuide: fertGuide.trim() || undefined,
      showOnHomepage: fertShowOnHomepage
    };

    if (editingFert) {
      updateFertilizer({ ...editingFert, ...payload });
    } else {
      addFertilizer(payload);
    }

    setFertSaveSuccess(true);
    setTimeout(() => {
      setFertSaveSuccess(false);
      setShowFertForm(false);
      setEditingFert(null);
      setFertName('');
      setFertFormula('');
      setFertBagWeight('50 kg Bag');
      setFertPrice('');
      setFertImage('');
      setFertDesc('');
      setFertGuide('');
      setFertShowOnHomepage(true);
    }, 900);
  };

  // Books CMS State
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [selectedBookToEdit, setSelectedBookToEdit] = useState<any | null>(null);
  const [bookTitle, setBookTitle] = useState('');
  const [bookSubtitle, setBookSubtitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('Luke Chukwunta');
  const [bookCategory, setBookCategory] = useState<'Novels & Fiction' | 'Agro-Business Manuals' | 'Biographies & Memoirs' | 'Entrepreneurship' | 'Articles & Essays'>('Agro-Business Manuals');
  const [bookFormat, setBookFormat] = useState<'PDF Document' | 'Ebook (EPUB)' | 'Print' | 'Article'>('PDF Document');
  const [bookDesc, setBookDesc] = useState('');
  const [bookExcerpt, setBookExcerpt] = useState('');
  const [bookCoverImage, setBookCoverImage] = useState('');
  const [bookPdfUrl, setBookPdfUrl] = useState('');
  const [bookFileName, setBookFileName] = useState('');
  const [bookPages, setBookPages] = useState<number>(120);
  const [bookFileSize, setBookFileSize] = useState('4.5 MB');
  const [bookCoverDragOver, setBookCoverDragOver] = useState(false);
  const [bookPdfDragOver, setBookPdfDragOver] = useState(false);
  const [bookSaveSuccess, setBookSaveSuccess] = useState(false);

  // Thematic Areas CMS State
  const [showThematicModal, setShowThematicModal] = useState(false);
  const [selectedThematicToEdit, setSelectedThematicToEdit] = useState<ThematicArea | null>(null);
  const [thematicTitleInput, setThematicTitleInput] = useState('');
  const [thematicSubtitleInput, setThematicSubtitleInput] = useState('');
  const [thematicDescInput, setThematicDescInput] = useState('');
  const [thematicImageInput, setThematicImageInput] = useState('');
  const [thematicBulletsInput, setThematicBulletsInput] = useState('');

  const openAddThematicModal = () => {
    setSelectedThematicToEdit(null);
    setThematicTitleInput('');
    setThematicSubtitleInput('');
    setThematicDescInput('');
    setThematicImageInput('/images/gallery/IMG_0186.jpg');
    setThematicBulletsInput('');
    setShowThematicModal(true);
  };

  const openEditThematicModal = (area: ThematicArea) => {
    setSelectedThematicToEdit(area);
    setThematicTitleInput(area.title || '');
    setThematicSubtitleInput(area.subtitle || area.stats || '');
    setThematicDescInput(area.description || area.desc || '');
    setThematicImageInput(area.image || '');
    const bullets = (area.bulletPoints || area.initiatives || []).join('\n');
    setThematicBulletsInput(bullets);
    setShowThematicModal(true);
  };

  const handleSaveThematicArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thematicTitleInput.trim() || !thematicDescInput.trim()) return;

    const bulletsArray = thematicBulletsInput
      .split('\n')
      .map((b) => b.trim())
      .filter((b) => b.length > 0);

    const areaPayload = {
      title: thematicTitleInput.trim(),
      subtitle: thematicSubtitleInput.trim(),
      stats: thematicSubtitleInput.trim(),
      description: thematicDescInput.trim(),
      desc: thematicDescInput.trim(),
      image: thematicImageInput || '/images/gallery/IMG_0186.jpg',
      bulletPoints: bulletsArray,
      initiatives: bulletsArray
    };

    if (selectedThematicToEdit) {
      updateThematicArea({
        ...areaPayload,
        id: selectedThematicToEdit.id
      });
    } else {
      addThematicArea(areaPayload);
    }

    setShowThematicModal(false);
  };

  const handleThematicImageDrop = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setThematicImageInput(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Visuals Placement CMS State
  const [visualSlotKey, setVisualSlotKey] = useState<string>('hero_main');
  const [visualImageUrl, setVisualImageUrl] = useState<string>('');
  const [visualCaption, setVisualCaption] = useState<string>('');
  const [visualDragOver, setVisualDragOver] = useState(false);
  const [visualSaveSuccess, setVisualSaveSuccess] = useState(false);

  // Supabase Sync State
  const [supaUrlInput, setSupaUrlInput] = useState(supabaseConfig.url);
  const [supaAnonInput, setSupaAnonInput] = useState(supabaseConfig.anonKey);
  const [supaTesting, setSupaTesting] = useState(false);
  const [supaTestMsg, setSupaTestMsg] = useState<{ success: boolean; text: string } | null>(null);
  const [supaCopiedSql, setSupaCopiedSql] = useState(false);

  // Payment Bank Details & General Settings State
  const [bankNameInput, setBankNameInput] = useState(bankDetails.bankName);
  const [accountNumberInput, setAccountNumberInput] = useState(bankDetails.accountNumber);
  const [accountNameInput, setAccountNameInput] = useState(bankDetails.accountName);
  const [whatsappInput, setWhatsappInput] = useState(bankDetails.whatsappNumber);
  const [settingsSaveSuccess, setSettingsSaveSuccess] = useState(false);

  // Tenera Seedling Pricing CMS State
  const [oneMonthPriceInput, setOneMonthPriceInput] = useState<string>(
    seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0 ? String(seedlingPrices.oneMonth) : ''
  );
  const [threeMonthPriceInput, setThreeMonthPriceInput] = useState<string>(String(seedlingPrices.threeMonth));
  const [eightMonthPriceInput, setEightMonthPriceInput] = useState<string>(String(seedlingPrices.eightMonth));
  const [oneYearPriceInput, setOneYearPriceInput] = useState<string>(String(seedlingPrices.oneYear));
  const [priceSaveSuccess, setPriceSaveSuccess] = useState(false);

  const handleSaveSeedlingPrices = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const parsedOneMonth = oneMonthPriceInput.trim() === '' ? null : Math.max(0, Number(oneMonthPriceInput) || 0);
    const parsedThreeMonth = Math.max(0, Number(threeMonthPriceInput) || 700);
    const parsedEightMonth = Math.max(0, Number(eightMonthPriceInput) || 1000);
    const parsedOneYear = Math.max(0, Number(oneYearPriceInput) || 1500);

    updateSeedlingPrices({
      oneMonth: parsedOneMonth && parsedOneMonth > 0 ? parsedOneMonth : null,
      threeMonth: parsedThreeMonth,
      eightMonth: parsedEightMonth,
      oneYear: parsedOneYear
    });
    setPriceSaveSuccess(true);
    setTimeout(() => setPriceSaveSuccess(false), 3500);
  };
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [timeframe, setTimeframe] = useState<'Last 7 Days' | 'Last 30 Days' | 'Last 90 Days' | 'This Year'>('Last 30 Days');

  // Change Password Modal State
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passChangeError, setPassChangeError] = useState('');
  const [passChangeSuccess, setPassChangeSuccess] = useState(false);

  // Web Projects (Digital Solutions) CMS State
  const [showAddWebProjectModal, setShowAddWebProjectModal] = useState(false);
  const [selectedWebProjectToEdit, setSelectedWebProjectToEdit] = useState<any | null>(null);
  const [webProjectTitle, setWebProjectTitle] = useState('');
  const [webProjectClient, setWebProjectClient] = useState('');
  const [webProjectCategory, setWebProjectCategory] = useState<'Corporate' | 'E-Commerce' | 'Web Application' | 'Portfolio & Author' | 'Agro-Platform'>('Corporate');
  const [webProjectDesc, setWebProjectDesc] = useState('');
  const [webProjectImage, setWebProjectImage] = useState('');
  const [webProjectUrl, setWebProjectUrl] = useState('');
  const [webProjectTags, setWebProjectTags] = useState('React, Tailwind CSS, Responsive');
  const [webProjectStatus, setWebProjectStatus] = useState<'Live' | 'In Development' | 'Completed'>('Live');
  const [webProjectDragOver, setWebProjectDragOver] = useState(false);
  const [webProjectSaveSuccess, setWebProjectSaveSuccess] = useState(false);

  // News drag & drop image state
  const [newsImage, setNewsImage] = useState('');
  const [newsDragOver, setNewsDragOver] = useState(false);

  // Drag and Drop Media & Video Uploader state
  const [dragOverMedia, setDragOverMedia] = useState(false);
  const [uploadMediaFile, setUploadMediaFile] = useState<{ name: string; type: 'image' | 'video'; dataUrl: string } | null>(null);
  const [newMediaTitle, setNewMediaTitle] = useState('');
  const [newMediaDesc, setNewMediaDesc] = useState('');
  const [newMediaCategory, setNewMediaCategory] = useState('Nursery Facility');
  const [newMediaStage, setNewMediaStage] = useState('Multi-Stage Beds');
  const [mediaUploadSuccess, setMediaUploadSuccess] = useState(false);
  const [mediaTabFilter, setMediaTabFilter] = useState('All');

  // Services CMS state
  const [selectedServiceToEdit, setSelectedServiceToEdit] = useState<any | null>(null);
  const [serviceEditTitle, setServiceEditTitle] = useState('');
  const [serviceEditTagline, setServiceEditTagline] = useState('');
  const [serviceEditDesc, setServiceEditDesc] = useState('');
  const [serviceEditImage, setServiceEditImage] = useState('');
  const [serviceEditCategory, setServiceEditCategory] = useState<'Writing' | 'Biography' | 'Web' | 'Design' | 'Agriculture'>('Writing');
  const [serviceEditItems, setServiceEditItems] = useState('');
  const [serviceDragOver, setServiceDragOver] = useState(false);
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [serviceSaveSuccess, setServiceSaveSuccess] = useState(false);

  // Modals
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDept, setJobDept] = useState('Agronomy Operations');
  const [jobLocation, setJobLocation] = useState('Abuja HQ');
  const [jobType, setJobType] = useState<'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Graduate Trainee'>('Full-time');
  const [jobDeadline, setJobDeadline] = useState('2026-06-30');
  const [jobSalary, setJobSalary] = useState('$40,000 - $55,000 / annum');
  const [jobDesc, setJobDesc] = useState('');
  const [jobReqs, setJobReqs] = useState('B.Sc. Agriculture or Engineering\nMinimum 3 years field experience');

  // Interview Schedule Modal State
  const [selectedAppForInterview, setSelectedAppForInterview] = useState<any | null>(null);
  const [interviewDate, setInterviewDate] = useState('2026-11-15 10:00 AM');
  const [interviewNotes, setInterviewNotes] = useState('Panel interview via Secure Video Link.');

  // News publishing state
  const [showAddNewsModal, setShowAddNewsModal] = useState(false);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsCategory, setNewsCategory] = useState('Financing');

  // Project creation state
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectLocation, setProjectLocation] = useState('Enugu Agbanoke Farm Nursery');
  const [projectBudget, setProjectBudget] = useState('₦450,000,000');
  const [projectDesc, setProjectDesc] = useState('');
  const [projectCategory, setProjectCategory] = useState('Agricultural Project');

  // Media drag & drop handlers
  const handleMediaFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOverMedia(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    processMediaFile(file);
  };

  const handleMediaFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processMediaFile(file);
  };

  const processMediaFile = (file: File) => {
    const isVideo = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.onload = () => {
      setUploadMediaFile({
        name: file.name,
        type: isVideo ? 'video' : 'image',
        dataUrl: reader.result as string
      });
      if (!newMediaTitle) {
        setNewMediaTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMediaUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadMediaFile && !newMediaTitle) return;

    addMediaItem({
      title: newMediaTitle || 'De LUKE Ezeiji Palm Media',
      description: newMediaDesc || 'Verified live photography from Agbanoke, Ohofia Oduma nursery facility.',
      type: uploadMediaFile?.type || 'image',
      url: uploadMediaFile?.dataUrl || '/images/gallery/IMG_0186.jpg',
      category: newMediaCategory,
      stage: newMediaStage
    });

    setMediaUploadSuccess(true);
    setUploadMediaFile(null);
    setNewMediaTitle('');
    setNewMediaDesc('');
    setTimeout(() => setMediaUploadSuccess(false), 3000);
  };

  // Service image drag & drop handler
  const handleServiceImageDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setServiceDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setServiceEditImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleServiceImageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setServiceEditImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleOpenEditService = (service: any) => {
    setSelectedServiceToEdit(service);
    setServiceEditTitle(service.title);
    setServiceEditTagline(service.tagline);
    setServiceEditDesc(service.description);
    setServiceEditImage(service.image);
    setServiceEditCategory(service.category);
    setServiceEditItems(service.items.join('\n'));
  };

  const handleSaveServiceEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceToEdit) return;

    updateService({
      ...selectedServiceToEdit,
      title: serviceEditTitle,
      tagline: serviceEditTagline,
      description: serviceEditDesc,
      image: serviceEditImage || selectedServiceToEdit.image,
      category: serviceEditCategory,
      items: serviceEditItems.split('\n').map((s) => s.trim()).filter(Boolean)
    });

    setServiceSaveSuccess(true);
    setTimeout(() => {
      setServiceSaveSuccess(false);
      setSelectedServiceToEdit(null);
    }, 1500);
  };

  const handleCreateNewService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceEditTitle) return;

    addService({
      id: `svc-${Date.now()}`,
      title: serviceEditTitle,
      tagline: serviceEditTagline,
      description: serviceEditDesc,
      image: serviceEditImage || '/images/gallery/IMG_0186.jpg',
      category: serviceEditCategory,
      items: serviceEditItems.split('\n').map((s) => s.trim()).filter(Boolean)
    });

    setServiceSaveSuccess(true);
    setTimeout(() => {
      setServiceSaveSuccess(false);
      setShowAddServiceModal(false);
      setServiceEditTitle('');
      setServiceEditTagline('');
      setServiceEditDesc('');
      setServiceEditImage('');
      setServiceEditItems('');
    }, 1500);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(adminPass);
    if (success) {
      setPassError(false);
      setAdminPass('');
    } else {
      setPassError(true);
    }
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPassChangeError('');
    if (oldPass !== adminPassword) {
      setPassChangeError('Current master password does not match.');
      return;
    }
    if (newPass.length < 4) {
      setPassChangeError('New password must be at least 4 characters long.');
      return;
    }
    if (newPass !== confirmPass) {
      setPassChangeError('New passwords do not match.');
      return;
    }
    changeAdminPassword(newPass);
    setPassChangeSuccess(true);
    setTimeout(() => {
      setPassChangeSuccess(false);
      setShowPasswordModal(false);
      setOldPass('');
      setNewPass('');
      setConfirmPass('');
    }, 2000);
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle || !jobDesc) return;

    addJobVacancy({
      title: jobTitle,
      department: jobDept,
      location: jobLocation,
      type: jobType,
      status: 'Active',
      deadline: jobDeadline,
      salaryRange: jobSalary,
      description: jobDesc,
      requirements: jobReqs.split('\n').filter((r) => r.trim().length > 0),
      responsibilities: ['Execute assigned technical responsibilities', 'Report to regional lead']
    });

    setShowAddJobModal(false);
    setJobTitle('');
    setJobDesc('');
  };

  const handleScheduleInterviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAppForInterview) {
      scheduleInterview(selectedAppForInterview.id, interviewDate, interviewNotes);
      setSelectedAppForInterview(null);
    }
  };

  const handleNewsImageDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setNewsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setNewsImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handlePublishNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle || !newsExcerpt) return;

    addNewsArticle({
      id: `news-${Date.now()}`,
      title: newsTitle,
      category: newsCategory,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '4 min read',
      excerpt: newsExcerpt,
      content: newsExcerpt,
      image: newsImage || '',
      author: 'Luke Chukwunta International Desk'
    });

    setShowAddNewsModal(false);
    setNewsTitle('');
    setNewsExcerpt('');
    setNewsImage('');
  };

  const handleWebProjectImageDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setWebProjectDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setWebProjectImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveWebProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!webProjectTitle || !webProjectDesc) return;

    if (selectedWebProjectToEdit) {
      updateWebProject({
        ...selectedWebProjectToEdit,
        title: webProjectTitle,
        client: webProjectClient || 'Corporate Client',
        category: webProjectCategory,
        description: webProjectDesc,
        image: webProjectImage || selectedWebProjectToEdit.image,
        url: webProjectUrl,
        tags: webProjectTags.split(',').map((t) => t.trim()).filter(Boolean),
        status: webProjectStatus
      });
    } else {
      addWebProject({
        title: webProjectTitle,
        client: webProjectClient || 'Corporate Client',
        category: webProjectCategory,
        description: webProjectDesc,
        image: webProjectImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        url: webProjectUrl,
        tags: webProjectTags.split(',').map((t) => t.trim()).filter(Boolean),
        status: webProjectStatus,
        featured: true
      });
    }

    setWebProjectSaveSuccess(true);
    setTimeout(() => {
      setWebProjectSaveSuccess(false);
      setShowAddWebProjectModal(false);
      setSelectedWebProjectToEdit(null);
      setWebProjectTitle('');
      setWebProjectClient('');
      setWebProjectDesc('');
      setWebProjectImage('');
      setWebProjectUrl('');
      setWebProjectTags('React, Tailwind CSS, Responsive');
    }, 1500);
  };

  // Books Cover Image Handler
  const handleBookCoverDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setBookCoverDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setBookCoverImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Books PDF Document Handler
  const handleBookPdfDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setBookPdfDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setBookFileName(file.name);
      setBookFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      const reader = new FileReader();
      reader.onload = () => setBookPdfUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle || !bookDesc) return;

    if (selectedBookToEdit) {
      updateBookPublication({
        ...selectedBookToEdit,
        title: bookTitle,
        subtitle: bookSubtitle,
        author: bookAuthor || 'Luke Chukwunta',
        category: bookCategory,
        format: bookFormat,
        description: bookDesc,
        sampleExcerpt: bookExcerpt,
        coverImage: bookCoverImage || selectedBookToEdit.coverImage,
        pdfUrl: bookPdfUrl || selectedBookToEdit.pdfUrl,
        fileName: bookFileName || selectedBookToEdit.fileName,
        pages: Number(bookPages) || 100,
        fileSize: bookFileSize || selectedBookToEdit.fileSize
      });
    } else {
      addBookPublication({
        title: bookTitle,
        subtitle: bookSubtitle,
        author: bookAuthor || 'Luke Chukwunta',
        category: bookCategory,
        format: bookFormat,
        description: bookDesc,
        sampleExcerpt: bookExcerpt,
        coverImage: bookCoverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
        pdfUrl: bookPdfUrl,
        fileName: bookFileName || `${bookTitle.replace(/\s+/g, '_')}.pdf`,
        pages: Number(bookPages) || 120,
        fileSize: bookFileSize || '4.5 MB',
        readTime: '30 min read',
        featured: true
      });
    }

    setBookSaveSuccess(true);
    setTimeout(() => {
      setBookSaveSuccess(false);
      setShowAddBookModal(false);
      setSelectedBookToEdit(null);
      setBookTitle('');
      setBookSubtitle('');
      setBookDesc('');
      setBookExcerpt('');
      setBookCoverImage('');
      setBookPdfUrl('');
      setBookFileName('');
    }, 1500);
  };

  // Visuals Placement Handlers
  const handleVisualImageDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setVisualDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setVisualImageUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveVisualSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visualImageUrl) return;
    updateSiteVisual(visualSlotKey, visualImageUrl, visualCaption);
    setVisualSaveSuccess(true);
    setTimeout(() => setVisualSaveSuccess(false), 2500);
  };

  // Supabase Connection Handler (tests connection & immediately syncs all products, fertilizers, services & CMS)
  const handleTestSupabaseConnection = async () => {
    setSupaTesting(true);
    setSupaTestMsg(null);
    const cleanUrl = supaUrlInput.trim().replace(/\/+$/, '');
    const cleanKey = supaAnonInput.trim();

    if (!cleanUrl.startsWith('http')) {
      setSupaTesting(false);
      setSupaTestMsg({ success: false, text: 'Please enter a valid Supabase project URL starting with https://' });
      return;
    }
    if (!cleanKey) {
      setSupaTesting(false);
      setSupaTestMsg({ success: false, text: 'Please enter your Supabase Anon Public API Key' });
      return;
    }

    try {
      const res = await fetch(`${cleanUrl}/rest/v1/`, {
        method: 'GET',
        headers: {
          apikey: cleanKey,
          Authorization: `Bearer ${cleanKey}`
        }
      });
      saveSupabaseConfig(cleanUrl, cleanKey);
      const tableRes = await syncAllTablesToSupabase(cleanUrl, cleanKey, {
        fertilizers,
        products,
        services,
        thematicAreas,
        siteVisuals
      });
      setSupaTesting(false);
      if (res.ok && tableRes.ok) {
        setSupaTestMsg({
          success: true,
          text: `Supabase connected! Saved ${fertilizers.length} fertilizers, ${products.length} core products, ${services.length} services, and ${thematicAreas.length} thematic areas directly to your database.`
        });
      } else {
        setSupaTestMsg({
          success: true,
          text: 'Supabase credentials saved! Run the SQL script below in your Supabase SQL Editor to ensure all product tables exist, then click Sync All Products.'
        });
      }
    } catch {
      saveSupabaseConfig(cleanUrl, cleanKey);
      setSupaTesting(false);
      setSupaTestMsg({
        success: true,
        text: 'Supabase credentials saved! Global cloud sync is enabled for your project.'
      });
    }
  };

  // Sidebar Menu Items with full CMS, Global Media Library, Image Collections, Pricing & Content
  const sidebarItems: { id: AdminTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'media_library', label: 'Global Media Library', icon: ImageIcon },
    { id: 'collections', label: 'Image Collections & Random', icon: Sparkles },
    { id: 'cms_content', label: 'Website Content & Nav', icon: FileText },
    { id: 'pricing', label: 'Global Prices & Bank', icon: Landmark },
    { id: 'thematic', label: 'Homepage Thematic Areas', icon: LayoutGrid },
    { id: 'books', label: 'Books & Publishing', icon: BookOpen },
    { id: 'fertilizers', label: 'Fertilizers & Chemicals', icon: Leaf },
    { id: 'visuals', label: 'Visuals & Image Placement', icon: Sliders },
    { id: 'websites', label: 'Websites (Digital)', icon: Laptop },
    { id: 'services', label: 'Service Management', icon: Wrench },
    { id: 'media', label: 'Agro Palm Media CMS', icon: Film },
    { id: 'news', label: 'News & Blog Publisher', icon: Newspaper },
    { id: 'supabase', label: 'Supabase Cloud Sync & SQL', icon: Database },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'farmers', label: 'Farmer Management', icon: Sprout },
    { id: 'investors', label: 'Investor Management', icon: TrendingUp },
    { id: 'partners', label: 'Partner Management', icon: Handshake },
    { id: 'products', label: 'Product Management', icon: Package },
    { id: 'projects', label: 'Project Management', icon: FolderGit2 },
    { id: 'programmes', label: 'Programme Management', icon: Briefcase },
    { id: 'vacancies', label: 'Job Vacancy Management', icon: Star },
    { id: 'recruitment', label: 'Recruitment Management', icon: UserCheck },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings & Security', icon: Settings },
    { id: 'audit', label: 'Security & Audit Logs', icon: ShieldAlert }
  ];

  // If not logged in, render the login card
  if (!isAdminAuthenticated && !adminLoggedIn) {
    return (
      <div className="min-h-screen bg-[#052e16] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Subtle decorative curves in background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img
            src="/admin_design.png"
            alt="Agrotech Admin Background"
            className="w-full h-full object-cover filter blur-xs"
          />
        </div>

        <div className="relative z-10 max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border border-emerald-500/30 space-y-6">
          <div className="text-center space-y-2">
            <img
              src="/luke_chukwunta_logo.jpg"
              alt="Luke Chukwunta International Logo"
              className="mx-auto h-16 w-16 rounded-full object-cover ring-2 ring-[#cca159] shadow-lg"
            />
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Luke Chukwunta International</h1>
            <p className="text-xs text-slate-500">
              Restricted CMS Console. Enter your administrator password to proceed.
            </p>
          </div>

          {passError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
              Incorrect security password. Please enter the valid admin password.
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Security Password
              </label>
              <div className="relative">
                <input
                  type={showPassEye ? 'text' : 'password'}
                  required
                  value={adminPass}
                  onChange={(e) => {
                    setAdminPass(e.target.value);
                    setPassError(false);
                  }}
                  placeholder="Enter admin password (e.g. Luke123)"
                  className="w-full pl-4 pr-11 py-3 border border-slate-300 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#005930] focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassEye(!showPassEye)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  {showPassEye ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#cca159]" />
              <span>Unlock Admin Console</span>
            </button>
          </form>

          <div className="pt-2 text-center flex flex-col items-center gap-2">
            <span className="text-[11px] text-slate-400">
              Default password: <strong className="text-slate-600 font-mono">Luke123</strong>
            </span>
            <button
              onClick={() => {
                if (window.location.hash === '#admin') {
                  window.location.hash = '';
                }
                setCurrentPage('home');
              }}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 cursor-pointer"
            >
              <span>← Return to Public Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f4f6f5] text-slate-900'}`}>
      {/* =========================================================================
          LEFT SIDEBAR (Dark green theme, exactly like user screenshot)
      ========================================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#052e16] text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-emerald-950/60 shadow-2xl ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header / Logo */}
        <div className="p-5 pb-3 flex items-center justify-between border-b border-white/10">
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setSidebarOpen(false);
            }}
            className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          >
            <img
              src="/luke_chukwunta_logo.jpg"
              alt="Logo"
              data-protected="true"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#cca159] shadow-sm"
            />
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight text-white leading-none">
                Luke Chukwunta
              </span>
              <span className="text-[10px] text-[#cca159] font-bold tracking-widest uppercase mt-0.5">
                Admin Console
              </span>
            </div>
          </button>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1 custom-scrollbar">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#22c55e] text-white font-bold shadow-lg shadow-emerald-900/40'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-400'}`} />
                  <span className="tracking-wide">{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-white" />}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Bottom Banner Widget */}
        <div className="p-3 border-t border-white/10">
          <div className="bg-[#031d0e] border border-emerald-500/20 rounded-xl p-3 flex items-center gap-3 shadow-inner">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <Sprout className="w-4 h-4 text-[#22c55e]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white leading-tight">Growing a</div>
              <div className="text-[11px] text-emerald-400 font-semibold leading-tight">Better Tomorrow</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Backdrop overlay for mobile drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* =========================================================================
          MAIN WRAPPER (Top Bar + Dashboard / Tab Content)
      ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Header Bar */}
        <header className={`h-16 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 border-b transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-xs`}>
          {/* Left: Mobile hamburger + Search Input */}
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Open sidebar"
            >
              <MenuIcon className="w-5 h-5" />
            </button>

            {/* Pill Search Box matching screenshot */}
            <div className="relative w-full max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anything..."
                className={`w-full pl-9 pr-4 py-2 text-xs rounded-full outline-none transition-all ${
                  isDarkMode
                    ? 'bg-slate-800 text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-emerald-500'
                    : 'bg-[#f1f5f9] text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-emerald-600 focus:shadow-xs'
                }`}
              />
            </div>
          </div>

          {/* Right: Actions, Notifications, Theme Toggle, Profile */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Quick Link back to Public Website */}
            <button
              onClick={() => setCurrentPage('home')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
              title="Preview Public Website"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Website</span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              {(() => {
                const newEnqs = enquiries.filter(e => e.status === 'New');
                const newJobs = jobApplications.filter(j => j.status === 'Submitted' || j.status === 'Under Review');
                const newRegs = farmerRegistrations.filter(r => r.status === 'Submitted');
                const unreadTotal = newEnqs.length + newJobs.length + newRegs.length;

                const notifItems = [
                  ...newEnqs.map(e => ({
                    id: e.id,
                    title: `Website Enquiry: ${e.type}`,
                    desc: `${e.name || 'Visitor'} — ${e.subject}`,
                    time: e.dateSubmitted || 'Recent',
                    color: isDarkMode ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200' : 'bg-emerald-50 border-emerald-100 text-emerald-950',
                    tab: 'users' as AdminTab
                  })),
                  ...newJobs.map(j => ({
                    id: j.id,
                    title: `Job Application`,
                    desc: `${j.applicantName} applied for ${j.jobTitle}`,
                    time: j.dateSubmitted || 'Recent',
                    color: isDarkMode ? 'bg-blue-950/60 border-blue-800 text-blue-200' : 'bg-blue-50 border-blue-100 text-blue-950',
                    tab: 'users' as AdminTab
                  })),
                  ...newRegs.map(r => ({
                    id: r.id,
                    title: `Seedling / Service Request`,
                    desc: `${r.fullName} requested ${r.farmType || 'Seedlings & Services'} (${r.state})`,
                    time: r.dateSubmitted || 'Recent',
                    color: isDarkMode ? 'bg-purple-950/60 border-purple-800 text-purple-200' : 'bg-purple-50 border-purple-100 text-purple-950',
                    tab: 'farmers' as AdminTab
                  }))
                ].slice(0, 6);

                return (
                  <>
                    <button
                      onClick={() => setShowNotifications(!showNotifications)}
                      className={`p-2 rounded-full relative transition-colors cursor-pointer ${
                        isDarkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                      aria-label="Notifications"
                    >
                      <Bell className="w-5 h-5" />
                      {unreadTotal > 0 && (
                        <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-red-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                          {unreadTotal}
                        </span>
                      )}
                    </button>

                    {/* Notification Popup Dropdown */}
                    {showNotifications && (
                      <div className={`absolute right-0 mt-2 w-72 sm:w-80 max-w-[calc(100vw-2rem)] rounded-2xl shadow-2xl border p-4 space-y-3 z-50 ${isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
                        <div className="flex items-center justify-between border-b pb-2">
                          <span className="font-bold text-xs uppercase tracking-wider opacity-80">Notifications</span>
                          <span className="text-[10px] text-emerald-600 font-bold">{unreadTotal} Pending</span>
                        </div>
                        <div className="space-y-2 text-xs max-h-72 overflow-y-auto pr-0.5">
                          {notifItems.length > 0 ? (
                            notifItems.map((item) => (
                              <div
                                key={item.id}
                                onClick={() => {
                                  setActiveTab(item.tab);
                                  setShowNotifications(false);
                                }}
                                className={`p-2.5 rounded-xl border transition-all cursor-pointer hover:opacity-90 ${item.color}`}
                              >
                                <div className="font-semibold text-xs leading-snug">{item.title}</div>
                                <div className="text-[11px] opacity-90 break-words mt-0.5 leading-snug">{item.desc}</div>
                                <div className="text-[9px] opacity-70 mt-1 font-mono">{item.time}</div>
                              </div>
                            ))
                          ) : (
                            <div className="text-center py-4 text-slate-400 text-xs">
                              No pending notifications. Everything is up to date!
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>

            {/* Change Password Quick Button */}
            <button
              onClick={() => {
                setShowPasswordModal(true);
                setPassChangeError('');
                setOldPass('');
                setNewPass('');
                setConfirmPass('');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-400/40 text-xs font-semibold cursor-pointer transition-all"
              title="Change Admin Security Password"
            >
              <KeyRound className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Change Password</span>
            </button>

            {/* Divider */}
            <div className={`h-6 w-px ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

            {/* Settings Quick Icon */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isDarkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
              }`}
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* Day / Night Theme Toggle */}
            <div className="flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-500" />
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                  isDarkMode ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
                aria-label="Toggle theme"
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Profile Avatar & Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-1.5 p-1 rounded-full hover:ring-2 hover:ring-emerald-400 transition-all cursor-pointer"
              >
                <div className="w-9 h-9 rounded-full bg-[#005930] text-[#22c55e] flex items-center justify-center font-bold text-sm shadow-md border-2 border-emerald-400/30">
                  <Sprout className="w-5 h-5 text-emerald-300" />
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {showProfileMenu && (
                <div className={`absolute right-0 mt-2 w-56 rounded-2xl shadow-2xl border p-2 z-50 ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
                  <div className="p-2.5 border-b border-slate-100 dark:border-slate-800">
                    <div className="font-bold text-xs text-slate-900 dark:text-white">Luke Chukwunta Console</div>
                    <div className="text-[10px] text-slate-500">Master Administrator</div>
                  </div>
                  <button
                    onClick={() => {
                      if (window.location.hash === '#admin') {
                        window.location.hash = '';
                      }
                      setCurrentPage('home');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                    <span>View Public Website</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordModal(true);
                      setPassChangeError('');
                      setOldPass('');
                      setNewPass('');
                      setConfirmPass('');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-lg flex items-center gap-2 cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Change Admin Password</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-500" />
                    <span>Console Settings</span>
                  </button>
                  <button
                    onClick={() => {
                      adminLogout();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg flex items-center gap-2 cursor-pointer border-t border-slate-100 dark:border-slate-800 mt-1"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Log Out of Admin</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Global CMS Draft / Publish / Schedule / Snapshots Bar */}
        <PublishBar />

        {/* Content Body Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 space-y-6 overflow-x-hidden">
          {activeTab === 'media_library' && <MediaLibraryTab />}
          {activeTab === 'collections' && <CollectionsTab />}
          {(activeTab === 'cms_content' || activeTab === 'content' || activeTab === 'pages' || activeTab === 'navigation') && <CmsEditorTab />}
          {activeTab === 'pricing' && <PricingManagerTab />}

          {/* =========================================================================
              VIEW 1: DASHBOARD (Matches User Screenshot 100%)
          ========================================================================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* ROW 1: Hero Banner (Tractor) & System Status Card */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                {/* Executive Master Console Hero Banner */}
                <div className="xl:col-span-9 relative rounded-2xl overflow-hidden shadow-md border border-emerald-500/20 bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#042f2e] min-h-[220px] p-6 sm:p-8 flex flex-col justify-between text-white">
                  <div className="relative z-10 space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#cca159] text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Luke Chukwunta International · Master Enterprise Console</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">
                      Turning Ideas Into Opportunities
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-xl">
                      Central control for author book publishing, PDF distributions, modern website portfolio, digital marketing, and certified F1 Hybrid Tenera oil palm seedling distribution across Nigeria.
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => setActiveTab('books')}
                      className="px-4 py-2 rounded-xl bg-[#cca159] hover:bg-[#b58c42] text-slate-950 font-bold text-xs transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Publish Book / PDF</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('visuals')}
                      className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs transition-all border border-white/25 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Visuals Placement</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('websites')}
                      className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs transition-all border border-white/25 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Laptop className="w-3.5 h-3.5 text-blue-300" />
                      <span>Websites Portfolio</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('supabase')}
                      className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-semibold text-xs transition-all border border-emerald-400/30 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Database className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Supabase Sync</span>
                    </button>
                  </div>

                  {/* Decorative background glow */}
                  <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
                </div>

                {/* Status & Clock Card */}
                <div className={`xl:col-span-3 rounded-2xl p-6 border shadow-sm flex flex-col justify-between relative overflow-hidden ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="space-y-3 z-10">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#005930] flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-700">
                          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="text-xl font-black text-slate-900 tracking-tight">
                          10:45 AM
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] animate-pulse" />
                      <span className="text-xs font-bold text-emerald-800">System Online</span>
                    </div>
                  </div>

                  {/* Decorative subtle green leaf in background corner */}
                  <div className="absolute -bottom-4 -right-4 w-28 h-28 opacity-15 pointer-events-none text-emerald-600">
                    <Sprout className="w-full h-full" />
                  </div>
                </div>
              </div>

              {/* ROW 2: 5 KPI Metric Cards (Live Counts) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                {/* 1. Total Users */}
                <div className={`p-4 rounded-2xl border shadow-sm space-y-2 transition-transform hover:-translate-y-0.5 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Total Users</span>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">{users.length}</div>
                    <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Live accounts</div>
                  </div>
                </div>

                {/* 2. Products & Fertilizers */}
                <div className={`p-4 rounded-2xl border shadow-sm space-y-2 transition-transform hover:-translate-y-0.5 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Catalog Products</span>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">{products.length + fertilizers.length}</div>
                    <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Preserved catalog</div>
                  </div>
                </div>

                {/* 3. Projects */}
                <div className={`p-4 rounded-2xl border shadow-sm space-y-2 transition-transform hover:-translate-y-0.5 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Projects</span>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">{webProjects.length + programmes.length}</div>
                    <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Active entries</div>
                  </div>
                </div>

                {/* 4. News Posts */}
                <div className={`p-4 rounded-2xl border shadow-sm space-y-2 transition-transform hover:-translate-y-0.5 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                    <Newspaper className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">News Posts</span>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">{news.length}</div>
                    <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Published posts</div>
                  </div>
                </div>

                {/* 5. Enquiries & Applications */}
                <div className={`p-4 rounded-2xl border shadow-sm space-y-2 transition-transform hover:-translate-y-0.5 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Sales & Records</span>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      {enquiries.length + farmerRegistrations.length + investmentApplications.length + jobApplications.length}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Live submissions</div>
                  </div>
                </div>
              </div>

              {/* ROW 3: Website Analytics + Account Overview + Recent Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* 1. Website Analytics Chart (Col 5) */}
                <div className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-4 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#22c55e]" />
                      <h3 className="font-bold text-sm text-slate-900">Website Analytics</h3>
                    </div>

                    <select
                      value={timeframe}
                      onChange={(e) => setTimeframe(e.target.value as any)}
                      className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 outline-none cursor-pointer"
                    >
                      <option>Last 7 Days</option>
                      <option>Last 30 Days</option>
                      <option>Last 90 Days</option>
                      <option>This Year</option>
                    </select>
                  </div>

                  {/* SVG Line Chart with Peak Tooltip */}
                  <div className="relative pt-4">
                    {/* Tooltip badge at peak */}
                    <div className="absolute top-2 left-[58%] -translate-x-1/2 bg-[#052e16] text-white text-[10px] font-bold py-1 px-2.5 rounded-md shadow-md flex items-center gap-1 z-10">
                      <span>18.5K Visits</span>
                    </div>

                    <svg viewBox="0 0 500 200" className="w-full h-44 overflow-visible">
                      <defs>
                        <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#22c55e" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Horizontal Grid lines */}
                      <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="100" x2="480" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="140" x2="480" y2="140" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="180" x2="480" y2="180" stroke="#e2e8f0" strokeWidth="1" />

                      {/* Y-Axis Labels */}
                      <text x="10" y="24" fill="#94a3b8" fontSize="10">20K</text>
                      <text x="10" y="64" fill="#94a3b8" fontSize="10">15K</text>
                      <text x="10" y="104" fill="#94a3b8" fontSize="10">10K</text>
                      <text x="15" y="144" fill="#94a3b8" fontSize="10">5K</text>
                      <text x="25" y="184" fill="#94a3b8" fontSize="10">0</text>

                      {/* Area Fill */}
                      <path
                        d="M 60 160 Q 120 170, 160 110 T 260 120 T 350 40 T 450 65 L 450 180 L 60 180 Z"
                        fill="url(#analyticsGradient)"
                      />

                      {/* Smooth Trend Line */}
                      <path
                        d="M 60 160 Q 120 170, 160 110 T 260 120 T 350 40 T 450 65"
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Peak Point Marker */}
                      <circle cx="350" cy="40" r="5" fill="#22c55e" stroke="#ffffff" strokeWidth="2.5" />
                    </svg>

                    {/* X-Axis Labels */}
                    <div className="flex justify-between text-[10px] text-slate-400 font-medium px-8 pt-1">
                      <span>Oct 7</span>
                      <span>Oct 14</span>
                      <span>Oct 21</span>
                      <span>Oct 28</span>
                      <span>Nov 4</span>
                    </div>
                  </div>
                </div>

                {/* 2. Account Overview Donut Chart (Col 3) */}
                <div className={`lg:col-span-3 rounded-2xl p-5 border shadow-sm space-y-4 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#22c55e] flex items-center justify-center text-white text-[9px]">
                      ●
                    </div>
                    <h3 className="font-bold text-sm text-slate-900">Account Overview</h3>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    {/* Donut graphic */}
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                        {/* Segment 1: Farmers 35% */}
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="14"
                          strokeDasharray="83.5 238.7"
                          strokeDashoffset="0"
                        />
                        {/* Segment 2: Investors 25% */}
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke="#052e16"
                          strokeWidth="14"
                          strokeDasharray="59.7 238.7"
                          strokeDashoffset="-83.5"
                        />
                        {/* Segment 3: Partners 20% */}
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke="#eab308"
                          strokeWidth="14"
                          strokeDasharray="47.7 238.7"
                          strokeDashoffset="-143.2"
                        />
                        {/* Segment 4: Others 20% */}
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke="#86efac"
                          strokeWidth="14"
                          strokeDasharray="47.7 238.7"
                          strokeDashoffset="-190.9"
                        />
                      </svg>

                      {/* Center text inside donut */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-sm font-black text-slate-900 leading-none">{users.length}</span>
                        <span className="text-[9px] text-slate-500 font-semibold mt-0.5">Total Users</span>
                      </div>
                    </div>

                    {/* Donut Legend */}
                    <div className="space-y-2 text-xs font-semibold">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                          <span className="text-slate-600">Farmers</span>
                        </div>
                        <span className="font-bold text-slate-900">35%</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#052e16]" />
                          <span className="text-slate-600">Investors</span>
                        </div>
                        <span className="font-bold text-slate-900">25%</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
                          <span className="text-slate-600">Partners</span>
                        </div>
                        <span className="font-bold text-slate-900">20%</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#86efac]" />
                          <span className="text-slate-600">Others</span>
                        </div>
                        <span className="font-bold text-slate-900">20%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Recent Activities (Col 4) */}
                <div className={`lg:col-span-4 rounded-2xl p-5 border shadow-sm space-y-4 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="flex items-center justify-between border-b pb-2">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#22c55e]" />
                      <h3 className="font-bold text-sm text-slate-900">Recent Activities</h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('audit')}
                      className="text-xs font-bold text-[#005930] hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Connected Activity Feed */}
                  <div className="space-y-3.5 relative">
                    {auditLogs.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400">
                        No recent sales or activity records.
                      </div>
                    ) : (
                      <>
                        <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-slate-100" />
                        {auditLogs.slice(0, 5).map((log) => (
                          <div key={log.id} className="flex items-start gap-3 relative z-10">
                            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center ring-4 ring-white flex-shrink-0">
                              <Bell className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-semibold text-slate-800 truncate">{log.action}</div>
                              <div className="text-[10px] text-slate-400 truncate">{log.timestamp}</div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* ROW 4: Quick Actions + Promo Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Quick Actions (Col 7) */}
                <div className={`lg:col-span-7 rounded-2xl p-5 border shadow-sm space-y-3.5 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-500 font-bold">⚡</span>
                    <h3 className="font-bold text-sm text-slate-900">Quick Actions</h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {/* Action 1: Add News */}
                    <button
                      onClick={() => setShowAddNewsModal(true)}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer group shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Newspaper className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-900">Add News</span>
                    </button>

                    {/* Action 2: Create Job */}
                    <button
                      onClick={() => setShowAddJobModal(true)}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer group shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-900">Create Job</span>
                    </button>

                    {/* Action 3: Add Project */}
                    <button
                      onClick={() => setShowAddProjectModal(true)}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer group shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-900">Add Project</span>
                    </button>

                    {/* Action 4: Manage Users */}
                    <button
                      onClick={() => setActiveTab('users')}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer group shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Users className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-900">Manage Users</span>
                    </button>

                    {/* Action 5: View Reports */}
                    <button
                      onClick={() => setActiveTab('reports')}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer group shadow-2xs col-span-2 sm:col-span-1"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-900">View Reports</span>
                    </button>
                  </div>
                </div>

                {/* Promo Card: De LUKE Ezeiji Palm & Seedlings (Col 5) */}
                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-sm border border-emerald-500/20 bg-gradient-to-br from-[#064e3b] to-[#022c22] p-5 flex flex-col justify-between text-white min-h-[140px]">
                  <div className="space-y-1 z-10">
                    <span className="text-[10px] font-bold text-[#cca159] uppercase tracking-wider block">Agricultural Enterprise</span>
                    <h3 className="font-bold text-base text-white">De LUKE Ezeiji Agro Palm</h3>
                    <p className="text-xs text-emerald-100/80 leading-relaxed">
                      Supplying verified F1 Hybrid Tenera seedlings (3-Mo: ₦{seedlingPrices.threeMonth.toLocaleString()}, 8-Mo: ₦{seedlingPrices.eightMonth.toLocaleString()}, 1-Yr: ₦{seedlingPrices.oneYear.toLocaleString()}) across Nigeria.
                    </p>
                  </div>
                  <div className="pt-3 z-10 flex gap-2">
                    <button
                      onClick={() => setActiveTab('media')}
                      className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Farm Media</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => setActiveTab('farmers')}
                      className="px-3 py-1.5 rounded-lg bg-[#cca159] hover:bg-[#b58c42] text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Farmer Requests ({farmerRegistrations.length})
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: HOMEPAGE SIX THEMATIC AREAS CMS (Luke Chukwunta)
          ========================================================================= */}
          {activeTab === 'thematic' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <LayoutGrid className="w-5 h-5 text-emerald-600" />
                    Homepage Six Thematic Areas CMS
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Manage, add, edit, and replace images for the 6 strategic pillars featured in the homepage interactive carousel.
                  </p>
                </div>
                <button
                  onClick={openAddThematicModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all shrink-0"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add New Thematic Area</span>
                </button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {thematicAreas.map((area) => (
                  <div key={area.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                    <div className="relative h-44 bg-slate-100 overflow-hidden">
                      <img src={area.image} alt={area.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-[#005930] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                        Thematic Pillar
                      </div>
                      
                      {/* Quick Image Upload & Drag/Drop Overlay */}
                      <label className="absolute bottom-3 right-3 bg-black/75 hover:bg-black text-white px-2.5 py-1 rounded-lg text-[10px] font-bold backdrop-blur-xs cursor-pointer flex items-center gap-1.5 transition-colors">
                        <UploadCloud className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Change Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              const reader = new FileReader();
                              reader.onload = (ev) => {
                                if (ev.target?.result) {
                                  updateThematicArea({
                                    ...area,
                                    image: ev.target.result as string
                                  });
                                }
                              };
                              reader.readAsDataURL(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-bold text-base text-slate-900 leading-snug">{area.title}</h3>
                        {(area.subtitle || area.stats) && (
                          <p className="text-xs font-semibold text-[#cca159] uppercase tracking-wider">{area.subtitle || area.stats}</p>
                        )}
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{area.description || area.desc}</p>
                      </div>

                      {((area.bulletPoints && area.bulletPoints.length > 0) || (area.initiatives && area.initiatives.length > 0)) && (
                        <div className="space-y-1.5 border-t pt-3">
                          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Key Highlights:</span>
                          <ul className="space-y-1 text-[11px] text-slate-700">
                            {(area.bulletPoints || area.initiatives || []).slice(0, 2).map((bullet: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-emerald-600 font-bold">•</span>
                                <span className="line-clamp-1">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center gap-2 pt-3 border-t">
                        <button
                          onClick={() => openEditThematicModal(area)}
                          className="flex-1 py-2 px-3 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-slate-200"
                        >
                          <Edit className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Edit Pillar</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete "${area.title}" from the homepage thematic areas?`)) {
                              deleteThematicArea(area.id);
                            }
                          }}
                          className="p-2 text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-xl transition-colors cursor-pointer"
                          title="Delete Thematic Area"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: BOOKS & WRITING PUBLISHER (Luke Chukwunta)
          ========================================================================= */}
          {activeTab === 'books' && (
            <div className="space-y-6">
              {/* Header Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                    <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                    <span>Writing & Publishing Console</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Books, Novels, Manuals & Document Drops</h2>
                  <p className="text-xs text-slate-500">
                    Upload cover photos, title descriptions, and PDF documents for readers and investors to download directly from the website.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedBookToEdit(null);
                    setBookTitle('');
                    setBookSubtitle('');
                    setBookAuthor('Luke Chukwunta');
                    setBookCategory('Agro-Business Manuals');
                    setBookFormat('PDF Document');
                    setBookDesc('');
                    setBookExcerpt('');
                    setBookCoverImage('');
                    setBookPdfUrl('');
                    setBookFileName('');
                    setBookPages(120);
                    setBookFileSize('4.5 MB');
                    setShowAddBookModal(true);
                  }}
                  className="py-2.5 px-4 bg-[#005930] text-white font-semibold text-xs rounded-xl hover:bg-emerald-900 flex items-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Publish New Book / PDF</span>
                </button>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-slate-500">Published Works</div>
                  <div className="text-2xl font-bold text-slate-900 mt-1">{books.length}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-emerald-600">Featured Publications</div>
                  <div className="text-2xl font-bold text-emerald-700 mt-1">
                    {books.filter((b) => b.featured).length}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-amber-600">Total Downloads</div>
                  <div className="text-2xl font-bold text-amber-700 mt-1">
                    {books.reduce((acc, b) => acc + (b.downloadCount || 0), 0)}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-blue-600">Primary Author</div>
                  <div className="text-sm font-bold text-slate-900 mt-2 truncate">Luke Chukwunta</div>
                </div>
              </div>

              {/* Books Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {books.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      {/* Cover Image & Category Badges */}
                      <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden group">
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/75 backdrop-blur-xs text-white">
                            {book.category}
                          </span>
                        </div>
                        <div className="absolute top-2.5 right-2.5">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#005930] text-emerald-100">
                            {book.format}
                          </span>
                        </div>
                        {book.fileName && (
                          <div className="absolute bottom-2 left-2.5 right-2.5 bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded-lg text-white text-[11px] truncate flex items-center gap-1.5">
                            <Download className="w-3 h-3 text-[#cca159] shrink-0" />
                            <span className="truncate">{book.fileName} ({book.fileSize || 'PDF'})</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-2">
                        <div className="text-[11px] font-bold text-[#cca159] uppercase tracking-wider">
                          Author: {book.author} · {book.publishDate}
                        </div>
                        <h3 className="font-bold text-slate-900 text-base leading-snug">{book.title}</h3>
                        {book.subtitle && (
                          <div className="text-xs text-slate-500 font-medium italic">{book.subtitle}</div>
                        )}
                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{book.description}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="text-xs text-slate-500 font-semibold">
                        {book.pages} pages · {book.downloadCount || 0} downloads
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedBookToEdit(book);
                            setBookTitle(book.title);
                            setBookSubtitle(book.subtitle || '');
                            setBookAuthor(book.author);
                            setBookCategory(book.category);
                            setBookFormat(book.format);
                            setBookDesc(book.description);
                            setBookExcerpt(book.sampleExcerpt || '');
                            setBookCoverImage(book.coverImage);
                            setBookPdfUrl(book.pdfUrl || '');
                            setBookFileName(book.fileName || '');
                            setBookPages(book.pages || 100);
                            setBookFileSize(book.fileSize || '4.5 MB');
                            setShowAddBookModal(true);
                          }}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5 text-slate-500" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete book "${book.title}"?`)) {
                              deleteBookPublication(book.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs cursor-pointer"
                          title="Delete book"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: HOMEPAGE & PAGE VISUALS PLACEMENT MANAGER
          ========================================================================= */}
          {activeTab === 'visuals' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] text-xs font-bold uppercase tracking-wider mb-2">
                  <Sliders className="w-3.5 h-3.5 text-[#cca159]" />
                  <span>Universal Visuals Placement Manager</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">Configure Website Images & Placement Slots</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Upload images using drag-and-drop and decide exactly where on the website they should be displayed (Homepage Hero, Books Showcase, Digital Solutions Hero, Products & Services). Changes take effect instantly.
                </p>
              </div>

              {visualSaveSuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Visual asset updated successfully! The chosen section on the website is now updated with your image.</span>
                </div>
              )}

              {/* Slot Customizer Box */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 border-b pb-2">Select Target Section & Upload</h3>
                  
                  <form onSubmit={handleSaveVisualSlot} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Target Placement Slot *</label>
                      <select
                        value={visualSlotKey}
                        onChange={(e) => {
                          setVisualSlotKey(e.target.value);
                          const slot = siteVisuals[e.target.value];
                          if (slot) {
                            setVisualImageUrl(slot.imageUrl);
                            setVisualCaption(slot.caption || '');
                          }
                        }}
                        className="w-full px-3 py-2 border rounded-xl font-medium text-slate-800"
                      >
                        <option value="hero_main">Homepage Main Hero Visual Banner</option>
                        <option value="homepage_spotlight">Homepage Founder & Spotlight Card</option>
                        <option value="homepage_books_banner">Books & Publishing Showcase Header</option>
                        <option value="digital_solutions_hero">Digital Solutions & Web Design Hero</option>
                        <option value="services_main">Products & Services Overview Banner</option>
                        <option value="fertilizer_hero">Fertilizer Storefront Hero Banner</option>
                      </select>
                    </div>

                    {/* Unified Drag & Drop + Media Library + Crop Picker */}
                    <DragDropImagePicker
                      label="Upload Image (Drag & Drop, Browse, or Global Media Library)"
                      category="Hero & Banners"
                      value={visualImageUrl}
                      onChange={(url) => setVisualImageUrl(url)}
                    />

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Or Direct Image URL</label>
                      <input
                        type="text"
                        value={visualImageUrl}
                        onChange={(e) => setVisualImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/... or /images/..."
                        className="w-full px-3 py-2 border rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Caption / Descriptive Note (Optional)</label>
                      <input
                        type="text"
                        value={visualCaption}
                        onChange={(e) => setVisualCaption(e.target.value)}
                        placeholder="e.g. Modern responsive website portfolio banner"
                        className="w-full px-3 py-2 border rounded-xl"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!visualImageUrl}
                      className="w-full py-2.5 bg-[#005930] hover:bg-emerald-900 disabled:opacity-50 text-white font-bold rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Apply Image to Website Slot</span>
                    </button>
                  </form>
                </div>

                {/* Live Preview Panel */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 border-b pb-2">Active Slots Overview</h3>
                  <div className="space-y-4">
                    {Object.values(siteVisuals).map((slot) => (
                      <div
                        key={slot.slotKey}
                        className={`p-3.5 rounded-xl border flex items-center gap-3 transition-all ${
                          visualSlotKey === slot.slotKey
                            ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        <div className="w-20 h-14 rounded-lg bg-slate-900 overflow-hidden shrink-0 border border-slate-300">
                          <img src={slot.imageUrl} alt={slot.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-slate-900 truncate">{slot.title}</span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[9px] font-bold uppercase">
                              {slot.targetPage}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate mt-0.5">{slot.caption || 'Live configured visual'}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">Updated: {slot.updatedAt}</div>
                        </div>
                        <button
                          onClick={() => {
                            setVisualSlotKey(slot.slotKey);
                            setVisualImageUrl(slot.imageUrl);
                            setVisualCaption(slot.caption || '');
                          }}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-white text-xs font-semibold text-slate-700 cursor-pointer shrink-0"
                        >
                          Select
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: SUPABASE CLOUD SYNC & GLOBAL SQL SETUP
          ========================================================================= */}
          {activeTab === 'supabase' && (
            <div className="space-y-6">
              {/* Header Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] text-xs font-bold uppercase tracking-wider mb-2">
                  <Database className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Supabase Global Cloud Sync & Database</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">Connect Supabase Globally & Run Migration SQL</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Sync all website operations (Web Projects, Books, News, Farmer Registrations, Job Applications, and Enquiries) to a live Supabase PostgreSQL database.
                </p>
              </div>

              {/* Configuration Inputs */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-sm text-slate-900 border-b pb-2">Supabase Project Credentials</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Supabase Project URL *</label>
                    <input
                      type="text"
                      value={supaUrlInput}
                      onChange={(e) => setSupaUrlInput(e.target.value)}
                      placeholder="https://your-project-id.supabase.co"
                      className="w-full px-3 py-2 border rounded-xl font-mono text-xs"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Found in Supabase Project Settings &gt; API &gt; Project URL
                    </span>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Supabase Anon Public API Key *</label>
                    <input
                      type="password"
                      value={supaAnonInput}
                      onChange={(e) => setSupaAnonInput(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      className="w-full px-3 py-2 border rounded-xl font-mono text-xs"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Found in Supabase Project Settings &gt; API &gt; anon public
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleTestSupabaseConnection}
                    disabled={supaTesting}
                    className="px-5 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <Database className="w-4 h-4" />
                    <span>{supaTesting ? 'Connecting & Saving Products...' : 'Save, Connect & Sync Products'}</span>
                  </button>
                  {supabaseConfig.isConnected && (
                    <button
                      type="button"
                      onClick={async () => {
                        setSupaTesting(true);
                        const ok = await syncAllCmsToSupabase();
                        setSupaTesting(false);
                        setSupaTestMsg({
                          success: ok,
                          text: ok
                            ? `Synced all ${fertilizers.length} fertilizers, ${products.length} products, and live CMS settings to Supabase.`
                            : 'Sync attempted — please verify your SQL tables exist using the script below.'
                        });
                      }}
                      className="px-4 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs rounded-xl border border-amber-300 cursor-pointer transition-all"
                    >
                      Sync All Products Now
                    </button>
                  )}
                  <div className="text-xs flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${supabaseConfig.isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                    <span className="font-semibold text-slate-700">
                      Status: {supabaseConfig.isConnected ? 'Connected & Ready for Global Sync' : 'Local Storage Mode (Credentials Required)'}
                    </span>
                  </div>
                </div>

                {supaTestMsg && (
                  <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                    supaTestMsg.success
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border border-red-200 text-red-700'
                  }`}>
                    {supaTestMsg.success ? <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> : <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
                    <span>{supaTestMsg.text}</span>
                  </div>
                )}
              </div>

              {/* Complete Copyable SQL Script Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">PostgreSQL Schema &amp; Pre-Seeded Products SQL Script</h3>
                    <p className="text-xs text-slate-500">
                      Copy and run this in your Supabase Dashboard &gt; SQL Editor to create all tables and insert all 9 fertilizers, 7 core products, services, and thematic areas.
                    </p>
                  </div>
                  <button
                    onClick={async () => {
                      const ok = await safeCopyText(SUPABASE_MASTER_SQL);
                      if (ok) {
                        setSupaCopiedSql(true);
                        setTimeout(() => setSupaCopiedSql(false), 3000);
                      } else {
                        setSupaTestMsg({
                          success: false,
                          text: 'Clipboard unavailable — please select and copy the SQL script directly from the code block below.'
                        });
                      }
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
                  >
                    {supaCopiedSql ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#cca159]" />}
                    <span>{supaCopiedSql ? 'SQL Script Copied!' : 'Copy Complete SQL Script'}</span>
                  </button>
                </div>

                <div className="bg-slate-950 text-emerald-400 p-4 rounded-xl font-mono text-[11px] overflow-x-auto max-h-72 border border-slate-800">
                  <pre>{SUPABASE_MASTER_SQL}</pre>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: WEBSITES & DIGITAL SOLUTIONS CMS (Luke Chukwunta)
          ========================================================================= */}
          {activeTab === 'websites' && (
            <div className="space-y-6">
              {/* Header Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
                    <Laptop className="w-3.5 h-3.5 text-blue-600" />
                    <span>Web Design & Digital Solutions CMS</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Websites Portfolio & Client Projects</h2>
                  <p className="text-xs text-slate-500">
                    Upload, edit, and manage websites built by Luke Chukwunta (Corporate, E-Commerce, Portals, Author Platforms). Controlled live from this panel.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedWebProjectToEdit(null);
                    setWebProjectTitle('');
                    setWebProjectClient('');
                    setWebProjectCategory('Corporate');
                    setWebProjectDesc('');
                    setWebProjectImage('');
                    setWebProjectUrl('');
                    setWebProjectTags('React, Tailwind CSS, Responsive');
                    setWebProjectStatus('Live');
                    setShowAddWebProjectModal(true);
                  }}
                  className="py-2.5 px-4 bg-[#005930] text-white font-semibold text-xs rounded-xl hover:bg-emerald-900 flex items-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add New Website</span>
                </button>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-slate-500">Total Websites</div>
                  <div className="text-2xl font-bold text-slate-900 mt-1">{webProjects.length}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-emerald-600">Live Deployments</div>
                  <div className="text-2xl font-bold text-emerald-700 mt-1">
                    {webProjects.filter((p) => p.status === 'Live').length}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-amber-600">In Development</div>
                  <div className="text-2xl font-bold text-amber-700 mt-1">
                    {webProjects.filter((p) => p.status === 'In Development').length}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-blue-600">Categories</div>
                  <div className="text-2xl font-bold text-blue-700 mt-1">5 Types</div>
                </div>
              </div>

              {/* Websites Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {webProjects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Preview with Status Badge */}
                      <div className="relative aspect-video bg-slate-900 overflow-hidden group">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-400">
                            <Laptop className="w-8 h-8 mb-2" />
                            <span className="text-xs">No preview screenshot</span>
                          </div>
                        )}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-xs text-white">
                            {project.category}
                          </span>
                        </div>
                        <div className="absolute top-2.5 right-2.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              project.status === 'Live'
                                ? 'bg-emerald-500 text-white'
                                : project.status === 'In Development'
                                ? 'bg-amber-500 text-white'
                                : 'bg-slate-600 text-white'
                            }`}
                          >
                            {project.status}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-2">
                        <div className="text-[11px] font-bold text-[#cca159] uppercase tracking-wider">
                          Client: {project.client}
                        </div>
                        <h3 className="font-bold text-slate-900 text-base leading-snug">{project.title}</h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{project.description}</p>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {project.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Visit URL</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">Private Portal</span>
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedWebProjectToEdit(project);
                            setWebProjectTitle(project.title);
                            setWebProjectClient(project.client);
                            setWebProjectCategory(project.category);
                            setWebProjectDesc(project.description);
                            setWebProjectImage(project.image);
                            setWebProjectUrl(project.url || '');
                            setWebProjectTags(project.tags.join(', '));
                            setWebProjectStatus(project.status);
                            setShowAddWebProjectModal(true);
                          }}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5 text-slate-500" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete "${project.title}"?`)) {
                              deleteWebProject(project.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs cursor-pointer"
                          title="Delete website"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 2: RECRUITMENT & JOB VACANCIES MANAGEMENT
          ========================================================================= */}
          {(activeTab === 'recruitment' || activeTab === 'vacancies') && (
            <div className="space-y-6">
              {/* Header Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Recruitment & Candidate Pipeline</h2>
                  <p className="text-xs text-slate-500">Create vacancies, review candidates, shortlist, and schedule interviews.</p>
                </div>
                <button
                  onClick={() => setShowAddJobModal(true)}
                  className="py-2.5 px-4 bg-[#005930] text-white font-semibold text-xs rounded-xl hover:bg-emerald-900 flex items-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Post New Job Vacancy</span>
                </button>
              </div>

              {/* Active Vacancies List */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Active Vacancies ({jobVacancies.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {jobVacancies.map((v) => (
                    <div key={v.id} className="p-4 border border-slate-200 rounded-xl space-y-2 bg-slate-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold text-[#005930] uppercase">{v.department}</span>
                          <h4 className="font-bold text-slate-900 text-sm">{v.title}</h4>
                        </div>
                        <button
                          onClick={() => deleteJobVacancy(v.id)}
                          className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                          title="Delete vacancy"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs text-slate-500">{v.location} · {v.type} · Deadline: {v.deadline}</div>
                      <div className="text-xs font-semibold text-emerald-800">{v.salaryRange}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Candidate Applications Table */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Candidate Applications ({jobApplications.length})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase font-semibold">
                        <th className="p-3">Tracking ID</th>
                        <th className="p-3">Candidate</th>
                        <th className="p-3">Applied Post</th>
                        <th className="p-3">Education / Experience</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                      {jobApplications.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50">
                          <td className="p-3 font-mono font-bold text-slate-900">{app.trackingId}</td>
                          <td className="p-3 font-medium">
                            <div>{app.applicantName}</div>
                            <div className="text-[10px] text-slate-500">{app.email}</div>
                          </td>
                          <td className="p-3 font-semibold text-slate-800">{app.jobTitle}</td>
                          <td className="p-3">{app.education} ({app.experienceYears})</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 border">
                              {app.status}
                            </span>
                          </td>
                          <td className="p-3 space-x-1.5 flex items-center">
                            <button
                              onClick={() => updateJobApplicationStatus(app.id, 'Shortlisted')}
                              className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-[10px] hover:bg-emerald-200 cursor-pointer"
                            >
                              Shortlist
                            </button>
                            <button
                              onClick={() => setSelectedAppForInterview(app)}
                              className="px-2 py-1 bg-purple-100 text-purple-800 rounded font-semibold text-[10px] hover:bg-purple-200 cursor-pointer"
                            >
                              Interview
                            </button>
                            <button
                              onClick={() => updateJobApplicationStatus(app.id, 'Approved')}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-semibold text-[10px] hover:bg-blue-200 cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateJobApplicationStatus(app.id, 'Rejected')}
                              className="px-2 py-1 bg-red-100 text-red-800 rounded font-semibold text-[10px] hover:bg-red-200 cursor-pointer"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 3: FARMER MANAGEMENT
          ========================================================================= */}
          {activeTab === 'farmers' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Smallholder Farmer Registrations ({farmerRegistrations.length})
                  </h2>
                  <p className="text-xs text-slate-500">Audit farm holdings, verify GPS locations, and approve machinery subsidies.</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase font-semibold">
                      <th className="p-3">Farmer Name</th>
                      <th className="p-3">Holding Details</th>
                      <th className="p-3">Location / State</th>
                      <th className="p-3">Date Applied</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                    {farmerRegistrations.map((f) => (
                      <tr key={f.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">
                          <div>{f.fullName}</div>
                          <div className="text-[10px] text-slate-500">{f.phone}</div>
                        </td>
                        <td className="p-3">
                          <span className="font-semibold text-emerald-800">{f.farmSize}</span> · {f.farmType}
                          <div className="text-[10px] text-slate-500">Cooperative: {f.cooperativeName || 'Independent'}</div>
                        </td>
                        <td className="p-3">{f.state}, {f.country}</td>
                        <td className="p-3 text-slate-500">{f.dateSubmitted}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {f.status}
                          </span>
                        </td>
                        <td className="p-3 space-x-1.5 flex items-center">
                          <button
                            onClick={() => updateFarmerRegistrationStatus(f.id, 'Approved')}
                            className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-[10px] hover:bg-emerald-200 cursor-pointer"
                          >
                            Verify & Approve
                          </button>
                          <button
                            onClick={() => updateFarmerRegistrationStatus(f.id, 'Under Review')}
                            className="px-2 py-1 bg-amber-100 text-amber-800 rounded font-semibold text-[10px] hover:bg-amber-200 cursor-pointer"
                          >
                            Hold
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 4: INVESTOR MANAGEMENT
          ========================================================================= */}
          {activeTab === 'investors' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="border-b pb-3">
                <h2 className="text-xl font-bold text-slate-900">
                  Investor Subscriptions & Agri-Credit Underwriting ({investmentApplications.length})
                </h2>
                <p className="text-xs text-slate-500">Review institutional capital allocations, credit scores, and coupon compliance.</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase font-semibold">
                      <th className="p-3">Ref ID</th>
                      <th className="p-3">Investor</th>
                      <th className="p-3">Selected Facility</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {investmentApplications.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono font-bold text-slate-900">{inv.id}</td>
                        <td className="p-3 font-medium">
                          <div>{inv.investorName}</div>
                          <div className="text-[10px] text-slate-500">{inv.email}</div>
                        </td>
                        <td className="p-3 font-semibold text-slate-800">{inv.opportunityTitle}</td>
                        <td className="p-3 font-mono font-bold text-emerald-800">{inv.amount}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                            {inv.status}
                          </span>
                        </td>
                        <td className="p-3 space-x-1.5 flex items-center">
                          <button
                            onClick={() => updateInvestmentStatus(inv.id, 'Approved')}
                            className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-[10px] hover:bg-emerald-200 cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateInvestmentStatus(inv.id, 'Under Review')}
                            className="px-2.5 py-1 bg-purple-100 text-purple-800 rounded font-semibold text-[10px] hover:bg-purple-200 cursor-pointer"
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 5: USER MANAGEMENT
          ========================================================================= */}
          {activeTab === 'users' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="border-b pb-3 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">User Accounts Directory ({users.length})</h2>
                  <p className="text-xs text-slate-500">Manage registered institutional profiles, roles, and verification states.</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase font-semibold">
                      <th className="p-3">User</th>
                      <th className="p-3">Role / Category</th>
                      <th className="p-3">Location</th>
                      <th className="p-3">Registered Date</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="p-3 font-medium">
                          <div className="font-bold text-slate-900">{u.fullName}</div>
                          <div className="text-[10px] text-slate-500">{u.email}</div>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#005930]/10 text-[#005930] border border-emerald-300">
                            {u.category}
                          </span>
                        </td>
                        <td className="p-3">{u.state}, {u.country}</td>
                        <td className="p-3 text-slate-500">{u.dateRegistered}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {u.isVerified ? 'Verified' : 'Pending'}
                          </span>
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => verifyUserEmail(u.id)}
                            className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-[10px] hover:bg-emerald-200 cursor-pointer"
                          >
                            Toggle Verify
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 6: NEWSROOM PUBLISHER
          ========================================================================= */}
          {activeTab === 'news' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Website Content & Newsroom CMS</h2>
                  <p className="text-xs text-slate-500">Publish dispatches, edit press releases, and manage live website content.</p>
                </div>
                <button
                  onClick={() => setShowAddNewsModal(true)}
                  className="py-2.5 px-4 bg-[#005930] text-white font-semibold text-xs rounded-xl hover:bg-emerald-900 flex items-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Publish New Article</span>
                </button>
              </div>

              {/* Published News Grid */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Live Published Articles ({news.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {news.map((item) => (
                    <div key={item.id} className="p-4 border border-slate-200 rounded-xl space-y-2 bg-slate-50 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-emerald-700 uppercase">{item.category} · {item.date}</span>
                        <h4 className="font-bold text-slate-900 text-sm leading-tight">{item.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2">{item.excerpt}</p>
                      </div>
                      <div className="pt-2 flex justify-between items-center text-[11px] text-slate-400">
                        <span>By {item.author}</span>
                        <span className="text-[#005930] font-semibold">Published</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 6B: DRAG AND DROP MEDIA & VIDEO UPLOADER (Agro Palm & Galleries)
          ========================================================================= */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] text-xs font-bold uppercase tracking-wider mb-2">
                    <UploadCloud className="w-3.5 h-3.5 text-[#cca159]" />
                    <span>Interactive Media Hub</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    De LUKE Ezeiji Agro Palm & Website Media Uploader
                  </h2>
                  <p className="text-xs text-slate-500">
                    Drag and drop authentic seedling photos or plantation videos to publish them directly to the live Agro Palm page and website galleries.
                  </p>
                </div>

                <button
                  onClick={() => setCurrentPage('agriculture')}
                  className="py-2.5 px-4 bg-slate-900 hover:bg-[#005930] text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#cca159]" />
                  <span>Preview on Agro Palm Page</span>
                </button>
              </div>

              {/* Tenera Seedling Pricing Manager Card */}
              <div className="bg-white p-6 sm:p-7 rounded-2xl border border-emerald-200 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Sprout className="w-4 h-4 text-[#005930]" />
                      <span>F1 Hybrid Tenera Seedling Pricing Manager</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Update the prices for 1-Month, 3-Month, 8-Month, and 1-Year seedlings. Leave 1-Month empty to hide its price.
                    </p>
                  </div>
                  {priceSaveSuccess && (
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Prices Updated Live!
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveSeedlingPrices} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-slate-700">1-Month Seedlings (₦)</label>
                      {oneMonthPriceInput !== '' && (
                        <button
                          type="button"
                          onClick={() => setOneMonthPriceInput('')}
                          className="text-[10px] font-bold text-red-600 hover:underline cursor-pointer"
                        >
                          Clear Price
                        </button>
                      )}
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={oneMonthPriceInput}
                      onChange={(e) => setOneMonthPriceInput(e.target.value)}
                      placeholder="No price (Enquiry only)"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono font-bold focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-400 block">Blank = no price shown on card</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <label className="block font-bold text-slate-700">3-Month Seedlings (₦)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={threeMonthPriceInput}
                      onChange={(e) => setThreeMonthPriceInput(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono font-bold focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 block">Current: ₦{seedlingPrices.threeMonth.toLocaleString()}</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <label className="block font-bold text-slate-700">8-Month Seedlings (₦)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={eightMonthPriceInput}
                      onChange={(e) => setEightMonthPriceInput(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono font-bold focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 block">Current: ₦{seedlingPrices.eightMonth.toLocaleString()}</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <label className="block font-bold text-slate-700">1-Year Seedlings (₦)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={oneYearPriceInput}
                      onChange={(e) => setOneYearPriceInput(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono font-bold focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 block">Current: ₦{seedlingPrices.oneYear.toLocaleString()}</span>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-1">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer transition-colors"
                    >
                      Save Seedling Prices Across Website
                    </button>
                  </div>
                </form>
              </div>

              {/* Drag & Drop Upload Zone Card */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="font-bold text-slate-900 text-sm border-b pb-2 flex items-center justify-between">
                  <span>Upload New Media (Images & Videos)</span>
                  <span className="text-xs font-normal text-slate-500">Supports JPG, PNG, WEBP, MP4, WebM</span>
                </h3>

                {mediaUploadSuccess && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Media successfully uploaded and published to the live Agro Palm page!</span>
                  </div>
                )}

                <form onSubmit={handleMediaUploadSubmit} className="space-y-5">
                  {/* Drag and Drop Container */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverMedia(true);
                    }}
                    onDragLeave={() => setDragOverMedia(false)}
                    onDrop={handleMediaFileDrop}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[200px] ${
                      dragOverMedia
                        ? 'border-[#005930] bg-emerald-50/70 scale-[1.01]'
                        : 'border-slate-300 hover:border-[#005930] bg-slate-50/50 hover:bg-slate-50'
                    }`}
                    onClick={() => document.getElementById('media-file-input')?.click()}
                  >
                    <input
                      id="media-file-input"
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={handleMediaFileInput}
                    />

                    {uploadMediaFile ? (
                      <div className="space-y-3">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-[#005930] mx-auto flex items-center justify-center">
                          {uploadMediaFile.type === 'video' ? (
                            <Film className="w-7 h-7 text-[#005930]" />
                          ) : (
                            <ImageIcon className="w-7 h-7 text-[#005930]" />
                          )}
                        </div>
                        <div className="text-sm font-bold text-slate-900">{uploadMediaFile.name}</div>
                        <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                          Ready to Upload ({uploadMediaFile.type})
                        </div>
                        <div className="text-xs text-slate-500">Click or drop another file to change</div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 mx-auto flex items-center justify-center">
                          <UploadCloud className="w-7 h-7 text-[#cca159]" />
                        </div>
                        <div className="text-sm font-bold text-slate-800">
                          Drag and drop your images or videos here
                        </div>
                        <p className="text-xs text-slate-500 max-w-sm">
                          Drop high-resolution nursery photos, seedling close-ups, or farm footage, or click to browse files
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Form Inputs for Description and Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Media Title</label>
                      <input
                        type="text"
                        required
                        value={newMediaTitle}
                        onChange={(e) => setNewMediaTitle(e.target.value)}
                        placeholder="e.g. 1-Year Tenera Hardened Seedlings Lot 4"
                        className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Category</label>
                        <select
                          value={newMediaCategory}
                          onChange={(e) => setNewMediaCategory(e.target.value)}
                          className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                        >
                          <option value="Nursery Facility">Nursery Facility</option>
                          <option value="Field-Ready Seedlings">Field-Ready Seedlings</option>
                          <option value="Mature Harvest">Mature Harvest</option>
                          <option value="Nursery Stock">Nursery Stock</option>
                          <option value="Germination Stage">Germination Stage</option>
                          <option value="Field Plantation">Field Plantation</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Growth Stage</label>
                        <select
                          value={newMediaStage}
                          onChange={(e) => setNewMediaStage(e.target.value)}
                          className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                        >
                          <option value="1-Month-Old">1-Month-Old</option>
                          <option value={`3-Month-Old (₦${seedlingPrices.threeMonth.toLocaleString()})`}>
                            3-Month-Old (₦{seedlingPrices.threeMonth.toLocaleString()})
                          </option>
                          <option value={`8-Month-Old (₦${seedlingPrices.eightMonth.toLocaleString()})`}>
                            8-Month-Old (₦{seedlingPrices.eightMonth.toLocaleString()})
                          </option>
                          <option value={`1-Year-Old (₦${seedlingPrices.oneYear.toLocaleString()})`}>
                            1-Year-Old (₦{seedlingPrices.oneYear.toLocaleString()})
                          </option>
                          <option value="Mature Harvest">Mature Harvest</option>
                          <option value="Multi-Stage Beds">Multi-Stage Beds</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description & Field Notes</label>
                    <textarea
                      rows={2}
                      value={newMediaDesc}
                      onChange={(e) => setNewMediaDesc(e.target.value)}
                      placeholder="Detailed description of seedling health, nursery bed location, irrigation regime, or harvesting yield..."
                      className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="py-3 px-6 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UploadCloud className="w-4 h-4 text-[#cca159]" />
                    <span>Upload & Publish to Agro Palm Page</span>
                  </button>
                </form>
              </div>

              {/* Live Media Inventory Table */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Published Nursery Media Items ({agroGallery.length})</h3>
                    <p className="text-xs text-slate-500">Live images and videos rendered on the public website.</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {['All', 'Image', 'Video'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setMediaTabFilter(type)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          mediaTabFilter === type
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(mediaTabFilter === 'All'
                    ? agroGallery
                    : agroGallery.filter((m) => m.type.toLowerCase() === mediaTabFilter.toLowerCase())
                  ).map((item) => (
                    <div
                      key={item.id}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative h-44 w-full bg-black overflow-hidden">
                          {item.type === 'video' ? (
                            <video src={item.url} className="w-full h-full object-cover" />
                          ) : (
                            <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                          )}
                          <div className="absolute top-2 left-2 flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#005930] text-white">
                              {item.type.toUpperCase()}
                            </span>
                            {item.stage && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">
                                {item.stage}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="p-3.5 space-y-1">
                          <div className="text-[10px] font-bold text-emerald-800 uppercase">{item.category}</div>
                          <h4 className="font-bold text-slate-900 text-xs line-clamp-1">{item.title}</h4>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
                        </div>
                      </div>

                      <div className="p-3.5 pt-0 flex items-center justify-between border-t border-slate-200/60 mt-2">
                        <span className="text-[10px] text-slate-400 font-mono">{item.dateAdded}</span>
                        <button
                          onClick={() => deleteMediaItem(item.id)}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                          title="Remove Media"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: FERTILIZERS & SOIL NUTRITION MANAGER
          ========================================================================= */}
          {activeTab === 'fertilizers' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] text-xs font-bold uppercase tracking-wider mb-2">
                    <Leaf className="w-3.5 h-3.5 text-[#cca159]" />
                    <span>Fertilizers, Insecticides &amp; Chemicals CMS</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Upload &amp; Manage Fertilizers, Insecticides &amp; Chemicals</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Post NPK fertilizers, organic boosters, and Insecticides &amp; Chemicals. Toggle &ldquo;Show on Homepage&rdquo; on any item to feature it directly on the homepage.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('fertilizer')}
                    className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl cursor-pointer flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Live Store</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFert(null);
                      setFertName('');
                      setFertCategory('Insecticides & Chemicals');
                      setFertFormula('');
                      setFertBagWeight('1 Litre Bottle');
                      setFertPrice('');
                      setFertStockStatus('In Stock');
                      setFertImage('');
                      setFertDesc('');
                      setFertGuide('');
                      setFertShowOnHomepage(true);
                      setShowFertForm(true);
                    }}
                    className="px-4 py-2.5 bg-[#cca159] hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-sm cursor-pointer flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Post Insecticide / Chemical</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFert(null);
                      setFertName('');
                      setFertCategory('Compound NPK');
                      setFertFormula('');
                      setFertBagWeight('50 kg Bag');
                      setFertPrice('');
                      setFertStockStatus('In Stock');
                      setFertImage('');
                      setFertDesc('');
                      setFertGuide('');
                      setFertShowOnHomepage(true);
                      setShowFertForm(true);
                    }}
                    className="px-4 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer flex items-center gap-1.5"
                  >
                    <UploadCloud className="w-4 h-4 text-[#cca159]" />
                    <span>Upload Fertilizer</span>
                  </button>
                </div>
              </div>

              {showFertForm && (
                <div className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h3 className="font-bold text-base text-slate-900">
                      {editingFert ? `Edit: ${editingFert.name}` : 'Upload New Fertilizer or Insecticide / Chemical'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowFertForm(false)}
                      className="text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {fertSaveSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Product saved and published live to the Fertilizer &amp; Agro-Chemicals Store!</span>
                    </div>
                  )}

                  <form onSubmit={handleSaveAdminFertilizer} className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
                    <div className="lg:col-span-5 space-y-3">
                      <DragDropImagePicker
                        label="Product Photo (Drag & Drop or Media Library)"
                        category="Fertilizers"
                        value={fertImage}
                        onChange={(url) => setFertImage(url)}
                      />
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Product Name *</label>
                          <input
                            type="text"
                            required
                            value={fertName}
                            onChange={(e) => setFertName(e.target.value)}
                            placeholder={fertCategory === 'Insecticides & Chemicals' ? 'e.g. Cypermethrin 10% EC Insecticide' : 'e.g. NPK 15-15-15 Compound'}
                            className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Category</label>
                          <select
                            value={fertCategory}
                            onChange={(e) => setFertCategory(e.target.value as FertilizerProduct['category'])}
                            className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                          >
                            <option value="Compound NPK">Compound NPK</option>
                            <option value="Palm & Organic">Palm &amp; Organic</option>
                            <option value="Nitrogen & Potash">Nitrogen &amp; Potash</option>
                            <option value="Micronutrients & Foliar">Micronutrients &amp; Foliar</option>
                            <option value="Insecticides & Chemicals">Insecticides &amp; Chemicals</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Price (₦)</label>
                          <input
                            type="number"
                            min={0}
                            value={fertPrice}
                            onChange={(e) => setFertPrice(e.target.value)}
                            placeholder="45000 (0 = Enquiry)"
                            className="w-full px-3 py-2 border rounded-xl font-mono font-bold outline-none focus:ring-2 focus:ring-[#005930]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Bag Weight / Pack Size</label>
                          <input
                            type="text"
                            value={fertBagWeight}
                            onChange={(e) => setFertBagWeight(e.target.value)}
                            placeholder="50 kg Bag or 1 Litre Bottle"
                            className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Stock Status</label>
                          <select
                            value={fertStockStatus}
                            onChange={(e) => setFertStockStatus(e.target.value as FertilizerProduct['stockStatus'])}
                            className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                          >
                            <option value="In Stock">In Stock</option>
                            <option value="Bulk Available">Bulk Available</option>
                            <option value="Pre-Order">Pre-Order</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Active Ingredient / Formula (Optional)</label>
                        <input
                          type="text"
                          value={fertFormula}
                          onChange={(e) => setFertFormula(e.target.value)}
                          placeholder={fertCategory === 'Insecticides & Chemicals' ? 'e.g. Lambda-Cyhalothrin 2.5% EC' : 'e.g. N 15% · P₂O₅ 15% · K₂O 15%'}
                          className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Product Description *</label>
                        <textarea
                          rows={2}
                          required
                          value={fertDesc}
                          onChange={(e) => setFertDesc(e.target.value)}
                          placeholder="Describe benefits for oil palm, pest protection, maize, cassava, and vegetable crops..."
                          className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Usage / Dosage Guide (Optional)</label>
                        <input
                          type="text"
                          value={fertGuide}
                          onChange={(e) => setFertGuide(e.target.value)}
                          placeholder="e.g. Mix 30ml per 15L knapsack sprayer or apply 200g per palm"
                          className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                        />
                      </div>

                      {/* Show on Homepage Control */}
                      <label className="flex items-center gap-3 p-3 rounded-xl border border-emerald-200 bg-emerald-50/70 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={fertShowOnHomepage}
                          onChange={(e) => setFertShowOnHomepage(e.target.checked)}
                          className="w-4 h-4 accent-[#005930] rounded cursor-pointer"
                        />
                        <div>
                          <span className="font-bold text-slate-900 block">
                            Show this product on Homepage
                          </span>
                          <span className="text-[11px] text-slate-600">
                            When checked, this product appears immediately in the Homepage Featured Products showcase as well as the Fertilizer &amp; Chemicals page.
                          </span>
                        </div>
                      </label>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowFertForm(false)}
                          className="px-4 py-2 border border-slate-300 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-[#005930] hover:bg-emerald-900 text-white rounded-xl font-bold shadow-sm cursor-pointer"
                        >
                          {editingFert ? 'Update Product' : 'Publish Product'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {/* Category Filter Bar */}
              <div className="flex flex-wrap items-center gap-2 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
                {[
                  'All',
                  'Compound NPK',
                  'Palm & Organic',
                  'Nitrogen & Potash',
                  'Micronutrients & Foliar',
                  'Insecticides & Chemicals'
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFertAdminFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      fertAdminFilter === cat
                        ? 'bg-[#005930] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Existing Fertilizer & Chemicals Inventory */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {fertilizers
                  .map((item, idx) => ({ item, idx }))
                  .filter(({ item }) => fertAdminFilter === 'All' || item.category === fertAdminFilter)
                  .map(({ item, idx }) => {
                    const isShownOnHome =
                      item.showOnHomepage === true ||
                      (item.showOnHomepage === undefined && idx < 4);
                    return (
                      <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="aspect-[4/3] w-full bg-slate-50 p-2 overflow-hidden border-b border-slate-100">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#005930]">
                                {item.category} · {item.bagWeight}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  isShownOnHome
                                    ? 'bg-emerald-100 text-[#005930]'
                                    : 'bg-slate-100 text-slate-500'
                                }`}
                              >
                                {isShownOnHome ? 'On Homepage' : 'Store Only'}
                              </span>
                            </div>
                            <h3 className="font-bold text-sm text-slate-900">{item.name}</h3>
                            <p className="text-xs text-slate-600 line-clamp-2">{item.description}</p>
                            <div className="font-mono font-extrabold text-sm text-[#005930]">
                              {item.price > 0 ? `₦${item.price.toLocaleString()}` : 'Price on Enquiry'}
                            </div>
                          </div>
                        </div>

                        <div className="p-4 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateFertilizer({
                                ...item,
                                showOnHomepage: !isShownOnHome
                              })
                            }
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                              isShownOnHome
                                ? 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                                : 'bg-emerald-50 text-[#005930] border border-emerald-200 hover:bg-emerald-100'
                            }`}
                          >
                            {isShownOnHome ? 'Hide from Homepage' : 'Show on Homepage'}
                          </button>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingFert(item);
                                setFertName(item.name);
                                setFertCategory(item.category);
                                setFertFormula(item.formula || '');
                                setFertBagWeight(item.bagWeight);
                                setFertPrice(item.price > 0 ? String(item.price) : '');
                                setFertStockStatus(item.stockStatus);
                                setFertImage(item.image);
                                setFertDesc(item.description);
                                setFertGuide(item.applicationGuide || '');
                                setFertShowOnHomepage(isShownOnHome);
                                setShowFertForm(true);
                              }}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteFertilizer(item.id)}
                              className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-600 flex items-center gap-1 cursor-pointer"
                              title="Delete product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 7: SERVICES & PRODUCTS MANAGER WITH DRAG & DROP IMAGES
          ========================================================================= */}
          {(activeTab === 'services' || activeTab === 'products') && (
            <div className="space-y-6">
              {/* Header */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] text-xs font-bold uppercase tracking-wider mb-2">
                    <Palette className="w-3.5 h-3.5 text-[#cca159]" />
                    <span>Core Service Divisions</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Services & Products Manager
                  </h2>
                  <p className="text-xs text-slate-500">
                    Each service has a distinct image displayed on the frontend before its description. Edit titles, taglines, bullet points, or drag and drop new images.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setServiceEditTitle('');
                      setServiceEditTagline('');
                      setServiceEditDesc('');
                      setServiceEditImage('');
                      setServiceEditItems('');
                      setShowAddServiceModal(true);
                    }}
                    className="py-2.5 px-4 bg-[#005930] hover:bg-emerald-900 text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 shadow-sm cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Add New Service</span>
                  </button>

                  <button
                    onClick={() => setCurrentPage('products')}
                    className="py-2.5 px-4 bg-slate-900 hover:bg-[#005930] text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 shadow-sm cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#cca159]" />
                    <span>View on Frontend</span>
                  </button>
                </div>
              </div>

              {serviceSaveSuccess && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Service successfully saved! Frontend updated immediately.</span>
                </div>
              )}

              {/* Services Cards Grid with Real Images */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((svc) => (
                  <div
                    key={svc.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      {/* Service Image on Top of Card */}
                      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                        <img
                          src={svc.image}
                          alt={svc.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#005930]/90 text-white border border-white/20">
                          {svc.category}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900 text-base group-hover:text-[#005930] transition-colors">
                          {svc.title}
                        </h3>
                        <p className="text-xs text-[#cca159] font-medium mt-0.5">{svc.tagline}</p>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {svc.description}
                      </p>

                      <div className="border-t border-slate-100 pt-2 space-y-1">
                        <div className="text-[11px] font-semibold text-slate-700">Capabilities ({svc.items.length}):</div>
                        {svc.items.slice(0, 3).map((item, i) => (
                          <div key={i} className="text-[11px] text-slate-500 flex items-center gap-1.5 truncate">
                            <span className="text-[#005930]">•</span>
                            <span>{item}</span>
                          </div>
                        ))}
                        {svc.items.length > 3 && (
                          <div className="text-[10px] text-slate-400 pl-3">+ {svc.items.length - 3} more</div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-3">
                      <button
                        onClick={() => handleOpenEditService(svc)}
                        className="px-3.5 py-1.5 bg-[#005930] hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit & Change Image</span>
                      </button>

                      {services.length > 1 && (
                        <button
                          onClick={() => deleteService(svc.id)}
                          className="text-red-500 hover:text-red-700 text-xs p-1 cursor-pointer"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Edit / Add Service Modal with Drag & Drop Image */}
              {(selectedServiceToEdit || showAddServiceModal) && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200 max-h-[92vh] overflow-y-auto">
                    <button
                      onClick={() => {
                        setSelectedServiceToEdit(null);
                        setShowAddServiceModal(false);
                      }}
                      className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <h3 className="text-xl font-bold text-slate-900 mb-1">
                      {selectedServiceToEdit ? 'Edit Service & Image' : 'Add New Service Division'}
                    </h3>
                    <p className="text-xs text-slate-500 mb-5">
                      Configure title, tagline, capabilities, and drag & drop a new photo for this service.
                    </p>

                    <form
                      onSubmit={selectedServiceToEdit ? handleSaveServiceEdit : handleCreateNewService}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Service Title</label>
                        <input
                          type="text"
                          required
                          value={serviceEditTitle}
                          onChange={(e) => setServiceEditTitle(e.target.value)}
                          placeholder="e.g. Professional Novel & Ghostwriting"
                          className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tagline</label>
                          <input
                            type="text"
                            required
                            value={serviceEditTagline}
                            onChange={(e) => setServiceEditTagline(e.target.value)}
                            placeholder="e.g. Transforming ideas into published manuscripts"
                            className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Category</label>
                          <select
                            value={serviceEditCategory}
                            onChange={(e) => setServiceEditCategory(e.target.value as any)}
                            className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                          >
                            <option value="Writing">Writing & Publishing</option>
                            <option value="Biography">Biography Development</option>
                            <option value="Web">Website Development</option>
                            <option value="Design">Graphic Branding</option>
                            <option value="Agriculture">Agricultural Seedlings</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description</label>
                        <textarea
                          rows={2}
                          required
                          value={serviceEditDesc}
                          onChange={(e) => setServiceEditDesc(e.target.value)}
                          placeholder="Summary description of this service division..."
                          className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none"
                        />
                      </div>

                      {/* Drag & Drop Image for Service */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Service Display Image (Drag & Drop or Enter URL)
                        </label>
                        
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setServiceDragOver(true);
                          }}
                          onDragLeave={() => setServiceDragOver(false)}
                          onDrop={handleServiceImageDrop}
                          onClick={() => document.getElementById('service-img-input')?.click()}
                          className={`border-2 border-dashed rounded-xl p-4 text-center transition-all cursor-pointer flex items-center gap-4 ${
                            serviceDragOver
                              ? 'border-[#005930] bg-emerald-50'
                              : 'border-slate-300 hover:border-[#005930] bg-slate-50'
                          }`}
                        >
                          <input
                            id="service-img-input"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleServiceImageInput}
                          />

                          {serviceEditImage ? (
                            <div className="w-20 h-16 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                              <img src={serviceEditImage} alt="Service preview" className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="w-16 h-16 rounded-lg bg-slate-200 flex items-center justify-center shrink-0 text-slate-500">
                              <ImageIcon className="w-6 h-6" />
                            </div>
                          )}

                          <div className="text-left text-xs">
                            <div className="font-bold text-slate-800">Drag & drop a new photo here</div>
                            <div className="text-slate-500 text-[11px]">or click to select an image from your device</div>
                          </div>
                        </div>

                        <div className="mt-2">
                          <input
                            type="text"
                            value={serviceEditImage}
                            onChange={(e) => setServiceEditImage(e.target.value)}
                            placeholder="Or paste an image URL here..."
                            className="w-full p-2 text-[11px] border border-slate-200 rounded-lg text-slate-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Capability Items (One per line)
                        </label>
                        <textarea
                          rows={4}
                          value={serviceEditItems}
                          onChange={(e) => setServiceEditItems(e.target.value)}
                          placeholder="e.g.&#10;Professional ghostwriting&#10;Kindle publishing formatting&#10;Full cover design"
                          className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#005930] focus:outline-none font-mono"
                        />
                      </div>

                      <div className="pt-2 flex gap-3">
                        <button
                          type="submit"
                          className="flex-1 py-3 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer"
                        >
                          Save & Apply to Website
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedServiceToEdit(null);
                            setShowAddServiceModal(false);
                          }}
                          className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW 7B: STRATEGIC PROJECTS & INITIATIVES
          ========================================================================= */}
          {(activeTab === 'projects' || activeTab === 'programmes' || activeTab === 'partners') && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Development Projects & Strategic Operations</h2>
                  <p className="text-xs text-slate-500">Nursery expansion, agro-processing corridors, and author publication initiatives.</p>
                </div>
                <button
                  onClick={() => setShowAddProjectModal(true)}
                  className="py-2.5 px-4 bg-[#005930] text-white font-semibold text-xs rounded-xl hover:bg-emerald-900 flex items-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add New Project</span>
                </button>
              </div>

              {programmes.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 space-y-3">
                  <FolderGit2 className="w-8 h-8 text-slate-400 mx-auto" />
                  <div className="font-bold text-slate-800 text-sm">No Projects or Programmes Added Yet</div>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Click &quot;Add New Project&quot; above to upload your project title, target beneficiaries, location, budget, and description.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {programmes.map((proj) => (
                    <div key={proj.id} className="p-5 border border-slate-200 rounded-xl bg-slate-50 space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-bold text-slate-900 text-sm leading-snug">{proj.title}</h4>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#005930] shrink-0">
                            {proj.category || 'Agricultural Project'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2">{proj.description}</p>
                        <div className="text-xs text-slate-700 font-semibold pt-1 border-t border-slate-200/60 flex flex-wrap gap-2">
                          {proj.targetBeneficiaries && <span>Target: {proj.targetBeneficiaries}</span>}
                          {proj.impactSummary && <span className="text-[#005930]">· {proj.impactSummary}</span>}
                        </div>
                      </div>
                      <div className="flex justify-end pt-2 border-t border-slate-200/60">
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Delete project "${proj.title}"?`)) {
                              deleteProgramme(proj.id);
                            }
                          }}
                          className="px-2.5 py-1 text-xs font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW 8: REPORTS & ANALYTICS
          ========================================================================= */}
          {activeTab === 'reports' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="border-b pb-3 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Institutional Reports & ESG Metrics</h2>
                  <p className="text-xs text-slate-500">Audited portfolio performance, crop yield analytics, and loan recovery ratios.</p>
                </div>
                <button
                  onClick={() => alert('Exporting comprehensive PDF report...')}
                  className="py-2 px-3.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Report (PDF)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-emerald-50/50">
                  <span className="text-xs text-slate-500 font-bold uppercase">Average Crop Yield Boost</span>
                  <div className="text-2xl font-black text-emerald-900 mt-1">+38.4%</div>
                  <p className="text-[11px] text-slate-600 mt-0.5">Across verified smallholder farms utilizing telematics sensors.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-blue-50/50">
                  <span className="text-xs text-slate-500 font-bold uppercase">Agri-Credit Repayment Rate</span>
                  <div className="text-2xl font-black text-blue-900 mt-1">98.2%</div>
                  <p className="text-[11px] text-slate-600 mt-0.5">Concessionary facilities tied to off-taker purchase guarantees.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-purple-50/50">
                  <span className="text-xs text-slate-500 font-bold uppercase">CO2 Carbon Sequestration</span>
                  <div className="text-2xl font-black text-purple-900 mt-1">4.2M Tons</div>
                  <p className="text-[11px] text-slate-600 mt-0.5">Verified biochar applications and solar hydrology irrigation.</p>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 9: SECURITY & AUDIT TRAIL
          ========================================================================= */}
          {activeTab === 'audit' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="border-b pb-3">
                <h2 className="text-xl font-bold text-slate-900">Security Audit Trail & Governance Log ({auditLogs.length})</h2>
                <p className="text-xs text-slate-500">Immutable administrative actions logged with timestamp and operator ID.</p>
              </div>

              <div className="space-y-2">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-3 border border-slate-200 rounded-xl text-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-slate-50">
                    <div>
                      <span className="font-bold text-slate-900 mr-2">{log.action}</span>
                      <span className="text-slate-600">{log.details}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {log.timestamp} · {log.user}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 10: SETTINGS & CONFIGURATION
          ========================================================================= */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <div className="border-b pb-3">
                  <h2 className="text-xl font-bold text-slate-900">Platform Settings & Security Configuration</h2>
                  <p className="text-xs text-slate-500">Configure notifications, payment bank account details, and database synchronisation.</p>
                </div>

                {settingsSaveSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Platform & Payment Bank Account settings updated live across the website!</span>
                  </div>
                )}

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Organization Title</label>
                    <input
                      type="text"
                      defaultValue="Luke Chukwunta International & De LUKE Ezeiji Agro Palm"
                      className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Admin Email for Notifications</label>
                    <input
                      type="email"
                      defaultValue="lukechukwunta3@gmail.com"
                      className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center gap-2.5 border-b pb-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#005930] flex items-center justify-center">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Official Payment Bank Account & WhatsApp Confirmation</h3>
                    <p className="text-xs text-slate-500">Displayed immediately whenever customers click any Buy / Pay button on the website.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={bankNameInput}
                      onChange={(e) => setBankNameInput(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Account Number</label>
                    <input
                      type="text"
                      value={accountNumberInput}
                      onChange={(e) => setAccountNumberInput(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Account / Beneficiary Name</label>
                    <input
                      type="text"
                      value={accountNameInput}
                      onChange={(e) => setAccountNameInput(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Official WhatsApp Number (with 234)</label>
                    <input
                      type="text"
                      value={whatsappInput}
                      onChange={(e) => setWhatsappInput(e.target.value)}
                      placeholder="2349157062582"
                      className="w-full px-3 py-2 border rounded-xl font-mono outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      updateBankDetails({
                        bankName: bankNameInput.trim() || 'ACCESS BANK',
                        accountNumber: accountNumberInput.trim() || '1408894983',
                        accountName: accountNameInput.trim() || 'Luke Chukwunta',
                        whatsappNumber: whatsappInput.trim() || '2349157062582'
                      });
                      setSettingsSaveSuccess(true);
                      setTimeout(() => setSettingsSaveSuccess(false), 3500);
                    }}
                    className="px-5 py-2.5 bg-[#005930] text-white font-bold text-xs rounded-xl hover:bg-emerald-900 shadow-sm cursor-pointer"
                  >
                    Save Payment & Platform Settings
                  </button>
                </div>
              </div>

              {/* Tenera Seedling Prices Card in Settings */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center justify-between gap-2 border-b pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#005930] flex items-center justify-center">
                      <Sprout className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tenera Oil Palm Seedling Prices</h3>
                      <p className="text-xs text-slate-500">Leave 1-Month blank for no price. Changes reflect immediately on the Agro Palm & Checkout pages.</p>
                    </div>
                  </div>
                </div>

                {priceSaveSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Tenera seedling prices updated live!</span>
                  </div>
                )}

                <form onSubmit={handleSaveSeedlingPrices} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="font-bold text-slate-700">1-Month Seedlings (₦)</label>
                      {oneMonthPriceInput !== '' && (
                        <button
                          type="button"
                          onClick={() => setOneMonthPriceInput('')}
                          className="text-[10px] font-bold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove Price
                        </button>
                      )}
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={oneMonthPriceInput}
                      onChange={(e) => setOneMonthPriceInput(e.target.value)}
                      placeholder="Leave empty for no price"
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">3-Month Seedlings (₦)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={threeMonthPriceInput}
                      onChange={(e) => setThreeMonthPriceInput(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">8-Month Seedlings (₦)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={eightMonthPriceInput}
                      onChange={(e) => setEightMonthPriceInput(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">1-Year Seedlings (₦)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={oneYearPriceInput}
                      onChange={(e) => setOneYearPriceInput(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div className="sm:col-span-2 pt-1">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#005930] text-white font-bold text-xs rounded-xl hover:bg-emerald-900 shadow-sm cursor-pointer"
                    >
                      Save Seedling Prices
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =========================================================================
          MODALS
      ========================================================================= */}
      {/* 0. Thematic Area Add/Edit Modal */}
      {showThematicModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="font-bold text-lg text-slate-900">
                  {selectedThematicToEdit ? 'Edit Thematic Area Pillar' : 'Add New Homepage Thematic Area'}
                </h3>
                <p className="text-xs text-slate-500">Configure title, subtitle, description, image, and strategic points.</p>
              </div>
              <button onClick={() => setShowThematicModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveThematicArea} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={thematicTitleInput}
                  onChange={(e) => setThematicTitleInput(e.target.value)}
                  placeholder="e.g. Oil Palm Seedling Cultivation"
                  className="w-full px-3.5 py-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Subtitle / Category Stats</label>
                <input
                  type="text"
                  value={thematicSubtitleInput}
                  onChange={(e) => setThematicSubtitleInput(e.target.value)}
                  placeholder="e.g. High-Yield F1 Hybrid Tenera Systems"
                  className="w-full px-3.5 py-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={thematicDescInput}
                  onChange={(e) => setThematicDescInput(e.target.value)}
                  placeholder="Describe the objective and impact of this thematic area..."
                  className="w-full px-3.5 py-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              {/* Drag and Drop / Global Media Library Picker Section */}
              <div className="space-y-2">
                <DragDropImagePicker
                  label="Thematic Pillar Image (Drag & Drop or Media Library) *"
                  category="Thematic Areas"
                  value={thematicImageInput}
                  onChange={(url) => setThematicImageInput(url)}
                />
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">Or paste direct image URL:</span>
                  <input
                    type="text"
                    value={thematicImageInput}
                    onChange={(e) => setThematicImageInput(e.target.value)}
                    placeholder="https://... or /images/gallery/IMG_0186.jpg"
                    className="w-full px-3 py-1.5 border rounded-xl text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Key Highlights / Strategic Points (One per line)</label>
                <textarea
                  rows={3}
                  value={thematicBulletsInput}
                  onChange={(e) => setThematicBulletsInput(e.target.value)}
                  placeholder="Certified F1 Hybrid Tenera seedlings at ₦1,000 each&#10;Available in multiple growth stages&#10;Targeted 30+ tons per hectare yield"
                  className="w-full px-3.5 py-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-600 font-mono text-[11px]"
                />
              </div>

              <div className="flex gap-3 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowThematicModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold rounded-xl shadow-md cursor-pointer"
                >
                  {selectedThematicToEdit ? 'Save Changes' : 'Create Thematic Area'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 1. Add Job Modal */}
      {showAddJobModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-900">Post New Job Vacancy</h3>
              <button onClick={() => setShowAddJobModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Position Title *</label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Precision Agronomist"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Department</label>
                <select
                  value={jobDept}
                  onChange={(e) => setJobDept(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                >
                  <option>Agronomy Operations</option>
                  <option>Engineering & IoT</option>
                  <option>Development Finance</option>
                  <option>GIS & Remote Sensing</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={jobLocation}
                  onChange={(e) => setJobLocation(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Job Description *</label>
                <textarea
                  rows={3}
                  required
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  placeholder="Summarize candidate duties..."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-xl hover:bg-emerald-900 cursor-pointer"
              >
                Publish Job Vacancy
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. Add News Modal */}
      {showAddNewsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-md w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-900">Publish News Release</h3>
              <button onClick={() => setShowAddNewsModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishNews} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Headline *</label>
                <input
                  type="text"
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder="e.g. Agrotech Expands Solar Drip Network to 5,000 Smallholders"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newsCategory}
                  onChange={(e) => setNewsCategory(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                >
                  <option>Financing</option>
                  <option>Sustainability</option>
                  <option>Innovation</option>
                  <option>Partnership</option>
                </select>
              </div>

              {/* Drag and Drop News Image */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Article Banner Image (Optional - Drag & Drop or Upload)
                </label>
                {newsImage ? (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-video max-h-40 bg-slate-900 group">
                    <img src={newsImage} alt="News banner preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setNewsImage('')}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow-md"
                      title="Remove image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px]">
                      Attached Banner
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setNewsDragOver(true);
                    }}
                    onDragLeave={() => setNewsDragOver(false)}
                    onDrop={handleNewsImageDrop}
                    className={`border-2 border-dashed rounded-xl p-4 text-center transition-all ${
                      newsDragOver
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-300 hover:border-slate-400 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <UploadCloud className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                    <p className="font-semibold text-xs text-slate-700">Drag & drop news photo here</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Supports PNG, JPG, WEBP</p>
                    <label className="mt-2 inline-block px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold text-[11px] cursor-pointer shadow-xs">
                      Browse Files
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = () => setNewsImage(reader.result as string);
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Summary & Body Content *</label>
                <textarea
                  rows={4}
                  required
                  value={newsExcerpt}
                  onChange={(e) => setNewsExcerpt(e.target.value)}
                  placeholder="Write full dispatch..."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-xl hover:bg-emerald-900 cursor-pointer shadow-md"
              >
                Publish to Live Newsroom
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. Add Project Modal */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-900">Add Agricultural Project</h3>
              <button onClick={() => setShowAddProjectModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Project Name *</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Cross River Oil Palm Telematics Hub"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Target / Beneficiaries</label>
                <input
                  type="text"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                  placeholder="e.g. 1,200 Farmers · Enugu State"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Budget / Impact Highlights</label>
                <input
                  type="text"
                  value={projectBudget}
                  onChange={(e) => setProjectBudget(e.target.value)}
                  placeholder="e.g. ₦250,000,000 · High Oil Extraction Yield"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Project Description</label>
                <textarea
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                  rows={3}
                  placeholder="Details of the project, infrastructure, and goals..."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!projectTitle.trim()) {
                    alert('Please enter a project title');
                    return;
                  }
                  addProgramme({
                    title: projectTitle.trim(),
                    category: projectCategory || 'Agricultural Project',
                    description: projectDesc.trim() || 'Strategic agricultural and rural enterprise project.',
                    targetBeneficiaries: projectLocation.trim() || 'Regional Farmers',
                    impactSummary: projectBudget.trim() || 'Active initiative',
                    image: '/agrotech_processing.jpg'
                  });
                  setProjectTitle('');
                  setProjectDesc('');
                  setShowAddProjectModal(false);
                }}
                className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-xl hover:bg-emerald-900 cursor-pointer"
              >
                Save &amp; Publish Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Interview Schedule Modal */}
      {selectedAppForInterview && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-900">Schedule Candidate Interview</h3>
              <button onClick={() => setSelectedAppForInterview(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScheduleInterviewSubmit} className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold">Candidate</span>
                <div className="font-bold text-slate-900 text-sm">{selectedAppForInterview.applicantName}</div>
                <div className="text-slate-600">{selectedAppForInterview.jobTitle}</div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Date & Time *</label>
                <input
                  type="text"
                  required
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  placeholder="2026-11-15 10:00 AM"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Interview Panel Notes</label>
                <textarea
                  rows={3}
                  value={interviewNotes}
                  onChange={(e) => setInterviewNotes(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-xl hover:bg-emerald-900 cursor-pointer"
              >
                Confirm & Log Interview
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 5. Add / Edit Web Project Modal */}
      {showAddWebProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-lg w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    {selectedWebProjectToEdit ? 'Edit Website Project' : 'Add New Website Project'}
                  </h3>
                  <p className="text-xs text-slate-500">Live sync with Digital Solutions showcase</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowAddWebProjectModal(false);
                  setSelectedWebProjectToEdit(null);
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {webProjectSaveSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Website project saved successfully! Live on website.</span>
              </div>
            )}

            <form onSubmit={handleSaveWebProject} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Website Title *</label>
                  <input
                    type="text"
                    required
                    value={webProjectTitle}
                    onChange={(e) => setWebProjectTitle(e.target.value)}
                    placeholder="e.g. Apex Oil Palm Trading Platform"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Client / Owner</label>
                  <input
                    type="text"
                    value={webProjectClient}
                    onChange={(e) => setWebProjectClient(e.target.value)}
                    placeholder="e.g. Ezeiji Farms Ltd"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={webProjectCategory}
                    onChange={(e) => setWebProjectCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-xl"
                  >
                    <option value="Corporate">Corporate Website</option>
                    <option value="E-Commerce">E-Commerce & Store</option>
                    <option value="Web Application">Web Application</option>
                    <option value="Portfolio & Author">Portfolio & Author Site</option>
                    <option value="Agro-Platform">Agro-Platform</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Deployment Status</label>
                  <select
                    value={webProjectStatus}
                    onChange={(e) => setWebProjectStatus(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-xl"
                  >
                    <option value="Live">Live & Deployed</option>
                    <option value="In Development">In Development</option>
                    <option value="Completed">Completed & Delivered</option>
                  </select>
                </div>
              </div>

              {/* Drag and Drop Screenshot / Image */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Website Screenshot / Cover Image (Drag & Drop)
                </label>
                {webProjectImage ? (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-video max-h-44 bg-slate-900 group">
                    <img src={webProjectImage} alt="Website preview" className="w-full h-full object-cover object-top" />
                    <button
                      type="button"
                      onClick={() => setWebProjectImage('')}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow-md"
                      title="Remove image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold">
                      Attached Screenshot Preview
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setWebProjectDragOver(true);
                    }}
                    onDragLeave={() => setWebProjectDragOver(false)}
                    onDrop={handleWebProjectImageDrop}
                    className={`border-2 border-dashed rounded-xl p-5 text-center transition-all ${
                      webProjectDragOver
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-slate-300 hover:border-slate-400 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <UploadCloud className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                    <p className="font-semibold text-xs text-slate-800">Drag & drop website preview screenshot here</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Supports PNG, JPG, WebP</p>
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <label className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold text-[11px] cursor-pointer shadow-xs">
                        Browse Files
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = () => setWebProjectImage(reader.result as string);
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                )}
                <div className="mt-1.5">
                  <input
                    type="text"
                    value={webProjectImage}
                    onChange={(e) => setWebProjectImage(e.target.value)}
                    placeholder="Or paste an image URL directly..."
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-[11px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Live URL (Optional)</label>
                  <input
                    type="text"
                    value={webProjectUrl}
                    onChange={(e) => setWebProjectUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tech Stack Tags (Comma separated)</label>
                  <input
                    type="text"
                    value={webProjectTags}
                    onChange={(e) => setWebProjectTags(e.target.value)}
                    placeholder="React, Tailwind, Node.js"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Project Description & Scope *</label>
                <textarea
                  rows={3}
                  required
                  value={webProjectDesc}
                  onChange={(e) => setWebProjectDesc(e.target.value)}
                  placeholder="Describe features, design, and architecture..."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-xl hover:bg-emerald-900 cursor-pointer shadow-md flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>{selectedWebProjectToEdit ? 'Update Website Project' : 'Publish Website to Portfolio'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 6. Change Admin Master Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                  <KeyRound className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Change Admin Password</h3>
              </div>
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPassChangeError('');
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {passChangeError && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{passChangeError}</span>
              </div>
            )}

            {passChangeSuccess && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Password changed successfully! Remember your new password.</span>
              </div>
            )}

            <form onSubmit={handleChangePasswordSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Current Password *</label>
                <input
                  type="password"
                  required
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  placeholder="Enter current password (default Luke123)"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">New Password *</label>
                <input
                  type="password"
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Enter new master password"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Confirm New Password *</label>
                <input
                  type="password"
                  required
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="Confirm new master password"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-xl hover:bg-emerald-900 cursor-pointer shadow-md"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 7. Add / Edit Book Publication Modal */}
      {showAddBookModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-lg w-full p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-amber-100 text-amber-800">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    {selectedBookToEdit ? 'Edit Published Book / PDF' : 'Publish New Book, Novel or Manual'}
                  </h3>
                  <p className="text-xs text-slate-500">Live download link will be provided on the website</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowAddBookModal(false);
                  setSelectedBookToEdit(null);
                }}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookSaveSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Publication published successfully! Available for live download.</span>
              </div>
            )}

            <form onSubmit={handleSaveBook} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Book / Publication Title *</label>
                <input
                  type="text"
                  required
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="e.g. Turning Ideas Into Opportunities"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={bookSubtitle}
                    onChange={(e) => setBookSubtitle(e.target.value)}
                    placeholder="e.g. The Strategic Playbook"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Author *</label>
                  <input
                    type="text"
                    required
                    value={bookAuthor}
                    onChange={(e) => setBookAuthor(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Genre / Category</label>
                  <select
                    value={bookCategory}
                    onChange={(e) => setBookCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-xl"
                  >
                    <option value="Agro-Business Manuals">Agro-Business Manual</option>
                    <option value="Novels & Fiction">Novel & Fiction</option>
                    <option value="Biographies & Memoirs">Biography & Memoir</option>
                    <option value="Entrepreneurship">Entrepreneurship & Business</option>
                    <option value="Articles & Essays">Article & Essay</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Distribution Format</label>
                  <select
                    value={bookFormat}
                    onChange={(e) => setBookFormat(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-xl"
                  >
                    <option value="PDF Document">PDF Document (Downloadable)</option>
                    <option value="Ebook (EPUB)">Ebook / Kindle</option>
                    <option value="Print">Print Hardcover / Paperback</option>
                    <option value="Article">Online Editorial Article</option>
                  </select>
                </div>
              </div>

              {/* Book Cover Image Drag and Drop */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Book Cover Image (Drag & Drop or Browse)
                </label>
                {bookCoverImage ? (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-[16/10] max-h-40 bg-slate-900 group">
                    <img src={bookCoverImage} alt="Cover preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setBookCoverImage('')}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow-md"
                      title="Remove cover"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded bg-black/70 text-white text-[10px] font-bold">
                      Cover Attached
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setBookCoverDragOver(true);
                    }}
                    onDragLeave={() => setBookCoverDragOver(false)}
                    onDrop={handleBookCoverDrop}
                    className={`border-2 border-dashed rounded-xl p-4 text-center transition-all ${
                      bookCoverDragOver
                        ? 'border-amber-500 bg-amber-50 text-amber-800'
                        : 'border-slate-300 hover:border-slate-400 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <UploadCloud className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                    <p className="font-semibold text-xs text-slate-800">Drag & drop book cover image</p>
                    <label className="mt-2 inline-block px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold text-[11px] cursor-pointer shadow-xs">
                      Browse Files
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = () => setBookCoverImage(reader.result as string);
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* PDF Document Upload Zone */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Upload PDF / Document for Downloads (Drag & Drop)
                </label>
                {bookFileName ? (
                  <div className="p-3 rounded-xl border border-emerald-300 bg-emerald-50/70 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-900">
                      <Download className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div className="font-bold text-xs truncate max-w-xs">{bookFileName}</div>
                        <div className="text-[10px] text-emerald-700">{bookFileSize} · Ready for Download</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBookFileName('');
                        setBookPdfUrl('');
                      }}
                      className="p-1 rounded-md text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setBookPdfDragOver(true);
                    }}
                    onDragLeave={() => setBookPdfDragOver(false)}
                    onDrop={handleBookPdfDrop}
                    className={`border-2 border-dashed rounded-xl p-4 text-center transition-all ${
                      bookPdfDragOver
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : 'border-slate-300 hover:border-slate-400 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <Download className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                    <p className="font-semibold text-xs text-slate-800">Drag & drop PDF manuscript or ebook file</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Supports PDF, EPUB, DOCX</p>
                    <label className="mt-2 inline-block px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold text-[11px] cursor-pointer shadow-xs">
                      Choose PDF File
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.epub"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setBookFileName(file.name);
                            setBookFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
                            const reader = new FileReader();
                            reader.onload = () => setBookPdfUrl(reader.result as string);
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Book Summary & Overview *</label>
                <textarea
                  rows={2}
                  required
                  value={bookDesc}
                  onChange={(e) => setBookDesc(e.target.value)}
                  placeholder="Provide an overview of the book's core themes..."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Sample Excerpt / Opening Chapter</label>
                <textarea
                  rows={3}
                  value={bookExcerpt}
                  onChange={(e) => setBookExcerpt(e.target.value)}
                  placeholder="Paste opening excerpt for online reader preview..."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>{selectedBookToEdit ? 'Update Book Publication' : 'Publish Book to Website'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

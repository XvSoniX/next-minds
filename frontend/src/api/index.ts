import { apiClient } from './client';
import type { TeamMember, Project, Survey, CollaborationPayload, ContactPayload, SiteConfig } from './types';

// Fallback seed data in case backend is offline during frontend preview
const FALLBACK_TEAM: TeamMember[] = [
  {
    id: 1,
    slug: 'amir-mohammad-yousefi',
    initials: 'AY',
    photo: null,
    name_fa: 'امیرمحمد یوسفی',
    name_en: 'Amir Mohammad Yousefi',
    role_fa: 'مدیرعامل و عضو هیئت مدیره',
    role_en: 'Chief Executive Officer & Board Member',
    bio_fa: 'با پیشینه در مدیریت و مهندسی نرم‌افزار، راهبری شرکت را بر عهده دارد.',
    bio_en: 'With a background in management and software engineering, leads the company.',
    education_fa: 'کارشناسی ارشد مدیریت، دانشگاه صنعتی مالک اشتر\nکارشناسی مهندسی نرم‌افزار',
    education_en: 'M.Sc. Management, Malek Ashtar University\nB.Sc. Software Engineering',
    education_fa_list: ['کارشناسی ارشد مدیریت، دانشگاه صنعتی مالک اشتر', 'کارشناسی مهندسی نرم‌افزار'],
    education_en_list: ['M.Sc. Management, Malek Ashtar University', 'B.Sc. Software Engineering'],
    order: 1,
  },
  {
    id: 2,
    slug: 'leila-shariati',
    initials: 'LS',
    photo: null,
    name_fa: 'لیلا شریعتی',
    name_en: 'Leila Shariati',
    role_fa: 'رئیس هیئت مدیره',
    role_en: 'Chair of the Board',
    bio_fa: 'ترکیب دانش مدیریتی و مهندسی نرم‌افزار را در راهبری هیئت مدیره به کار می‌برد.',
    bio_en: 'Combines management and software engineering expertise in board leadership.',
    education_fa: 'کارشناسی ارشد مدیریت، دانشگاه صنعتی مالک اشتر\nکارشناسی مهندسی نرم‌افزار',
    education_en: 'M.Sc. Management, Malek Ashtar University\nB.Sc. Software Engineering',
    education_fa_list: ['کارشناسی ارشد مدیریت، دانشگاه صنعتی مالک اشتر', 'کارشناسی مهندسی نرم‌افزار'],
    education_en_list: ['M.Sc. Management, Malek Ashtar University', 'B.Sc. Software Engineering'],
    order: 2,
  },
  {
    id: 3,
    slug: 'hamid-fadaei',
    initials: 'HF',
    photo: null,
    name_fa: 'حمید فدائی',
    name_en: 'Hamid Fadaei',
    role_fa: 'عضو تیم فنی',
    role_en: 'Technical Team Member',
    bio_fa: 'عضو تیم تکاپوگران سپهر مانا در همکاری و اهداف مشترک سازمانی.',
    bio_en: 'Team member contributing to collaboration and shared organizational goals.',
    education_fa: '',
    education_en: '',
    education_fa_list: [],
    education_en_list: [],
    order: 3,
  },
];

const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'airport-superapp',
    thumbnail: '/projects/airport/main_page.png',
    title_fa: 'سوپر اپلیکیشن فرودگاه بین‌المللی امام خمینی (ره)',
    title_en: 'Imam Khomeini Int. Airport SuperApp',
    description_fa: 'طراحی و پیاده‌سازی سامانه یکپارچه خدمات مسافری، دسترسی‌ها، اعلان‌ها و گردش‌کارهای فرودگاهی.',
    description_en: 'Comprehensive passenger services, workflow automation, and real-time airport flight telemetry.',
    project_type: 'webapp',
    endpoint_url: '/fa/projects/airport-superapp',
    tags: 'SuperApp,Mobile,Enterprise,Aviation',
    tags_list: ['SuperApp', 'Mobile', 'Enterprise', 'Aviation'],
    is_featured: true,
    order: 1,
  },
  {
    id: 2,
    slug: 'zehnesalem-platform',
    thumbnail: '/projects/zehnesalem/banner1.png',
    title_fa: 'سامانه ذهن هوشمند صدرا',
    title_en: 'Sadra Smart Mind Platform',
    description_fa: 'پلتفرم جامع پایش شناختی، سلامت روان و ارزیابی‌های روانشناختی با پردازش تحلیلی داده‌ها.',
    description_en: 'Cognitive health assessment and psychiatric analysis platform with integrated analytics.',
    project_type: 'webapp',
    endpoint_url: '/fa/projects/zehnesalem-platform',
    tags: 'HealthTech,AI,Cognitive,Psychology',
    tags_list: ['HealthTech', 'AI', 'Cognitive', 'Psychology'],
    is_featured: true,
    order: 2,
  },
  {
    id: 3,
    slug: 'powerbi-dashboards',
    thumbnail: '/projects/airport/dastresi.png',
    title_fa: 'داشبوردهای هوش تجاری و Power BI',
    title_en: 'Business Intelligence & Power BI Dashboards',
    description_fa: 'نمایش تعاملی سنجه‌های مالی، لجستیک و پایش شاخص‌های کلیدی عملکرد سازمان‌ها.',
    description_en: 'Interactive visualization of financial, logistical, and organizational KPI metrics.',
    project_type: 'dashboard',
    endpoint_url: '/fa/dashboards',
    tags: 'Power BI,Analytics,KPI,Dashboard',
    tags_list: ['Power BI', 'Analytics', 'KPI', 'Dashboard'],
    is_featured: true,
    order: 3,
  },
  {
    id: 4,
    slug: 'hackathon-platform',
    thumbnail: null,
    title_fa: 'رویداد و پلتفرم هکاتون',
    title_en: 'Hackathon Challenge Platform',
    description_fa: 'سامانه برگزاری چالش‌های نوآوری، ارزیابی تیم‌ها و حل مسائل فناوری محور.',
    description_en: 'Platform for competitive innovation challenges, team evaluations, and tech problem-solving.',
    project_type: 'event',
    endpoint_url: '/fa/hackathon',
    tags: 'Hackathon,Innovation,Challenge',
    tags_list: ['Hackathon', 'Innovation', 'Challenge'],
    is_featured: true,
    order: 4,
  },
  {
    id: 5,
    slug: 'didban-monitoring',
    thumbnail: null,
    title_fa: 'دیدبان هوشمند (سامانه مانیتورینگ)',
    title_en: 'Didban Automated Monitoring Engine',
    description_fa: 'موتور تحلیل و پایش وضعیت خودکار زیرساخت و جریان‌های داده.',
    description_en: 'Automated monitoring engine for infrastructure health and data feed consistency.',
    project_type: 'tool',
    endpoint_url: '/fa/projects',
    tags: 'Monitoring,Automation,Internal',
    tags_list: ['Monitoring', 'Automation', 'Internal'],
    is_featured: true,
    order: 5,
  },
];

const FALLBACK_SURVEYS: Survey[] = [
  {
    id: 1,
    slug: 'elderly-care',
    title_fa: 'پرسشنامه تحقیقات بازار و نیازسنجی مراقبت سالمندان',
    title_en: 'Elderly Care Market Research & Needs Assessment',
    description_fa: 'ارزیابی نیازمندی‌ها، چالش‌ها و الگوهای مراقبت از سالمندان جهت طراحی پلتفرم هوشمند سلامت.',
    description_en: 'Assessing requirements and care challenges for designing an integrated digital health platform.',
    response_count: 14,
  },
  {
    id: 2,
    slug: 'enterprise-automation',
    title_fa: 'نیازسنجی اتوماسیون فرآیندهای سازمانی',
    title_en: 'Enterprise Process Automation Assessment',
    description_fa: 'بررسی گلوگاه‌های فرآیندی سازمان‌ها در مهاجرت به معماری داده و هوش تجاری.',
    description_en: 'Surveying organizational bottlenecks in adopting modern data engineering and business intelligence.',
    response_count: 8,
  },
];

export const teamApi = {
  list: async (): Promise<TeamMember[]> => {
    try {
      const res = await apiClient.get<TeamMember[]>('/api/v1/team/');
      return res.data;
    } catch {
      return FALLBACK_TEAM;
    }
  },
  get: async (slug: string): Promise<TeamMember | null> => {
    try {
      const res = await apiClient.get<TeamMember>(`/api/v1/team/${slug}/`);
      return res.data;
    } catch {
      return FALLBACK_TEAM.find((m) => m.slug === slug) || null;
    }
  },
};

export const projectsApi = {
  list: async (params?: { featured?: boolean; type?: string }): Promise<Project[]> => {
    try {
      const res = await apiClient.get<Project[]>('/api/v1/projects/', { params });
      return res.data;
    } catch {
      let filtered = [...FALLBACK_PROJECTS];
      if (params?.featured) {
        filtered = filtered.filter((p) => p.is_featured);
      }
      if (params?.type) {
        filtered = filtered.filter((p) => p.project_type === params.type);
      }
      return filtered;
    }
  },
  get: async (slug: string): Promise<Project | null> => {
    try {
      const res = await apiClient.get<Project>(`/api/v1/projects/${slug}/`);
      return res.data;
    } catch {
      return FALLBACK_PROJECTS.find((p) => p.slug === slug) || null;
    }
  },
};

export const surveysApi = {
  list: async (): Promise<Survey[]> => {
    try {
      const res = await apiClient.get<Survey[]>('/api/v1/surveys/');
      return res.data;
    } catch {
      return FALLBACK_SURVEYS;
    }
  },
  get: async (slug: string): Promise<Survey | null> => {
    try {
      const res = await apiClient.get<Survey>(`/api/v1/surveys/${slug}/`);
      return res.data;
    } catch {
      return FALLBACK_SURVEYS.find((s) => s.slug === slug) || null;
    }
  },
  submitResponse: async (slug: string, data: Record<string, unknown>): Promise<{ detail: string }> => {
    const res = await apiClient.post<{ detail: string }>(`/api/v1/surveys/${slug}/respond/`, { data });
    return res.data;
  },
};

export const contactApi = {
  submitContact: async (payload: ContactPayload): Promise<{ detail: string }> => {
    const res = await apiClient.post<{ detail: string }>('/api/v1/contact/', payload);
    return res.data;
  },
  submitCollaboration: async (payload: CollaborationPayload): Promise<{ detail: string }> => {
    const res = await apiClient.post<{ detail: string }>('/api/v1/collaboration/', payload);
    return res.data;
  },
};

const FALLBACK_SITE_CONFIG: SiteConfig = {
  name_fa: 'نکست‌مایندز',
  name_en: 'NextMinds',
  corporate_name_fa: 'تکاپوگران سپهر مانا',
  corporate_name_en: 'Takapoo Garan Sepehr Mana',
  registration_number: '676183',
  tagline_fa: '',
  tagline_en: '',
  phone: '+989912772691',
  phone_display_fa: '۰۹۹۱ ۲۷۷ ۲۶۹۱',
  phone_display_en: '0991 277 2691',
  contact_email: 'Info@nextMinds.ir',
  linkedin_url: '',
  instagram_url: '',
  telegram_url: 'https://t.me/tgsepma',
  site_url: 'https://nextminds.ir',
};

let siteConfigPromise: Promise<SiteConfig> | null = null;

export const siteConfigApi = {
  get: async (): Promise<SiteConfig> => {
    if (!siteConfigPromise) {
      siteConfigPromise = apiClient
        .get<SiteConfig>('/api/v1/site-config/')
        .then((res) => res.data)
        .catch(() => FALLBACK_SITE_CONFIG);
    }
    return siteConfigPromise;
  },
};

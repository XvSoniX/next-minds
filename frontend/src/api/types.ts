export interface TeamMember {
  id: number;
  slug: string;
  initials: string;
  photo: string | null;
  name_fa: string;
  name_en: string;
  role_fa: string;
  role_en: string;
  bio_fa: string;
  bio_en: string;
  education_fa: string;
  education_en: string;
  education_fa_list: string[];
  education_en_list: string[];
  order: number;
}

export interface Project {
  id: number;
  slug: string;
  thumbnail: string | null;
  title_fa: string;
  title_en: string;
  description_fa: string;
  description_en: string;
  project_type: 'dashboard' | 'webapp' | 'tool' | 'event' | 'mock' | 'other';
  endpoint_url: string;
  tags: string;
  tags_list: string[];
  is_featured: boolean;
  order: number;
}

export interface Survey {
  id: number;
  slug: string;
  title_fa: string;
  title_en: string;
  description_fa: string;
  description_en: string;
  response_count: number;
}

export interface CollaborationPayload {
  name: string;
  organization: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactPayload {
  name: string;
  organization?: string;
  email: string;
  phone: string;
  message: string;
}

export interface SiteConfig {
  name_fa: string;
  name_en: string;
  corporate_name_fa: string;
  corporate_name_en: string;
  registration_number: string;
  tagline_fa: string;
  tagline_en: string;
  phone: string;
  phone_display_fa: string;
  phone_display_en: string;
  contact_email: string;
  linkedin_url: string;
  instagram_url: string;
  telegram_url: string;
  site_url: string;
  updated_at?: string;
}

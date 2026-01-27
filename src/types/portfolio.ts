export interface PortfolioData {
  // Basic Details
  urlAlias: string;
  vcardName: string;
  occupation: string;
  description: string;
  coverType: 'image' | 'video' | 'color';
  profileImage?: File | string;
  coverImage?: File | string;
  faviconImage?: File | string;

  // Personal Details
  email?: string;
  phone?: string;
  location?: string;
  dateOfBirth?: string;
  website?: string;

  // Social Links
  socialLinks?: {
    platform: string;
    url: string;
  }[];

  // Services
  services?: {
    title: string;
    description: string;
    icon?: string;
  }[];

  // Products
  products?: {
    name: string;
    description: string;
    price?: string;
    image?: string;
  }[];

  // Galleries
  galleries?: {
    title: string;
    images: string[];
  }[];

  // Blogs
  blogs?: {
    title: string;
    content: string;
    date: string;
    image?: string;
  }[];

  // Testimonials
  testimonials?: {
    name: string;
    role: string;
    content: string;
    image?: string;
    rating?: number;
  }[];

  // Business Hours
  businessHours?: {
    day: string;
    open: string;
    close: string;
    closed?: boolean;
  }[];

  // Appointments
  appointmentsEnabled?: boolean;
  appointmentSettings?: {
    duration: number;
    bufferTime: number;
    availableDays: string[];
  };

  // SEO Settings
  seo?: {
    title?: string;
    description?: string;
    keywords?: string;
    ogImage?: string;
  };

  // Theme Settings
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
    layout?: 'modern' | 'classic' | 'minimal';
  };

  // Custom Links
  customLinks?: {
    title: string;
    url: string;
    icon?: string;
  }[];

  // Privacy & Terms
  privacyPolicy?: string;
  termsConditions?: string;

  // QR Code
  qrCodeEnabled?: boolean;
  qrCodeStyle?: 'square' | 'rounded' | 'dots';

  // iFrames
  iframes?: {
    title: string;
    url: string;
    height?: string;
  }[];

  // Banner/Header
  banner?: {
    enabled?: boolean;
    backgroundColor?: string;
    textColor?: string;
    message?: string;
  };

  // Advanced Settings
  advanced?: {
    customCSS?: string;
    customJS?: string;
    googleAnalytics?: string;
    facebookPixel?: string;
  };

  // Fonts
  fonts?: {
    headingFont?: string;
    bodyFont?: string;
    fontSize?: string;
  };

  // Template Selection
  template?: 'modern' | 'classic' | 'minimal' | 'creative' | 'corporate';

  // Enabled Sections
  enabledSections?: string[];
}

export type SectionType =
  | 'basic-details'
  | 'personal-details'
  | 'vcard-templates'
  | 'dynamic-vcard'
  | 'business-hours'
  | 'qr-code'
  | 'services'
  | 'products'
  | 'galleries'
  | 'blogs'
  | 'testimonials'
  | 'iframes'
  | 'appointments'
  | 'social-links'
  | 'custom-links'
  | 'banner'
  | 'advanced'
  | 'fonts'
  | 'seo'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'manage-section';

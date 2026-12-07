/**
 * @file index.ts
 * @description Centralized TypeScript type definitions and interfaces for the Shivam Singh Portfolio & Candidate Application Platform.
 * Grouped logically into Candidate Profiles, CV Customization, Screening, Architecture, and Technical Publications.
 */

// ============================================================================
// 1. CANDIDATE PROFILE & VERIFICATION TYPES
// ============================================================================

/**
 * Metadata representing a locally managed or uploaded file (e.g. CV PDF, Cover Letter document).
 */
export interface UploadedFile {
  name: string;
  size: string;
  type: string;
  uploadDate: string;
  dataUrl?: string;
}

/**
 * Cover letter content and company-tailored parameters.
 */
export interface CoverLetterData {
  company: string;
  role: string;
  hiringManager: string;
  customIntro: string;
  content: string;
  uploadedFile?: UploadedFile | null;
  targetCompany?: string;
  targetRole?: string;
}

/**
 * Candidate profile entity representing core professional attributes, contact information,
 * and recruitment configuration.
 */
export interface CandidateProfile {
  photoUrl: string;
  avatarFrame: "cyber" | "executive" | "minimal";
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  noticePeriod: string;
  expectedSalary: string;
  workAuthorization: string;
  yearsExperience: string;
  cvFile: UploadedFile;
  coverLetter: CoverLetterData;
}

// ============================================================================
// 2. CV CUSTOMIZATION & ATS TAILORING TYPES
// ============================================================================

export interface CvSkillCategory {
  category: string;
  skills: string[];
}

export interface CvBulletPoint {
  text: string;
  highlightWords?: string[];
  tags?: string[];
}

export interface CvExperienceEntry {
  role: string;
  company: string;
  period: string;
  badge?: string;
  refCode?: string;
  bullets: CvBulletPoint[];
}

export interface CvEducationEntry {
  degree: string;
  institution: string;
  year?: string;
  distinction: string;
  coursework: string[];
}

export interface CvCustomizationPreset {
  id: string;
  companyTarget: string;
  roleTitle: string;
  themeColor: string;
  summary: string;
  targetKeywords: string[];
  skillCategories: CvSkillCategory[];
  experience: CvExperienceEntry[];
  education: CvEducationEntry[];
  customProjects?: {
    title: string;
    description: string;
    metrics: string;
  }[];
}

// ============================================================================
// 3. COMPANY SCREENING & APPLICATION QUESTIONNAIRE TYPES
// ============================================================================

export interface ScreeningQuestion {
  id: string;
  question: string;
  fieldCategory: "fintech" | "dotnet" | "cultural" | "architecture" | "logistics";
  answer: string;
  keyHighlights: string[];
  atsKeywords: string[];
}

export interface CompanyScreeningProfile {
  id: string;
  companyName: string;
  logo: string;
  badge: string;
  accent: string;
  officeLocation: string;
  roleTitle: string;
  questions: ScreeningQuestion[];
}

// ============================================================================
// 4. TECHNICAL PUBLICATIONS, KEYWORD INTELLIGENCE & SEO TYPES
// ============================================================================

export interface KeywordMetric {
  keyword: string;
  searchIntent: "Informational" | "Commercial" | "Transactional" | "Navigational";
  monthlySearchVolume: number;
  keywordDifficulty: number; // 0 - 100
  estimatedCpc: number;
  targetPillar: string;
  serpFeatures: string[];
}

export interface HeadingItem {
  id: string;
  level: number;
  text: string;
}

export interface InternalLinkNode {
  targetType: "project" | "skill" | "post" | "experience";
  label: string;
  anchorText: string;
  url: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  schemaType: "TechArticle" | "HowTo";
  targetKeywords: string[];
  headings: HeadingItem[];
  internalLinkingTopology: {
    hubSection: string;
    clusterName: string;
    linkEquityScore: number;
    outboundNodes: InternalLinkNode[];
    inboundSources: string[];
  };
  socialSyndication: {
    linkedInHook: string;
    twitterThread: string;
    redditPost: string;
    hashtags: string[];
  };
  contentMarkdown: string;
  jsonLdSchema: Record<string, unknown>;
}

// ============================================================================
// 5. ARCHITECTURAL BLUEPRINT & SYSTEMS DESIGN TYPES
// ============================================================================

export interface ArchitectureLayer {
  layerName: string;
  technology: string;
  responsibility: string;
}

export interface ArchitectureBlueprint {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  accent: string;
  throughput: string;
  layers: ArchitectureLayer[];
  safeguards: string[];
  codeSnippet: {
    language: string;
    filename: string;
    code: string;
  };
}

// ============================================================================
// 6. UI & APPLICATION NAVIGATION TYPES
// ============================================================================

export interface NavSectionItem {
  name: string;
  href: string;
  icon?: unknown;
  description?: string;
  badge?: string;
}

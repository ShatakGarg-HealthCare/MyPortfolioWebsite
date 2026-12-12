export type ProjectCategory =
  | 'Hospital Operations'
  | 'Bed Management'
  | 'Healthcare Quality'
  | 'Patient Flow & Experience'
  | 'Healthcare Research'
  | 'Hospital Administration';

export type AchievementCategory =
  | 'Academic'
  | 'Internship Milestone'
  | 'Research & Project'
  | 'Professional'
  | 'Extracurricular';

export type ContactStatus = 'new' | 'read' | 'replied' | 'archived';

export interface PortfolioSettings {
  name: string;
  roleSubtitle: string;
  headline: string;
  intro: string;
  philosophy: string;
  aboutParagraphs: string[];
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  instagramUrl: string;
  githubUrl: string;
  profileImageUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  logbookUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  completionYear: string;
  score: string;
  coursework: string[];
  highlights: string[];
  sortOrder: number;
}

export interface InternshipDepartment {
  id: string;
  name: string;
  weekLabel: string;
  status: 'completed' | 'scheduled';
  dateRange: string;
  overview: string;
  activities: string[];
  keyLearnings: string[];
  skills: string[];
  improvements: string[];
  metricsNote: string;
  sortOrder: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  roleLabel: string;
  organization: string;
  period: string;
  shortDescription: string;
  objective: string;
  contribution: string;
  methodology: string;
  outcomes: string[];
  skills: string[];
  imageUrl: string;
  featured: boolean;
  sortOrder: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  credentialId: string;
  verificationUrl: string;
  certificateUrl: string;
  description: string;
  sortOrder: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  organization: string;
  date: string;
  summary: string;
  metric: string;
  sortOrder: number;
}

export interface InterestItem {
  id: string;
  title: string;
  caption: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;
}

export interface PortfolioData {
  settings: PortfolioSettings;
  education: EducationItem[];
  internshipDepartments: InternshipDepartment[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  interests: InterestItem[];
}

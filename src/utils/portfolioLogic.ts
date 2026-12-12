import type {
  ContactFormInput,
  ContactValidationResult,
  InternshipDepartment,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function sanitizeList(items: string[], maxItems: number, maxItemLength = 240): string[] {
  return items
    .map((item) => item.trim().slice(0, maxItemLength))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

export function makeSafeDocId(prefix: string, raw?: string): string {
  const slug = (raw ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  const suffix = Math.random().toString(36).slice(2, 8);
  const candidate = slug ? `${prefix}-${slug}-${suffix}` : `${prefix}-${Date.now()}-${suffix}`;
  return candidate.slice(0, 120);
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { valid: false, isSpam: true, errors: {} };
  }

  const errors: ContactValidationResult['errors'] = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a subject (at least 3 characters).';
  } else if (subject.length > 180) {
    errors.subject = 'Subject must be 180 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}

export function filterProjects(
  projects: ProjectItem[],
  selectedCategory: 'All' | ProjectCategory,
  searchQuery: string
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchableText = [
      project.title,
      project.category,
      project.organization,
      project.shortDescription,
      project.objective,
      project.contribution,
      ...project.skills,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function summarizeInternshipProgress(departments: InternshipDepartment[]): {
  total: number;
  completed: number;
  scheduled: number;
} {
  const completed = departments.filter((dept) => dept.status === 'completed').length;
  const scheduled = departments.filter((dept) => dept.status === 'scheduled').length;
  return {
    total: departments.length,
    completed,
    scheduled,
  };
}

export function isValidSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

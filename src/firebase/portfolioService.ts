import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import type {
  AchievementItem,
  CertificationItem,
  ContactFormInput,
  ContactStatus,
  ContactSubmission,
  EducationItem,
  InterestItem,
  InternshipDepartment,
  PortfolioData,
  PortfolioSettings,
  ProjectItem,
} from '../types/portfolio';
import {
  makeSafeDocId,
  sanitizeList,
  sanitizeText,
} from '../utils/portfolioLogic';
import { db, handleFirestoreError, OperationType, storage } from './config';

function sortByOrder<T extends { sortOrder: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function fetchPortfolioData(): Promise<{
  data: PortfolioData;
  isSeededInFirestore: boolean;
}> {
  let settings: PortfolioSettings = DEFAULT_PORTFOLIO.settings;
  let isSeededInFirestore = false;

  try {
    const settingsSnap = await getDoc(doc(db, 'portfolio_settings', 'main'));
    if (settingsSnap.exists()) {
      isSeededInFirestore = true;
      const raw = settingsSnap.data();
      settings = {
        ...DEFAULT_PORTFOLIO.settings,
        name: typeof raw.name === 'string' ? raw.name : DEFAULT_PORTFOLIO.settings.name,
        roleSubtitle:
          typeof raw.roleSubtitle === 'string'
            ? raw.roleSubtitle
            : DEFAULT_PORTFOLIO.settings.roleSubtitle,
        headline:
          typeof raw.headline === 'string' ? raw.headline : DEFAULT_PORTFOLIO.settings.headline,
        intro: typeof raw.intro === 'string' ? raw.intro : DEFAULT_PORTFOLIO.settings.intro,
        philosophy:
          typeof raw.philosophy === 'string'
            ? raw.philosophy
            : DEFAULT_PORTFOLIO.settings.philosophy,
        aboutParagraphs: Array.isArray(raw.aboutParagraphs)
          ? raw.aboutParagraphs
          : DEFAULT_PORTFOLIO.settings.aboutParagraphs,
        location:
          typeof raw.location === 'string' ? raw.location : DEFAULT_PORTFOLIO.settings.location,
        email: typeof raw.email === 'string' ? raw.email : DEFAULT_PORTFOLIO.settings.email,
        phone: typeof raw.phone === 'string' ? raw.phone : DEFAULT_PORTFOLIO.settings.phone,
        linkedinUrl:
          typeof raw.linkedinUrl === 'string'
            ? raw.linkedinUrl
            : DEFAULT_PORTFOLIO.settings.linkedinUrl,
        instagramUrl: typeof raw.instagramUrl === 'string' ? raw.instagramUrl : '',
        githubUrl: typeof raw.githubUrl === 'string' ? raw.githubUrl : '',
        profileImageUrl: typeof raw.profileImageUrl === 'string' ? raw.profileImageUrl : '',
        resumeUrl:
          typeof raw.resumeUrl === 'string' ? raw.resumeUrl : DEFAULT_PORTFOLIO.settings.resumeUrl,
        resumeFileName:
          typeof raw.resumeFileName === 'string'
            ? raw.resumeFileName
            : DEFAULT_PORTFOLIO.settings.resumeFileName,
        logbookUrl:
          typeof raw.logbookUrl === 'string'
            ? raw.logbookUrl
            : DEFAULT_PORTFOLIO.settings.logbookUrl,
      };
    }
  } catch (error) {
    console.warn('Unable to load portfolio_settings from Firestore; using local verified profile.', error);
  }

  const loadCollection = async <T extends { id: string; sortOrder: number }>(
    colName: string,
    fallback: T[]
  ): Promise<T[]> => {
    try {
      const q = query(
        collection(db, colName),
        where('sortOrder', '>=', 0),
        orderBy('sortOrder', 'asc')
      );
      const snap = await getDocs(q);
      if (snap.empty) {
        return isSeededInFirestore && colName === 'certifications' ? [] : fallback;
      }
      isSeededInFirestore = true;
      return sortByOrder(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<T, 'id'>),
          id: d.id,
        })) as T[]
      );
    } catch (error) {
      console.warn(`Falling back to verified seed data for ${colName}.`, error);
      return fallback;
    }
  };

  const [education, internshipDepartments, projects, certifications, achievements, interests] =
    await Promise.all([
      loadCollection<EducationItem>('education', DEFAULT_PORTFOLIO.education),
      loadCollection<InternshipDepartment>(
        'internship_departments',
        DEFAULT_PORTFOLIO.internshipDepartments
      ),
      loadCollection<ProjectItem>('projects', DEFAULT_PORTFOLIO.projects),
      loadCollection<CertificationItem>('certifications', DEFAULT_PORTFOLIO.certifications),
      loadCollection<AchievementItem>('achievements', DEFAULT_PORTFOLIO.achievements),
      loadCollection<InterestItem>('interests', DEFAULT_PORTFOLIO.interests),
    ]);

  return {
    data: {
      settings,
      education,
      internshipDepartments,
      projects,
      skills: DEFAULT_PORTFOLIO.skills,
      certifications,
      achievements,
      interests,
    },
    isSeededInFirestore,
  };
}

export async function submitContactInquiry(input: ContactFormInput): Promise<string> {
  const id = makeSafeDocId('msg');
  const path = `contact_submissions/${id}`;
  try {
    await setDoc(doc(db, 'contact_submissions', id), {
      name: sanitizeText(input.name, 100),
      email: sanitizeText(input.email, 160),
      subject: sanitizeText(input.subject, 180),
      message: sanitizeText(input.message, 3000),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactSubmissions(): Promise<ContactSubmission[]> {
  const path = 'contact_submissions';
  try {
    const q = query(
      collection(db, path),
      where('status', 'in', ['new', 'read', 'replied', 'archived'])
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts =
          data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : '';
        return {
          id: d.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          subject: String(data.subject ?? ''),
          message: String(data.message ?? ''),
          status: (data.status as ContactStatus) ?? 'new',
          createdAt: ts,
        };
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactStatus(id: string, status: ContactStatus): Promise<void> {
  const path = `contact_submissions/${id}`;
  try {
    await updateDoc(doc(db, 'contact_submissions', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactSubmission(id: string): Promise<void> {
  const path = `contact_submissions/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_submissions', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePortfolioSettings(settings: PortfolioSettings): Promise<void> {
  const path = 'portfolio_settings/main';
  try {
    await setDoc(doc(db, 'portfolio_settings', 'main'), {
      name: sanitizeText(settings.name, 100),
      roleSubtitle: sanitizeText(settings.roleSubtitle, 160),
      headline: sanitizeText(settings.headline, 220),
      intro: sanitizeText(settings.intro, 800),
      philosophy: sanitizeText(settings.philosophy, 500),
      aboutParagraphs: sanitizeList(settings.aboutParagraphs, 8, 900),
      location: sanitizeText(settings.location, 120),
      email: sanitizeText(settings.email, 160),
      phone: sanitizeText(settings.phone, 40),
      linkedinUrl: sanitizeText(settings.linkedinUrl, 300),
      instagramUrl: sanitizeText(settings.instagramUrl, 300),
      githubUrl: sanitizeText(settings.githubUrl, 300),
      profileImageUrl: sanitizeText(settings.profileImageUrl, 1000),
      resumeUrl: sanitizeText(settings.resumeUrl, 1000),
      resumeFileName: sanitizeText(settings.resumeFileName, 160),
      logbookUrl: sanitizeText(settings.logbookUrl, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveProjectItem(item: ProjectItem): Promise<string> {
  const id = item.id || makeSafeDocId('proj', item.title);
  const path = `projects/${id}`;
  try {
    await setDoc(doc(db, 'projects', id), {
      title: sanitizeText(item.title, 180),
      category: item.category,
      roleLabel: sanitizeText(item.roleLabel, 120),
      organization: sanitizeText(item.organization, 160),
      period: sanitizeText(item.period, 80),
      shortDescription: sanitizeText(item.shortDescription, 500),
      objective: sanitizeText(item.objective, 1000),
      contribution: sanitizeText(item.contribution, 1200),
      methodology: sanitizeText(item.methodology, 1200),
      outcomes: sanitizeList(item.outcomes, 10, 400),
      skills: sanitizeList(item.skills, 15, 80),
      imageUrl: sanitizeText(item.imageUrl, 1000),
      featured: Boolean(item.featured),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCollectionDoc(colName: string, id: string): Promise<void> {
  const path = `${colName}/${id}`;
  try {
    await deleteDoc(doc(db, colName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCertificationItem(item: CertificationItem): Promise<string> {
  const id = item.id || makeSafeDocId('cert', item.title);
  const path = `certifications/${id}`;
  try {
    await setDoc(doc(db, 'certifications', id), {
      title: sanitizeText(item.title, 180),
      issuer: sanitizeText(item.issuer, 160),
      completionDate: sanitizeText(item.completionDate, 60),
      credentialId: sanitizeText(item.credentialId, 120),
      verificationUrl: sanitizeText(item.verificationUrl, 500),
      certificateUrl: sanitizeText(item.certificateUrl, 1000),
      description: sanitizeText(item.description, 600),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveEducationItem(item: EducationItem): Promise<string> {
  const id = item.id || makeSafeDocId('edu', item.degree);
  const path = `education/${id}`;
  try {
    await setDoc(doc(db, 'education', id), {
      degree: sanitizeText(item.degree, 160),
      institution: sanitizeText(item.institution, 200),
      location: sanitizeText(item.location, 120),
      period: sanitizeText(item.period, 60),
      completionYear: sanitizeText(item.completionYear, 20),
      score: sanitizeText(item.score, 60),
      coursework: sanitizeList(item.coursework, 20, 120),
      highlights: sanitizeList(item.highlights, 10, 400),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveInternshipDepartment(item: InternshipDepartment): Promise<string> {
  const id = item.id || makeSafeDocId('dept', item.name);
  const path = `internship_departments/${id}`;
  try {
    await setDoc(doc(db, 'internship_departments', id), {
      name: sanitizeText(item.name, 120),
      weekLabel: sanitizeText(item.weekLabel, 80),
      status: item.status,
      dateRange: sanitizeText(item.dateRange, 100),
      overview: sanitizeText(item.overview, 1000),
      activities: sanitizeList(item.activities, 15, 500),
      keyLearnings: sanitizeList(item.keyLearnings, 15, 500),
      skills: sanitizeList(item.skills, 15, 100),
      improvements: sanitizeList(item.improvements, 10, 500),
      metricsNote: sanitizeText(item.metricsNote, 400),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveAchievementItem(item: AchievementItem): Promise<string> {
  const id = item.id || makeSafeDocId('ach', item.title);
  const path = `achievements/${id}`;
  try {
    await setDoc(doc(db, 'achievements', id), {
      title: sanitizeText(item.title, 180),
      category: item.category,
      organization: sanitizeText(item.organization, 160),
      date: sanitizeText(item.date, 60),
      summary: sanitizeText(item.summary, 600),
      metric: sanitizeText(item.metric, 80),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveInterestItem(item: InterestItem): Promise<string> {
  const id = item.id || makeSafeDocId('int', item.title);
  const path = `interests/${id}`;
  try {
    await setDoc(doc(db, 'interests', id), {
      title: sanitizeText(item.title, 100),
      caption: sanitizeText(item.caption, 240),
      description: sanitizeText(item.description, 500),
      imageUrl: sanitizeText(item.imageUrl, 1000),
      sortOrder: Number(item.sortOrder) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function seedDefaultPortfolioToFirestore(): Promise<void> {
  const path = 'portfolio_seed_batch';
  try {
    const batch = writeBatch(db);
    const s = DEFAULT_PORTFOLIO.settings;

    batch.set(doc(db, 'portfolio_settings', 'main'), {
      ...s,
      updatedAt: serverTimestamp(),
    });

    for (const item of DEFAULT_PORTFOLIO.education) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'education', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const item of DEFAULT_PORTFOLIO.internshipDepartments) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'internship_departments', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const item of DEFAULT_PORTFOLIO.projects) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'projects', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const item of DEFAULT_PORTFOLIO.achievements) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'achievements', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const item of DEFAULT_PORTFOLIO.interests) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'interests', id), { ...rest, updatedAt: serverTimestamp() });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function uploadPortfolioFile(
  file: File,
  folder: 'resumes' | 'certificates' | 'images'
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(storage, `portfolio/${folder}/${Date.now()}_${safeName}`);
  await uploadBytes(storageRef, file, { contentType: file.type || undefined });
  return getDownloadURL(storageRef);
}

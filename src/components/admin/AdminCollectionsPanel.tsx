import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import {
  deleteCollectionDoc,
  saveAchievementItem,
  saveCertificationItem,
  saveEducationItem,
  saveInterestItem,
  saveInternshipDepartment,
  saveProjectItem,
  uploadPortfolioFile,
} from '../../firebase/portfolioService';
import type {
  AchievementCategory,
  AchievementItem,
  CertificationItem,
  EducationItem,
  InterestItem,
  InternshipDepartment,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
} from '../../types/portfolio';
import { makeSafeDocId } from '../../utils/portfolioLogic';

export type AdminTab =
  | 'profile'
  | 'projects'
  | 'certifications'
  | 'education'
  | 'internship'
  | 'achievements'
  | 'gallery'
  | 'messages';

interface AdminCollectionsPanelProps {
  activeTab: Exclude<AdminTab, 'profile' | 'messages'>;
  data: PortfolioData;
  onRefresh: () => Promise<void>;
  onNotice: (type: 'success' | 'error', text: string) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Hospital Operations',
  'Bed Management',
  'Healthcare Quality',
  'Patient Flow & Experience',
  'Healthcare Research',
  'Hospital Administration',
];

const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'Academic',
  'Internship Milestone',
  'Research & Project',
  'Professional',
  'Extracurricular',
];

const inputClass =
  'w-full px-3 py-2 text-sm rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0]';

export function AdminCollectionsPanel({
  activeTab,
  data,
  onRefresh,
  onNotice,
}: AdminCollectionsPanelProps) {
  const [busy, setBusy] = useState(false);

  // Project form state
  const [projId, setProjId] = useState('');
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>('Hospital Operations');
  const [projRole, setProjRole] = useState('Hospital Administration Intern');
  const [projOrg, setProjOrg] = useState('Shri Mahant Indiresh Hospital (SMIH), Dehradun');
  const [projPeriod, setProjPeriod] = useState('2026');
  const [projShort, setProjShort] = useState('');
  const [projObjective, setProjObjective] = useState('');
  const [projContribution, setProjContribution] = useState('');
  const [projMethodology, setProjMethodology] = useState('');
  const [projOutcomes, setProjOutcomes] = useState('');
  const [projSkills, setProjSkills] = useState('');
  const [projImageUrl, setProjImageUrl] = useState('');

  // Certification form state
  const [certId, setCertId] = useState('');
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certDate, setCertDate] = useState('');
  const [certCredId, setCertCredId] = useState('');
  const [certVerifyUrl, setCertVerifyUrl] = useState('');
  const [certFileUrl, setCertFileUrl] = useState('');
  const [certDesc, setCertDesc] = useState('');

  // Education form state
  const [eduId, setEduId] = useState('');
  const [eduDegree, setEduDegree] = useState('');
  const [eduInst, setEduInst] = useState('');
  const [eduLocation, setEduLocation] = useState('');
  const [eduPeriod, setEduPeriod] = useState('');
  const [eduYear, setEduYear] = useState('');
  const [eduScore, setEduScore] = useState('');
  const [eduCoursework, setEduCoursework] = useState('');
  const [eduHighlights, setEduHighlights] = useState('');

  // Internship department form state
  const [deptId, setDeptId] = useState('');
  const [deptName, setDeptName] = useState('');
  const [deptWeek, setDeptWeek] = useState('');
  const [deptStatus, setDeptStatus] = useState<'completed' | 'scheduled'>('completed');
  const [deptDates, setDeptDates] = useState('');
  const [deptOverview, setDeptOverview] = useState('');
  const [deptActivities, setDeptActivities] = useState('');
  const [deptLearnings, setDeptLearnings] = useState('');
  const [deptSkills, setDeptSkills] = useState('');
  const [deptImprovements, setDeptImprovements] = useState('');
  const [deptMetrics, setDeptMetrics] = useState('');

  // Achievement form state
  const [achId, setAchId] = useState('');
  const [achTitle, setAchTitle] = useState('');
  const [achCategory, setAchCategory] = useState<AchievementCategory>('Academic');
  const [achOrg, setAchOrg] = useState('');
  const [achDate, setAchDate] = useState('');
  const [achMetric, setAchMetric] = useState('');
  const [achSummary, setAchSummary] = useState('');

  // Gallery / Interest form state
  const [intId, setIntId] = useState('');
  const [intTitle, setIntTitle] = useState('');
  const [intCaption, setIntCaption] = useState('');
  const [intDesc, setIntDesc] = useState('');
  const [intImageUrl, setIntImageUrl] = useState('');

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    folder: 'certificates' | 'images',
    onUrl: (url: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadPortfolioFile(file, folder);
      onUrl(url);
      onNotice('success', `Uploaded ${file.name} to Firebase Storage.`);
    } catch (err) {
      console.error(err);
      onNotice(
        'error',
        'Upload failed (check Firebase Storage enablement/rules). You may also paste an HTTPS file URL directly.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (collectionName: string, id: string, label: string) => {
    setBusy(true);
    try {
      await deleteCollectionDoc(collectionName, id);
      await onRefresh();
      onNotice('success', `Removed "${label}".`);
    } catch (err) {
      console.error(err);
      onNotice('error', `Could not delete "${label}".`);
    } finally {
      setBusy(false);
    }
  };

  if (activeTab === 'projects') {
    const loadProject = (item: ProjectItem) => {
      setProjId(item.id);
      setProjTitle(item.title);
      setProjCategory(item.category);
      setProjRole(item.roleLabel);
      setProjOrg(item.organization);
      setProjPeriod(item.period);
      setProjShort(item.shortDescription);
      setProjObjective(item.objective);
      setProjContribution(item.contribution);
      setProjMethodology(item.methodology);
      setProjOutcomes(item.outcomes.join('\n'));
      setProjSkills(item.skills.join(', '));
      setProjImageUrl(item.imageUrl);
    };

    const resetProject = () => {
      setProjId('');
      setProjTitle('');
      setProjShort('');
      setProjObjective('');
      setProjContribution('');
      setProjMethodology('');
      setProjOutcomes('');
      setProjSkills('');
      setProjImageUrl('');
    };

    const submitProject = async (e: React.FormEvent) => {
      e.preventDefault();
      if (projTitle.trim().length < 3 || projShort.trim().length < 10) {
        onNotice('error', 'Please enter a title and concise summary (at least 10 characters).');
        return;
      }
      setBusy(true);
      try {
        await saveProjectItem({
          id: projId || makeSafeDocId('proj', projTitle),
          title: projTitle,
          category: projCategory,
          roleLabel: projRole || 'Project Contributor',
          organization: projOrg || 'Hospital Case Study',
          period: projPeriod || '2026',
          shortDescription: projShort,
          objective: projObjective || projShort,
          contribution: projContribution || projShort,
          methodology: projMethodology,
          outcomes: projOutcomes.split('\n').filter(Boolean),
          skills: projSkills.split(',').filter(Boolean),
          imageUrl: projImageUrl,
          featured: false,
          sortOrder: data.projects.length + 1,
        });
        await onRefresh();
        resetProject();
        onNotice('success', 'Project saved to Firestore.');
      } catch (err) {
        console.error(err);
        onNotice('error', 'Failed to save project.');
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold">Saved Projects ({data.projects.length})</h3>
            <button
              type="button"
              onClick={resetProject}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#243B53] dark:text-[#9FB7D0]"
            >
              <Plus className="w-3.5 h-3.5" /> New
            </button>
          </div>
          {data.projects.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] flex items-start justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => loadProject(p)}
                className="text-left flex-1"
              >
                <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">{p.category}</p>
                <p className="text-sm font-semibold mt-0.5">{p.title}</p>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleDelete('projects', p.id, p.title)}
                aria-label={`Delete project ${p.title}`}
                className="p-2 text-[#5F6368] hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={submitProject} className="lg:col-span-7 space-y-4 p-6 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21]">
          <h3 className="font-display text-base font-semibold">
            {projId ? 'Edit Project' : 'Add Project or Case Study'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Project Title</label>
              <input value={projTitle} onChange={(e) => setProjTitle(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Category</label>
              <select value={projCategory} onChange={(e) => setProjCategory(e.target.value as ProjectCategory)} className={inputClass}>
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Period</label>
              <input value={projPeriod} onChange={(e) => setProjPeriod(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Role Label</label>
              <input value={projRole} onChange={(e) => setProjRole(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Organization</label>
              <input value={projOrg} onChange={(e) => setProjOrg(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Short Description</label>
              <textarea rows={2} value={projShort} onChange={(e) => setProjShort(e.target.value)} className={inputClass} required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Objective</label>
              <textarea rows={2} value={projObjective} onChange={(e) => setProjObjective(e.target.value)} className={inputClass} required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">My Contribution</label>
              <textarea rows={3} value={projContribution} onChange={(e) => setProjContribution(e.target.value)} className={inputClass} required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Outcomes (one per line)</label>
              <textarea rows={2} value={projOutcomes} onChange={(e) => setProjOutcomes(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Skills &amp; Tools (comma-separated)</label>
              <input value={projSkills} onChange={(e) => setProjSkills(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Project Screenshot URL (optional)</label>
              <div className="flex gap-2">
                <input value={projImageUrl} onChange={(e) => setProjImageUrl(e.target.value)} placeholder="https://..." className={inputClass} />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'images', setProjImageUrl)} />
                </label>
              </div>
            </div>
          </div>
          <button type="submit" disabled={busy} className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60">
            {busy ? 'Saving...' : 'Save Project'}
          </button>
        </form>
      </div>
    );
  }

  if (activeTab === 'certifications') {
    const loadCert = (item: CertificationItem) => {
      setCertId(item.id);
      setCertTitle(item.title);
      setCertIssuer(item.issuer);
      setCertDate(item.completionDate);
      setCertCredId(item.credentialId);
      setCertVerifyUrl(item.verificationUrl);
      setCertFileUrl(item.certificateUrl);
      setCertDesc(item.description);
    };

    const submitCert = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!certTitle.trim() || !certIssuer.trim() || !certDate.trim()) {
        onNotice('error', 'Title, issuer, and completion date are required.');
        return;
      }
      setBusy(true);
      try {
        await saveCertificationItem({
          id: certId || makeSafeDocId('cert', certTitle),
          title: certTitle,
          issuer: certIssuer,
          completionDate: certDate,
          credentialId: certCredId,
          verificationUrl: certVerifyUrl,
          certificateUrl: certFileUrl,
          description: certDesc,
          sortOrder: data.certifications.length + 1,
        });
        await onRefresh();
        setCertId('');
        setCertTitle('');
        setCertIssuer('');
        setCertDate('');
        setCertCredId('');
        setCertVerifyUrl('');
        setCertFileUrl('');
        setCertDesc('');
        onNotice('success', 'Certification saved to Firestore.');
      } catch (err) {
        console.error(err);
        onNotice('error', 'Failed to save certification.');
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display text-base font-semibold">
            Saved Certifications ({data.certifications.length})
          </h3>
          {data.certifications.length === 0 ? (
            <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8]">
              No certifications uploaded yet. Add verified courses and certificates using the form.
            </p>
          ) : (
            data.certifications.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] flex items-start justify-between gap-3"
              >
                <button type="button" onClick={() => loadCert(c)} className="text-left flex-1">
                  <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">
                    {c.issuer} · {c.completionDate}
                  </p>
                  <p className="text-sm font-semibold mt-0.5">{c.title}</p>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDelete('certifications', c.id, c.title)}
                  aria-label={`Delete certification ${c.title}`}
                  className="p-2 text-[#5F6368] hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <form onSubmit={submitCert} className="lg:col-span-7 space-y-4 p-6 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21]">
          <h3 className="font-display text-base font-semibold">
            {certId ? 'Edit Certification' : 'Upload New Certificate'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Certification Title</label>
              <input value={certTitle} onChange={(e) => setCertTitle(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Issuing Organization</label>
              <input value={certIssuer} onChange={(e) => setCertIssuer(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Completion Date</label>
              <input value={certDate} onChange={(e) => setCertDate(e.target.value)} placeholder="e.g. Nov 2026" className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Credential ID (optional)</label>
              <input value={certCredId} onChange={(e) => setCertCredId(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Verification Link (optional)</label>
              <input value={certVerifyUrl} onChange={(e) => setCertVerifyUrl(e.target.value)} placeholder="https://..." className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Certificate PDF / Image</label>
              <div className="flex gap-2">
                <input value={certFileUrl} onChange={(e) => setCertFileUrl(e.target.value)} placeholder="Upload or paste URL" className={inputClass} />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input type="file" accept=".pdf,image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'certificates', setCertFileUrl)} />
                </label>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Brief Description (optional)</label>
              <textarea rows={2} value={certDesc} onChange={(e) => setCertDesc(e.target.value)} className={inputClass} />
            </div>
          </div>
          <button type="submit" disabled={busy} className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60">
            {busy ? 'Saving...' : 'Save Certification'}
          </button>
        </form>
      </div>
    );
  }

  if (activeTab === 'education') {
    const loadEdu = (item: EducationItem) => {
      setEduId(item.id);
      setEduDegree(item.degree);
      setEduInst(item.institution);
      setEduLocation(item.location);
      setEduPeriod(item.period);
      setEduYear(item.completionYear);
      setEduScore(item.score);
      setEduCoursework(item.coursework.join(', '));
      setEduHighlights(item.highlights.join('\n'));
    };

    const submitEdu = async (e: React.FormEvent) => {
      e.preventDefault();
      setBusy(true);
      try {
        await saveEducationItem({
          id: eduId || makeSafeDocId('edu', eduDegree),
          degree: eduDegree,
          institution: eduInst,
          location: eduLocation,
          period: eduPeriod,
          completionYear: eduYear,
          score: eduScore,
          coursework: eduCoursework.split(',').filter(Boolean),
          highlights: eduHighlights.split('\n').filter(Boolean),
          sortOrder: data.education.length + 1,
        });
        await onRefresh();
        setEduId('');
        setEduDegree('');
        setEduInst('');
        setEduLocation('');
        setEduPeriod('');
        setEduYear('');
        setEduScore('');
        setEduCoursework('');
        setEduHighlights('');
        onNotice('success', 'Education record saved.');
      } catch (err) {
        console.error(err);
        onNotice('error', 'Failed to save education item.');
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display text-base font-semibold">Education ({data.education.length})</h3>
          {data.education.map((edu) => (
            <div key={edu.id} className="p-4 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] flex items-start justify-between gap-3">
              <button type="button" onClick={() => loadEdu(edu)} className="text-left flex-1">
                <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">{edu.completionYear} · {edu.score}</p>
                <p className="text-sm font-semibold mt-0.5">{edu.degree}</p>
                <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8]">{edu.institution}</p>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleDelete('education', edu.id, edu.degree)}
                aria-label={`Delete education ${edu.degree}`}
                className="p-2 text-[#5F6368] hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={submitEdu} className="lg:col-span-7 space-y-4 p-6 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21]">
          <h3 className="font-display text-base font-semibold">{eduId ? 'Edit Qualification' : 'Add Qualification'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Degree / Qualification</label>
              <input value={eduDegree} onChange={(e) => setEduDegree(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Institution</label>
              <input value={eduInst} onChange={(e) => setEduInst(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Location</label>
              <input value={eduLocation} onChange={(e) => setEduLocation(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Completion Year</label>
              <input value={eduYear} onChange={(e) => setEduYear(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Score / CGPA</label>
              <input value={eduScore} onChange={(e) => setEduScore(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Relevant Coursework (comma-separated)</label>
              <input value={eduCoursework} onChange={(e) => setEduCoursework(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Academic Highlights (one per line)</label>
              <textarea rows={3} value={eduHighlights} onChange={(e) => setEduHighlights(e.target.value)} className={inputClass} />
            </div>
          </div>
          <button type="submit" disabled={busy} className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60">
            {busy ? 'Saving...' : 'Save Education'}
          </button>
        </form>
      </div>
    );
  }

  if (activeTab === 'internship') {
    const loadDept = (item: InternshipDepartment) => {
      setDeptId(item.id);
      setDeptName(item.name);
      setDeptWeek(item.weekLabel);
      setDeptStatus(item.status);
      setDeptDates(item.dateRange);
      setDeptOverview(item.overview);
      setDeptActivities(item.activities.join('\n'));
      setDeptLearnings(item.keyLearnings.join('\n'));
      setDeptSkills(item.skills.join(', '));
      setDeptImprovements(item.improvements.join('\n'));
      setDeptMetrics(item.metricsNote);
    };

    const submitDept = async (e: React.FormEvent) => {
      e.preventDefault();
      setBusy(true);
      try {
        await saveInternshipDepartment({
          id: deptId || makeSafeDocId('dept', deptName),
          name: deptName,
          weekLabel: deptWeek || 'Rotation',
          status: deptStatus,
          dateRange: deptDates,
          overview: deptOverview,
          activities: deptActivities.split('\n').filter(Boolean),
          keyLearnings: deptLearnings.split('\n').filter(Boolean),
          skills: deptSkills.split(',').filter(Boolean),
          improvements: deptImprovements.split('\n').filter(Boolean),
          metricsNote: deptMetrics,
          sortOrder: data.internshipDepartments.length + 1,
        });
        await onRefresh();
        onNotice('success', 'Internship department updated.');
      } catch (err) {
        console.error(err);
        onNotice('error', 'Failed to save department.');
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-1">
          <h3 className="font-display text-base font-semibold mb-2">
            SMIH Departments ({data.internshipDepartments.length})
          </h3>
          {data.internshipDepartments.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => loadDept(d)}
              className="w-full text-left p-3.5 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] hover:border-[#243B53]"
            >
              <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">
                {d.weekLabel} · {d.status}
              </p>
              <p className="text-sm font-semibold mt-0.5">{d.name}</p>
            </button>
          ))}
        </div>

        <form onSubmit={submitDept} className="lg:col-span-7 space-y-4 p-6 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21]">
          <h3 className="font-display text-base font-semibold">
            {deptId ? `Edit ${deptName}` : 'Select a department on the left or add new'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Department Name</label>
              <input value={deptName} onChange={(e) => setDeptName(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Status</label>
              <select value={deptStatus} onChange={(e) => setDeptStatus(e.target.value as 'completed' | 'scheduled')} className={inputClass}>
                <option value="completed">Completed / Logged</option>
                <option value="scheduled">Scheduled in Rotation Plan</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Week Label</label>
              <input value={deptWeek} onChange={(e) => setDeptWeek(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Date Range</label>
              <input value={deptDates} onChange={(e) => setDeptDates(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Department Overview</label>
              <textarea rows={2} value={deptOverview} onChange={(e) => setDeptOverview(e.target.value)} className={inputClass} required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Activities Observed / Studied (one per line)</label>
              <textarea rows={3} value={deptActivities} onChange={(e) => setDeptActivities(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Key Learnings (one per line)</label>
              <textarea rows={3} value={deptLearnings} onChange={(e) => setDeptLearnings(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Improvement Observations (one per line)</label>
              <textarea rows={2} value={deptImprovements} onChange={(e) => setDeptImprovements(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Skills (comma-separated)</label>
              <input value={deptSkills} onChange={(e) => setDeptSkills(e.target.value)} className={inputClass} />
            </div>
          </div>
          <button type="submit" disabled={busy} className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60">
            {busy ? 'Saving...' : 'Save Department Rotation'}
          </button>
        </form>
      </div>
    );
  }

  if (activeTab === 'achievements') {
    const loadAch = (item: AchievementItem) => {
      setAchId(item.id);
      setAchTitle(item.title);
      setAchCategory(item.category);
      setAchOrg(item.organization);
      setAchDate(item.date);
      setAchMetric(item.metric);
      setAchSummary(item.summary);
    };

    const submitAch = async (e: React.FormEvent) => {
      e.preventDefault();
      setBusy(true);
      try {
        await saveAchievementItem({
          id: achId || makeSafeDocId('ach', achTitle),
          title: achTitle,
          category: achCategory,
          organization: achOrg,
          date: achDate,
          metric: achMetric,
          summary: achSummary,
          sortOrder: data.achievements.length + 1,
        });
        await onRefresh();
        setAchId('');
        setAchTitle('');
        setAchOrg('');
        setAchDate('');
        setAchMetric('');
        setAchSummary('');
        onNotice('success', 'Achievement saved.');
      } catch (err) {
        console.error(err);
        onNotice('error', 'Failed to save achievement.');
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display text-base font-semibold">Achievements ({data.achievements.length})</h3>
          {data.achievements.map((a) => (
            <div key={a.id} className="p-4 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] flex items-start justify-between gap-3">
              <button type="button" onClick={() => loadAch(a)} className="text-left flex-1">
                <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">{a.category} · {a.date}</p>
                <p className="text-sm font-semibold mt-0.5">{a.title}</p>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleDelete('achievements', a.id, a.title)}
                aria-label={`Delete achievement ${a.title}`}
                className="p-2 text-[#5F6368] hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={submitAch} className="lg:col-span-7 space-y-4 p-6 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21]">
          <h3 className="font-display text-base font-semibold">{achId ? 'Edit Achievement' : 'Add Achievement'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Title</label>
              <input value={achTitle} onChange={(e) => setAchTitle(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Category</label>
              <select value={achCategory} onChange={(e) => setAchCategory(e.target.value as AchievementCategory)} className={inputClass}>
                {ACHIEVEMENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Date</label>
              <input value={achDate} onChange={(e) => setAchDate(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Organization</label>
              <input value={achOrg} onChange={(e) => setAchOrg(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Verified Metric (optional)</label>
              <input value={achMetric} onChange={(e) => setAchMetric(e.target.value)} placeholder="e.g. 8.78 CGPA" className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Summary</label>
              <textarea rows={3} value={achSummary} onChange={(e) => setAchSummary(e.target.value)} className={inputClass} required />
            </div>
          </div>
          <button type="submit" disabled={busy} className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60">
            {busy ? 'Saving...' : 'Save Achievement'}
          </button>
        </form>
      </div>
    );
  }

  // Gallery / Personal Interests
  const loadInterest = (item: InterestItem) => {
    setIntId(item.id);
    setIntTitle(item.title);
    setIntCaption(item.caption);
    setIntDesc(item.description);
    setIntImageUrl(item.imageUrl);
  };

  const submitInterest = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveInterestItem({
        id: intId || makeSafeDocId('int', intTitle),
        title: intTitle,
        caption: intCaption,
        description: intDesc,
        imageUrl: intImageUrl,
        sortOrder: data.interests.length + 1,
      });
      await onRefresh();
      setIntId('');
      setIntTitle('');
      setIntCaption('');
      setIntDesc('');
      setIntImageUrl('');
      onNotice('success', 'Gallery item saved.');
    } catch (err) {
      console.error(err);
      onNotice('error', 'Failed to save gallery item.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-3">
        <h3 className="font-display text-base font-semibold">Beyond Work Gallery ({data.interests.length})</h3>
        {data.interests.map((item) => (
          <div key={item.id} className="p-4 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] flex items-start justify-between gap-3">
            <button type="button" onClick={() => loadInterest(item)} className="text-left flex-1">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8] mt-0.5">{item.caption}</p>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleDelete('interests', item.id, item.title)}
              aria-label={`Delete gallery item ${item.title}`}
              className="p-2 text-[#5F6368] hover:text-red-600"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={submitInterest} className="lg:col-span-7 space-y-4 p-6 rounded-md border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21]">
        <h3 className="font-display text-base font-semibold">{intId ? 'Edit Gallery Item' : 'Add Portfolio Image / Interest'}</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-1">Title</label>
            <input value={intTitle} onChange={(e) => setIntTitle(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Caption</label>
            <input value={intCaption} onChange={(e) => setIntCaption(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Reflection / Description</label>
            <textarea rows={2} value={intDesc} onChange={(e) => setIntDesc(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Image URL or Upload</label>
            <div className="flex gap-2">
              <input value={intImageUrl} onChange={(e) => setIntImageUrl(e.target.value)} placeholder="/src/assets/images/... or https://..." className={inputClass} />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 cursor-pointer whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'images', setIntImageUrl)} />
              </label>
            </div>
          </div>
        </div>
        <button type="submit" disabled={busy} className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60">
          {busy ? 'Saving...' : 'Save Gallery Item'}
        </button>
      </form>
    </div>
  );
}

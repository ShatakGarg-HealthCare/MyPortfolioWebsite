import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Database,
  LogIn,
  LogOut,
  Mail,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from '../../firebase/config';
import {
  deleteContactSubmission,
  fetchContactSubmissions,
  savePortfolioSettings,
  seedDefaultPortfolioToFirestore,
  updateContactStatus,
  uploadPortfolioFile,
} from '../../firebase/portfolioService';
import type {
  ContactStatus,
  ContactSubmission,
  PortfolioData,
  PortfolioSettings,
} from '../../types/portfolio';
import { AdminCollectionsPanel, type AdminTab } from './AdminCollectionsPanel';

interface AdminDashboardProps {
  data: PortfolioData;
  isSeededInFirestore: boolean;
  onRefresh: () => Promise<void>;
  onClose: () => void;
}

const TABS: Array<{ id: AdminTab; label: string }> = [
  { id: 'profile', label: 'Profile & CV' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'internship', label: 'Internship' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'messages', label: 'Messages' },
];

const inputClass =
  'w-full px-3 py-2 text-sm rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0]';

export function AdminDashboard({
  data,
  isSeededInFirestore,
  onRefresh,
  onClose,
}: AdminDashboardProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [settingsDraft, setSettingsDraft] = useState<PortfolioSettings>(data.settings);
  const [aboutText, setAboutText] = useState(data.settings.aboutParagraphs.join('\n\n'));
  const [messages, setMessages] = useState<ContactSubmission[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const isAuthorizedAdmin = Boolean(
    user && user.email === ADMIN_EMAIL && user.emailVerified
  );

  useEffect(() => {
    setSettingsDraft(data.settings);
    setAboutText(data.settings.aboutParagraphs.join('\n\n'));
  }, [data.settings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isAuthorizedAdmin || activeTab !== 'messages') return;
    let active = true;
    setLoadingMessages(true);
    fetchContactSubmissions()
      .then((items) => {
        if (active) setMessages(items);
      })
      .catch((err) => {
        console.error(err);
        if (active) {
          setNotice({ type: 'error', text: 'Unable to load contact submissions from Firestore.' });
        }
      })
      .finally(() => {
        if (active) setLoadingMessages(false);
      });
    return () => {
      active = false;
    };
  }, [isAuthorizedAdmin, activeTab]);

  const handleSignIn = async () => {
    setNotice(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      setNotice({
        type: 'error',
        text: 'Google Sign-In was cancelled or blocked by the browser popup settings.',
      });
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setMessages([]);
  };

  const handleSeedFirestore = async () => {
    setBusy(true);
    setNotice(null);
    try {
      await seedDefaultPortfolioToFirestore();
      await onRefresh();
      setNotice({
        type: 'success',
        text: 'Initial verified CV and SMIH logbook data synced to Firestore.',
      });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: 'Could not sync seed data to Firestore.' });
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      const paragraphs = aboutText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);
      await savePortfolioSettings({
        ...settingsDraft,
        aboutParagraphs: paragraphs.length > 0 ? paragraphs : data.settings.aboutParagraphs,
      });
      await onRefresh();
      setNotice({ type: 'success', text: 'Profile and CV settings saved to Firestore.' });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: 'Failed to save profile settings.' });
    } finally {
      setBusy(false);
    }
  };

  const handleAssetUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    folder: 'resumes' | 'images',
    field: 'resumeUrl' | 'profileImageUrl'
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setNotice(null);
    try {
      const url = await uploadPortfolioFile(file, folder);
      setSettingsDraft((prev) => ({
        ...prev,
        [field]: url,
        ...(field === 'resumeUrl' ? { resumeFileName: file.name } : {}),
      }));
      setNotice({
        type: 'success',
        text: `Uploaded ${file.name}. Click "Save Profile & CV" to publish.`,
      });
    } catch (err) {
      console.error(err);
      setNotice({
        type: 'error',
        text: 'Storage upload failed. Verify Firebase Storage rules or paste a direct file URL instead.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    try {
      await updateContactStatus(id, status);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: 'Failed to update inquiry status.' });
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteContactSubmission(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setNotice({ type: 'success', text: 'Inquiry deleted.' });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: 'Failed to delete inquiry.' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0]">
      <header className="sticky top-0 z-30 border-b border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-[#F8F8F6]/95 dark:bg-[#121417]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>
            <span className="text-[#202124]/20 dark:text-[#F1F2F0]/20" aria-hidden="true">
              |
            </span>
            <h1 className="font-display text-base font-bold whitespace-nowrap">
              Portfolio Admin
            </h1>
          </div>

          {user && (
            <div className="flex items-center gap-3 text-xs">
              <span className="hidden sm:inline text-[#5F6368] dark:text-[#9BA1A8]">
                {user.email}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 hover:border-[#243B53]"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {!authReady ? (
          <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8]">Checking authentication...</p>
        ) : !isAuthorizedAdmin ? (
          <div className="max-w-md mx-auto border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-8">
            <div className="w-10 h-10 rounded-md bg-[#243B53] text-[#F8F8F6] flex items-center justify-center mb-5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-2">Administrator Access</h2>
            <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] leading-relaxed mb-6">
              Administrative editing, CV uploads, and contact inquiry inbox are restricted to the verified portfolio owner ({ADMIN_EMAIL}). Public visitors cannot access administrative controls.
            </p>

            {user && !isAuthorizedAdmin && (
              <div className="mb-5 p-3.5 rounded-md border border-red-200 dark:border-red-800 bg-red-50/70 dark:bg-red-950/40 text-xs text-red-900 dark:text-red-200">
                Signed in as <strong>{user.email}</strong>, which is not authorized for admin mutations. Please sign out and sign in with {ADMIN_EMAIL}.
              </div>
            )}

            {notice && (
              <div className="mb-5 p-3.5 rounded-md border border-red-200 dark:border-red-800 bg-red-50/70 dark:bg-red-950/40 text-xs text-red-900 dark:text-red-200">
                {notice.text}
              </div>
            )}

            <button
              type="button"
              onClick={handleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign in with Google</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#202124]/12 dark:border-[#F1F2F0]/12">
              <div>
                <h2 className="font-display text-2xl font-bold">Content &amp; Inquiries Manager</h2>
                <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1">
                  Changes persist directly to Firestore and update the public portfolio immediately.
                </p>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={handleSeedFirestore}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 hover:border-[#243B53] dark:hover:border-[#9FB7D0] whitespace-nowrap"
              >
                <Database className="w-3.5 h-3.5" />
                <span>
                  {isSeededInFirestore ? 'Re-sync Verified Seed Data' : 'Initialize Firestore with CV & Logbook'}
                </span>
              </button>
            </div>

            {notice && (
              <div
                role="status"
                className={`flex items-start gap-2.5 p-3.5 rounded-md text-xs sm:text-sm border ${
                  notice.type === 'success'
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-red-50/80 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-900 dark:text-red-200'
                }`}
              >
                {notice.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{notice.text}</span>
              </div>
            )}

            <div
              role="tablist"
              aria-label="Admin sections"
              className="flex flex-wrap items-center gap-1.5 border-b border-[#202124]/12 dark:border-[#F1F2F0]/12 pb-4"
            >
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setNotice(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#243B53] text-[#F8F8F6]'
                      : 'text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0] hover:bg-[#202124]/5 dark:hover:bg-[#F1F2F0]/8'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="p-6 sm:p-8 rounded-lg border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium mb-1">Full Name</label>
                    <input
                      value={settingsDraft.name}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, name: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Role Subtitle</label>
                    <input
                      value={settingsDraft.roleSubtitle}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, roleSubtitle: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">Hero Headline</label>
                    <input
                      value={settingsDraft.headline}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, headline: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">Hero Introduction</label>
                    <textarea
                      rows={3}
                      value={settingsDraft.intro}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, intro: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">Professional Philosophy</label>
                    <textarea
                      rows={2}
                      value={settingsDraft.philosophy}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, philosophy: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">
                      About Biography (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={6}
                      value={aboutText}
                      onChange={(e) => setAboutText(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Email</label>
                    <input
                      type="email"
                      value={settingsDraft.email}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, email: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Phone</label>
                    <input
                      value={settingsDraft.phone}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phone: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Location</label>
                    <input
                      value={settingsDraft.location}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, location: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">LinkedIn URL</label>
                    <input
                      value={settingsDraft.linkedinUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, linkedinUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Instagram URL (optional)</label>
                    <input
                      value={settingsDraft.instagramUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">GitHub URL (optional)</label>
                    <input
                      value={settingsDraft.githubUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, githubUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">
                      Profile Photograph (Upload or paste URL)
                    </label>
                    <div className="flex gap-2">
                      <input
                        value={settingsDraft.profileImageUrl}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, profileImageUrl: e.target.value })
                        }
                        placeholder="https://..."
                        className={inputClass}
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 cursor-pointer whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleAssetUpload(e, 'images', 'profileImageUrl')}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">
                      Resume / CV PDF (Upload replacement or keep current CV)
                    </label>
                    <div className="flex gap-2">
                      <input
                        value={settingsDraft.resumeUrl}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, resumeUrl: e.target.value })
                        }
                        className={inputClass}
                        required
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 cursor-pointer whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload PDF</span>
                        <input
                          type="file"
                          accept=".pdf"
                          className="hidden"
                          onChange={(e) => handleAssetUpload(e, 'resumes', 'resumeUrl')}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="px-6 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] disabled:opacity-60"
                >
                  {busy ? 'Saving...' : 'Save Profile & CV'}
                </button>
              </form>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">
                    Contact Form Submissions ({messages.length})
                  </h3>
                </div>

                {loadingMessages ? (
                  <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8]">Loading inquiries...</p>
                ) : messages.length === 0 ? (
                  <div className="p-8 rounded-lg border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] text-sm text-[#5F6368] dark:text-[#9BA1A8]">
                    No contact inquiries received yet.
                  </div>
                ) : (
                  messages.map((msg) => (
                    <article
                      key={msg.id}
                      className="p-6 rounded-lg border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-white dark:bg-[#1A1D21] space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="font-display text-base font-bold">{msg.subject}</p>
                          <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8] mt-0.5">
                            {msg.name} ·{' '}
                            <a href={`mailto:${msg.email}`} className="underline">
                              {msg.email}
                            </a>
                            {msg.createdAt ? ` · ${new Date(msg.createdAt).toLocaleString()}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <label htmlFor={`status-${msg.id}`} className="sr-only">
                            Status for inquiry from {msg.name}
                          </label>
                          <select
                            id={`status-${msg.id}`}
                            value={msg.status}
                            onChange={(e) =>
                              handleStatusChange(msg.id, e.target.value as ContactStatus)
                            }
                            className="px-2.5 py-1.5 text-xs rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417]"
                          >
                            <option value="new">New</option>
                            <option value="read">Read</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>

                          <a
                            href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                            aria-label={`Reply to ${msg.name}`}
                            className="p-2 rounded-md border border-[#202124]/15 dark:border-[#F1F2F0]/15 hover:border-[#243B53]"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>

                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(msg.id)}
                            aria-label={`Delete inquiry from ${msg.name}`}
                            className="p-2 rounded-md border border-[#202124]/15 dark:border-[#F1F2F0]/15 text-[#5F6368] hover:text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-[#3C4043] dark:text-[#C5CAD0] whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </article>
                  ))
                )}
              </div>
            )}

            {activeTab !== 'profile' && activeTab !== 'messages' && (
              <AdminCollectionsPanel
                activeTab={activeTab}
                data={data}
                onRefresh={onRefresh}
                onNotice={(type, text) => setNotice({ type, text })}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}

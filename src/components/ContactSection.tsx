import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { submitContactInquiry } from '../firebase/portfolioService';
import type { PortfolioSettings } from '../types/portfolio';
import { validateContactForm } from '../utils/portfolioLogic';

interface ContactSectionProps {
  settings: PortfolioSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<'name' | 'email' | 'subject' | 'message', string>>
  >({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedbackMessage('');

    const validation = validateContactForm({ name, email, subject, message, honeypot });

    if (validation.isSpam) {
      setSubmitState('success');
      setFeedbackMessage('Thank you. Your message has been received.');
      return;
    }

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitState('error');
      setFeedbackMessage('Please review the highlighted fields before sending.');
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < 10_000) {
      setSubmitState('error');
      setFeedbackMessage('Please wait a few seconds before sending another inquiry.');
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    try {
      await submitContactInquiry({ name, email, subject, message });
      setLastSubmitAt(Date.now());
      setSubmitState('success');
      setFeedbackMessage(
        'Thank you for reaching out. Your inquiry has been securely recorded and will be reviewed shortly.'
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setSubmitState('error');
      setFeedbackMessage(
        `Unable to submit right now. You may email ${settings.email} directly while connectivity is restored.`
      );
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
              10. Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0] mb-5">
              Connect for Hospital Operations, Quality &amp; Consulting Roles
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#5F6368] dark:text-[#A4AAB2] mb-10">
              Open to full-time Hospital Operations, Patient Services, Quality Executive, and Healthcare Consulting opportunities as well as professional conversations.
            </p>

            <div className="space-y-4 pt-6 border-t border-[#202124]/12 dark:border-[#F1F2F0]/12 text-sm">
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 text-[#202124] dark:text-[#F1F2F0] hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#243B53] dark:text-[#9FB7D0] shrink-0" />
                <span>{settings.email}</span>
              </a>

              {settings.phone && (
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-[#202124] dark:text-[#F1F2F0] hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#243B53] dark:text-[#9FB7D0] shrink-0" />
                  <span>{settings.phone}</span>
                </a>
              )}

              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-[#202124] dark:text-[#F1F2F0] hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#243B53] dark:text-[#9FB7D0] shrink-0" />
                  <span>{settings.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}</span>
                </a>
              )}

              <div className="flex items-center gap-3 text-[#5F6368] dark:text-[#9BA1A8]">
                <MapPin className="w-4 h-4 text-[#243B53] dark:text-[#9FB7D0] shrink-0" />
                <span>{settings.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-6 sm:p-8 space-y-5"
            >
              {/* Hidden honeypot field for basic spam mitigation */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#202124] dark:text-[#F1F2F0] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#202124] dark:text-[#F1F2F0] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="name@organization.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#202124] dark:text-[#F1F2F0] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={180}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Role inquiry, hospital administration discussion, or networking"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0]"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#202124] dark:text-[#F1F2F0] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  maxLength={3000}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share details regarding the role, organization, or topic you would like to discuss."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#202124]/18 dark:border-[#F1F2F0]/18 bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0] resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedbackMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-3.5 rounded-md text-xs sm:text-sm border ${
                    submitState === 'success'
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-red-50/80 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-900 dark:text-red-200'
                  }`}
                >
                  {submitState === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8]">
                  Stored securely via Firestore with admin-only access.
                </p>
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] dark:bg-[#2E4B68] dark:hover:bg-[#3A5C7E] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitState === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

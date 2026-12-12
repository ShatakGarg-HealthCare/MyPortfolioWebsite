import { useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import type { EducationItem, PortfolioSettings } from '../types/portfolio';

interface ResumeSectionProps {
  settings: PortfolioSettings;
  education: EducationItem[];
}

export function ResumeSection({ settings, education }: ResumeSectionProps) {
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');

  return (
    <section
      id="resume"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
              09. Resume &amp; Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
              Curriculum Vitae
            </h2>
            <p className="text-sm sm:text-base text-[#5F6368] dark:text-[#A4AAB2] mt-2">
              Source-of-truth CV for recruitment teams, hospital administrators, and healthcare consulting leads.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={settings.resumeUrl}
              download={settings.resumeFileName || 'Shatak_Garg_CV.pdf'}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] dark:bg-[#2E4B68] dark:hover:bg-[#3A5C7E] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>

            <a
              href={settings.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 text-[#202124] dark:text-[#F1F2F0] hover:border-[#243B53] dark:hover:border-[#9FB7D0] transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Resume</span>
            </a>
          </div>
        </div>

        <div className="border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10 flex flex-wrap items-center justify-between gap-4 bg-[#F3F3F0] dark:bg-[#16191D]">
            <div className="flex items-center gap-2 text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">
              <FileText className="w-4 h-4 text-[#243B53] dark:text-[#9FB7D0]" />
              <span>{settings.resumeFileName || 'Shatak_Garg_CV.pdf'}</span>
            </div>

            <div
              role="tablist"
              aria-label="Resume preview format"
              className="inline-flex items-center gap-1 p-0.5 rounded-md bg-[#E5E5E0] dark:bg-[#22262C]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'summary'}
                onClick={() => setViewMode('summary')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  viewMode === 'summary'
                    ? 'bg-white dark:bg-[#243B53] text-[#202124] dark:text-[#F8F8F6]'
                    : 'text-[#5F6368] dark:text-[#9BA1A8]'
                }`}
              >
                Structured Summary
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  viewMode === 'pdf'
                    ? 'bg-white dark:bg-[#243B53] text-[#202124] dark:text-[#F8F8F6]'
                    : 'text-[#5F6368] dark:text-[#9BA1A8]'
                }`}
              >
                PDF Preview
              </button>
            </div>
          </div>

          {viewMode === 'pdf' ? (
            <div className="bg-[#ECECE8] dark:bg-[#121417]">
              <object
                data={`${settings.resumeUrl}#view=FitH`}
                type="application/pdf"
                aria-label={`${settings.name} Resume PDF preview`}
                className="w-full h-[560px] sm:h-[700px] block"
              >
                <div className="p-8 text-center">
                  <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] mb-4">
                    Inline PDF preview is unavailable in this browser. You can open or download the full PDF directly.
                  </p>
                  <a
                    href={settings.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6]"
                  >
                    <span>Open Resume PDF</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </object>
            </div>
          ) : (
            <div className="p-6 sm:p-10 max-w-3xl mx-auto space-y-6 text-sm text-[#3C4043] dark:text-[#C5CAD0]">
              <div className="pb-5 border-b border-[#202124]/12 dark:border-[#F1F2F0]/12">
                <h3 className="font-display text-2xl font-bold text-[#202124] dark:text-[#F1F2F0]">
                  {settings.name}
                </h3>
                <p className="text-sm text-[#243B53] dark:text-[#9FB7D0] font-medium mt-1">
                  {settings.roleSubtitle}
                </p>
                <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8] mt-2">
                  {settings.location} · {settings.email}
                  {settings.phone ? ` · ${settings.phone}` : ''}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] mb-2">
                  Professional Summary
                </h4>
                <p className="leading-relaxed">{settings.intro}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] mb-2">
                  Internship Experience
                </h4>
                <p className="font-semibold text-[#202124] dark:text-[#F1F2F0]">
                  Hospital Administration Intern — Shri Mahant Indiresh Hospital (SMIH), Dehradun
                </p>
                <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8] mb-2">
                  October 2026 – December 2026
                </p>
                <ul className="space-y-1.5 leading-relaxed">
                  <li>— OPD Operations: Studied outpatient journey from registration/UHID to queue management and waiting-time drivers.</li>
                  <li>— IPD &amp; Bed Management: Followed admission, discharge, transfer, bed allocation, BOR, ALOS, and turnover interval indicators.</li>
                  <li>— Emergency &amp; Critical Care: Observed triage prioritisation, MLC documentation, crash-cart readiness, and emergency drug inventory.</li>
                  <li>— Hospital Administration: Gained exposure to MRD, HIS, nursing administration, clinical documentation, and TPA/ECHS workflows.</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] mb-2">
                  Education
                </h4>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#202124] dark:text-[#F1F2F0]">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8]">
                          {edu.institution}, {edu.location}
                        </p>
                      </div>
                      <p className="text-xs font-mono text-[#202124] dark:text-[#F1F2F0] tabular-nums">
                        {edu.completionYear} {edu.score ? `· ${edu.score}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {settings.logbookUrl && (
            <div className="px-5 py-3.5 border-t border-[#202124]/10 dark:border-[#F1F2F0]/10 bg-[#F8F8F6] dark:bg-[#16191D] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5F6368] dark:text-[#9BA1A8]">
              <span>Supporting practical training documentation available for verification.</span>
              <a
                href={settings.logbookUrl}
                download="SMIH_Hospital_Administration_Practical_Logbook.pdf"
                className="font-medium text-[#243B53] dark:text-[#9FB7D0] hover:underline underline-offset-4"
              >
                Download SMIH Practical Logbook PDF
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

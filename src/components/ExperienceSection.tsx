import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { InternshipDepartment } from '../types/portfolio';
import { summarizeInternshipProgress } from '../utils/portfolioLogic';

interface ExperienceSectionProps {
  departments: InternshipDepartment[];
  logbookUrl: string;
}

export function ExperienceSection({ departments, logbookUrl }: ExperienceSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'scheduled'>('all');
  const [selectedId, setSelectedId] = useState<string>(departments[0]?.id ?? '');

  const progress = useMemo(() => summarizeInternshipProgress(departments), [departments]);

  const filteredDepartments = useMemo(() => {
    if (statusFilter === 'all') return departments;
    return departments.filter((dept) => dept.status === statusFilter);
  }, [departments, statusFilter]);

  const activeDepartment =
    filteredDepartments.find((dept) => dept.id === selectedId) ?? filteredDepartments[0];

  return (
    <section
      id="experience"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
              03. Professional Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
              Hospital Administration Intern
            </h2>
            <p className="text-base sm:text-lg text-[#5F6368] dark:text-[#A4AAB2] mt-2">
              Shri Mahant Indiresh Hospital (SMIH), Dehradun <span aria-hidden="true">·</span>{' '}
              October – December 2026
            </p>
          </div>

          {logbookUrl && (
            <a
              href={logbookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 text-[#202124] dark:text-[#F1F2F0] hover:border-[#243B53] dark:hover:border-[#9FB7D0] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Open Practical Logbook PDF</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-[#202124]/12 dark:border-[#F1F2F0]/12 mb-10 text-sm">
          <div>
            <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">Hospital Profile</p>
            <p className="font-medium text-[#202124] dark:text-[#F1F2F0] mt-1">
              Approx. 1,250-Bed Multispecialty Teaching Hospital
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">Accreditation</p>
            <p className="font-medium text-[#202124] dark:text-[#F1F2F0] mt-1">
              NABH &amp; NABL Accredited · 24×7 Emergency
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">Training Window</p>
            <p className="font-medium text-[#202124] dark:text-[#F1F2F0] mt-1 tabular-nums">
              12 Oct – 12 Dec 2026 (2 Months)
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">Faculty Supervision</p>
            <p className="font-medium text-[#202124] dark:text-[#F1F2F0] mt-1">
              Dr. Bincy Pothen · DPU Pune
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Filter internship rotations by completion status"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#ECECE8] dark:bg-[#1A1D21] border border-[#202124]/10 dark:border-[#F1F2F0]/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'all'}
              onClick={() => setStatusFilter('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === 'all'
                  ? 'bg-white dark:bg-[#243B53] text-[#202124] dark:text-[#F8F8F6] shadow-xs'
                  : 'text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0]'
              }`}
            >
              All Departments ({progress.total})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'completed'}
              onClick={() => setStatusFilter('completed')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === 'completed'
                  ? 'bg-white dark:bg-[#243B53] text-[#202124] dark:text-[#F8F8F6] shadow-xs'
                  : 'text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0]'
              }`}
            >
              Logged Rotations ({progress.completed})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'scheduled'}
              onClick={() => setStatusFilter('scheduled')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === 'scheduled'
                  ? 'bg-white dark:bg-[#243B53] text-[#202124] dark:text-[#F8F8F6] shadow-xs'
                  : 'text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0]'
              }`}
            >
              Scheduled Plan ({progress.scheduled})
            </button>
          </div>

          <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8]">
            Distinguishes documented observational rotations (Days 1–27) from scheduled rotation-plan units.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            role="tablist"
            aria-label="SMIH Hospital departments"
            className="lg:col-span-4 border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] divide-y divide-[#202124]/8 dark:divide-[#F1F2F0]/8 overflow-hidden"
          >
            {filteredDepartments.map((dept, index) => {
              const isSelected = activeDepartment?.id === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(dept.id)}
                  className={`w-full text-left px-4 py-3.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#243B53] ${
                    isSelected
                      ? 'bg-[#243B53] text-[#F8F8F6]'
                      : 'hover:bg-[#F8F8F6] dark:hover:bg-[#22262C] text-[#202124] dark:text-[#F1F2F0]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-sm leading-snug">
                      <span
                        className={`font-mono text-xs mr-2 tabular-nums ${
                          isSelected
                            ? 'text-[#F8F8F6]/70'
                            : 'text-[#5F6368] dark:text-[#9BA1A8]'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>{' '}
                      {dept.name}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 pl-6 ${
                      isSelected
                        ? 'text-[#F8F8F6]/80'
                        : 'text-[#5F6368] dark:text-[#9BA1A8]'
                    }`}
                  >
                    {dept.weekLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {activeDepartment && (
            <div
              role="tabpanel"
              aria-label={`${activeDepartment.name} rotation details`}
              className="lg:col-span-8 border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-6 sm:p-8"
            >
              <div className="pb-6 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8] mb-2">
                  <span>{activeDepartment.weekLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDepartment.dateRange}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#243B53] dark:text-[#9FB7D0] font-medium">
                    {activeDepartment.status === 'completed'
                      ? 'Documented Observational Log'
                      : 'Scheduled in SMIH Rotation Plan'}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] dark:text-[#F1F2F0]">
                  {activeDepartment.name}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
                  {activeDepartment.overview}
                </p>

                {activeDepartment.metricsNote && (
                  <p className="mt-4 text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] tabular-nums">
                    {activeDepartment.metricsNote}
                  </p>
                )}
              </div>

              <div className="py-6 space-y-7">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-3">
                    Responsibilities &amp; Activities Observed / Studied
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
                    {activeDepartment.activities.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span aria-hidden="true" className="text-[#243B53] dark:text-[#9FB7D0]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#202124]/8 dark:border-[#F1F2F0]/8">
                  <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-3">
                    Key Operational Learning
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
                    {activeDepartment.keyLearnings.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span aria-hidden="true" className="text-[#243B53] dark:text-[#9FB7D0]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeDepartment.improvements.length > 0 && (
                  <div className="pt-6 border-t border-[#202124]/8 dark:border-[#F1F2F0]/8">
                    <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-3">
                      Documented Process Improvement Observations
                    </h4>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
                      {activeDepartment.improvements.map((item, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span aria-hidden="true" className="text-[#243B53] dark:text-[#9FB7D0]">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-6 border-t border-[#202124]/8 dark:border-[#F1F2F0]/8">
                  <h4 className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8] mb-2">
                    Hospital Management Competencies Developed
                  </h4>
                  <p className="text-sm font-medium text-[#202124] dark:text-[#F1F2F0] leading-relaxed">
                    {activeDepartment.skills.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import type { PortfolioSettings } from '../types/portfolio';

interface AboutSectionProps {
  settings: PortfolioSettings;
}

const FOCUS_AREAS = [
  {
    index: '01',
    title: 'Hospital Administration',
    detail: 'Executive hierarchy, policy governance, and interdepartmental coordination.',
  },
  {
    index: '02',
    title: 'Healthcare Operations Management',
    detail: 'OPD throughput, IPD bed utilization (BOR, ALOS, BTI), and emergency workflow mapping.',
  },
  {
    index: '03',
    title: 'Quality Management & NABH Accreditation',
    detail: 'Documentation audits, patient safety checklists, ISBAR handovers, and DPDP privacy.',
  },
  {
    index: '04',
    title: 'Healthcare Consulting & Strategy',
    detail: 'Hospital Systems Thinking, KPI monitoring, and evidence-backed operational improvements.',
  },
  {
    index: '05',
    title: 'Patient Experience & Process Improvement',
    detail: 'Structured patient satisfaction surveys, waiting-time diagnostics, and staff communication.',
  },
];

export function AboutSection({ settings }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
              01. About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0] mb-8">
              Bridging life-sciences literacy with operational hospital rigor.
            </h2>

            <figure className="py-6 border-y border-[#202124]/12 dark:border-[#F1F2F0]/12">
              <blockquote className="text-base sm:text-lg leading-relaxed font-medium text-[#202124] dark:text-[#F1F2F0]">
                &ldquo;{settings.philosophy}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">
                Professional Statement · {settings.name}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15.5px] leading-[1.72] text-[#3C4043] dark:text-[#C5CAD0]">
            {settings.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[68ch]">
                {paragraph}
              </p>
            ))}

            <div className="pt-8 mt-8 border-t border-[#202124]/10 dark:border-[#F1F2F0]/10">
              <h3 className="font-display text-lg font-semibold text-[#202124] dark:text-[#F1F2F0] mb-5">
                Core Professional Focus
              </h3>
              <div className="divide-y divide-[#202124]/10 dark:divide-[#F1F2F0]/10">
                {FOCUS_AREAS.map((area) => (
                  <div key={area.index} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#243B53] dark:text-[#9FB7D0] tabular-nums">
                        {area.index}
                      </span>
                      <span className="font-medium text-sm text-[#202124] dark:text-[#F1F2F0]">
                        {area.title}
                      </span>
                    </div>
                    <p className="sm:col-span-7 text-sm text-[#5F6368] dark:text-[#9BA1A8]">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

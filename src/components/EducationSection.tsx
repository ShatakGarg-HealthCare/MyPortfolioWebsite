import type { EducationItem } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
            02. Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
            Academic Foundation
          </h2>
        </div>

        <div className="divide-y divide-[#202124]/12 dark:divide-[#F1F2F0]/12 border-t border-[#202124]/12 dark:border-[#F1F2F0]/12">
          {education.map((item) => (
            <article key={item.id} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-sm font-medium text-[#243B53] dark:text-[#9FB7D0] tabular-nums">
                  {item.period || item.completionYear}
                </p>
                <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1">
                  Completed {item.completionYear}
                </p>
                {item.score && (
                  <p className="font-mono text-sm font-medium text-[#202124] dark:text-[#F1F2F0] mt-3 tabular-nums">
                    {item.score}
                  </p>
                )}
              </div>

              <div className="lg:col-span-9">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202124] dark:text-[#F1F2F0]">
                  {item.degree}
                </h3>
                <p className="text-sm sm:text-base text-[#5F6368] dark:text-[#A4AAB2] mt-1.5">
                  {item.institution} <span aria-hidden="true">·</span> {item.location}
                </p>

                {item.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span aria-hidden="true" className="text-[#243B53] dark:text-[#9FB7D0] mt-0.5">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.coursework.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#202124]/8 dark:border-[#F1F2F0]/8">
                    <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8] mb-2">
                      Relevant Coursework
                    </p>
                    <p className="text-sm leading-relaxed text-[#3C4043] dark:text-[#B8BEC6]">
                      {item.coursework.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

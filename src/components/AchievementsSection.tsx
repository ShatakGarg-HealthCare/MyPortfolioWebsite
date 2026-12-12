import type { AchievementItem } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
            07. Achievements &amp; Milestones
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
            Academic &amp; Internship Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">
                    {item.category} <span aria-hidden="true">·</span> {item.date}
                  </span>
                  {item.metric && (
                    <span className="font-mono text-sm font-semibold text-[#243B53] dark:text-[#9FB7D0] tabular-nums whitespace-nowrap shrink-0">
                      {item.metric}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#202124] dark:text-[#F1F2F0] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8] mt-1.5">
                  {item.organization}
                </p>

                <p className="text-sm leading-relaxed text-[#3C4043] dark:text-[#C5CAD0] mt-4">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

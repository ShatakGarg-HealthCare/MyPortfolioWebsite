import type { SkillCategory } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillCategory[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
            05. Skills &amp; Expertise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
            Verified Operational &amp; Analytical Capabilities
          </h2>
          <p className="text-sm sm:text-base text-[#5F6368] dark:text-[#A4AAB2] mt-3">
            Competencies supported directly by MBA coursework, primary healthcare research, and documented SMIH practical rotations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {skills.map((category, index) => (
            <div
              key={category.id}
              className="pt-6 border-t border-[#202124]/15 dark:border-[#F1F2F0]/15"
            >
              <p className="font-mono text-xs text-[#243B53] dark:text-[#9FB7D0] tabular-nums mb-2">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display text-lg font-bold text-[#202124] dark:text-[#F1F2F0]">
                {category.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1.5 mb-5 leading-relaxed">
                {category.summary}
              </p>
              <ul className="space-y-2 text-sm text-[#202124] dark:text-[#E2E5E9]">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="py-1.5 border-b border-[#202124]/6 dark:border-[#F1F2F0]/6 last:border-b-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

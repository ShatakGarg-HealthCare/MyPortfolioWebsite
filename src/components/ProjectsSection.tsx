import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { filterProjects } from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Healthcare Research',
  'Patient Flow & Experience',
  'Bed Management',
  'Healthcare Quality',
  'Hospital Administration',
  'Hospital Operations',
];

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const availableCategories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return CATEGORIES.filter((cat) => cat === 'All' || present.has(cat));
  }, [projects]);

  const filteredProjects = useMemo(
    () => filterProjects(projects, selectedCategory, searchQuery),
    [projects, selectedCategory, searchQuery]
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
              04. Projects &amp; Case Studies
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
              Research &amp; Operational Case Studies
            </h2>
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects and case studies
            </label>
            <Search className="w-4 h-4 text-[#5F6368] dark:text-[#9BA1A8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, KPI, or tool..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-md border border-[#202124]/15 dark:border-[#F1F2F0]/15 bg-white dark:bg-[#1A1D21] text-[#202124] dark:text-[#F1F2F0] placeholder:text-[#5F6368] dark:placeholder:text-[#8A9199] focus:outline-none focus:border-[#243B53] dark:focus:border-[#9FB7D0]"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 mb-10 pb-6 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
        >
          {availableCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#243B53] text-[#F8F8F6]'
                    : 'bg-transparent text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0] hover:bg-[#202124]/5 dark:hover:bg-[#F1F2F0]/8'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="py-14 text-center border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] px-6">
            <p className="font-display text-lg font-semibold text-[#202124] dark:text-[#F1F2F0]">
              No matching case studies found
            </p>
            <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1 mb-5">
              Try clearing your search keyword or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className={`flex flex-col justify-between border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-6 sm:p-7 hover:border-[#243B53]/50 dark:hover:border-[#9FB7D0]/50 transition-colors duration-150 ${
                  index === 0 && selectedCategory === 'All' && !searchQuery
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F6368] dark:text-[#9BA1A8] mb-3">
                    <span className="font-medium text-[#243B53] dark:text-[#9FB7D0]">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.organization}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202124] dark:text-[#F1F2F0] leading-snug mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#3C4043] dark:text-[#C5CAD0] mb-5 max-w-[70ch]">
                    {project.shortDescription}
                  </p>

                  <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8] leading-relaxed">
                    {project.skills.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#202124]/8 dark:border-[#F1F2F0]/8 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8]">
                    {project.roleLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Read full case study: ${project.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#243B53] dark:text-[#9FB7D0] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121417]/75 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-lg border border-[#202124]/15 dark:border-[#F1F2F0]/15 bg-[#F8F8F6] dark:bg-[#1A1D21] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10">
              <div>
                <p className="text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] mb-2">
                  {activeProject.category} · {activeProject.period} · {activeProject.organization}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[#202124] dark:text-[#F1F2F0]"
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8] mt-1.5">
                  {activeProject.roleLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study details"
                className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-[#202124]/15 dark:border-[#F1F2F0]/15 text-[#202124] dark:text-[#F1F2F0] hover:bg-[#202124]/5 dark:hover:bg-[#F1F2F0]/10 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeProject.imageUrl && (
              <div className="mt-6 rounded-md overflow-hidden border border-[#202124]/10 dark:border-[#F1F2F0]/10">
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-64 object-cover"
                />
              </div>
            )}

            <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-1.5">
                  Objective
                </h4>
                <p>{activeProject.objective}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-1.5">
                  My Contribution
                </h4>
                <p>{activeProject.contribution}</p>
              </div>

              {activeProject.methodology && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-1.5">
                    Methodology &amp; Scope
                  </h4>
                  <p>{activeProject.methodology}</p>
                </div>
              )}

              {activeProject.outcomes.length > 0 && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0] mb-2">
                    Findings &amp; Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span aria-hidden="true" className="text-[#243B53] dark:text-[#9FB7D0]">
                          —
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-5 border-t border-[#202124]/10 dark:border-[#F1F2F0]/10">
                <h4 className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8] mb-2">
                  Skills &amp; Tools Applied
                </h4>
                <p className="font-medium text-[#202124] dark:text-[#F1F2F0]">
                  {activeProject.skills.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_ARCHITECTURE_IMAGE } from '../data/defaultPortfolio';
import type { PortfolioSettings } from '../types/portfolio';

interface HeroSectionProps {
  settings: PortfolioSettings;
  completedDepartments: number;
}

export function HeroSection({ settings, completedDepartments }: HeroSectionProps) {
  const [profileImgError, setProfileImgError] = useState(false);
  const [archImgError, setArchImgError] = useState(false);

  const hasCustomPortrait = Boolean(settings.profileImageUrl && !profileImgError);
  const initials = settings.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section id="top" className="pt-10 pb-14 lg:pt-12 lg:pb-16 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-[#243B53] dark:text-[#9FB7D0] tracking-tight mb-4">
                Hello, I&apos;m {settings.name}.
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight leading-[1.08] text-[#202124] dark:text-[#F1F2F0] max-w-2xl mb-6">
                {settings.headline}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#5F6368] dark:text-[#A4AAB2] max-w-[62ch] mb-7">
                {settings.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-7">
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] dark:bg-[#2E4B68] dark:hover:bg-[#3A5C7E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B53]"
                >
                  <span>View My Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#experience"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 text-[#202124] dark:text-[#F1F2F0] hover:border-[#243B53] dark:hover:border-[#9FB7D0] hover:bg-[#202124]/4 dark:hover:bg-[#F1F2F0]/5 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#5F6368] dark:text-[#A4AAB2] hover:text-[#202124] dark:hover:text-[#F1F2F0] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#202124]/10 dark:border-[#F1F2F0]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#5F6368] dark:text-[#9BA1A8]">
              <div className="flex flex-wrap items-center gap-2">
                <span>{settings.location}</span>
                <span aria-hidden="true">·</span>
                <span>SMIH Hospital Administration Intern</span>
              </div>

              <div className="flex items-center gap-4">
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors"
                    aria-label="LinkedIn profile"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors"
                    aria-label="Instagram profile"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                )}
                {settings.githubUrl && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors"
                    aria-label="GitHub profile"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#243B53] dark:hover:text-[#9FB7D0] transition-colors"
                  aria-label="Send email"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[340px] lg:min-h-[400px] rounded-xl overflow-hidden border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-[#ECECE8] dark:bg-[#1A1D21]">
              {hasCustomPortrait ? (
                <img
                  src={settings.profileImageUrl}
                  alt={`Portrait of ${settings.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setProfileImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : !archImgError ? (
                <img
                  src={HERO_ARCHITECTURE_IMAGE}
                  alt="Modern sunlit hospital atrium representing healthcare administration and operations"
                  referrerPolicy="no-referrer"
                  onError={() => setArchImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#243B53] flex items-center justify-center">
                  <span className="font-display text-5xl font-bold text-[#F8F8F6]/85">{initials}</span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/88 via-[#121417]/28 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-[#F8F8F6]">
                <div>
                  <p className="text-xs font-mono tracking-wide text-[#F8F8F6]/75 mb-1">
                    {hasCustomPortrait ? 'Portrait · Healthcare Management' : 'Profile Photo Slot · Editable in Admin'}
                  </p>
                  <p className="font-display text-lg font-semibold leading-snug">
                    {settings.name}
                  </p>
                  <p className="text-xs text-[#F8F8F6]/80 mt-0.5">
                    MBA, Hospital &amp; Healthcare Management
                  </p>
                </div>

                {!hasCustomPortrait && (
                  <div
                    aria-label="Profile portrait monogram placeholder"
                    className="w-14 h-14 rounded-lg border border-[#F8F8F6]/30 bg-[#243B53]/90 backdrop-blur-sm flex items-center justify-center shrink-0"
                  >
                    <span className="font-display text-lg font-bold tracking-tight text-[#F8F8F6]">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#202124]/10 dark:border-[#F1F2F0]/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#202124] dark:text-[#F1F2F0] tabular-nums">
              8.78
            </p>
            <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1">
              MBA CGPA · Dr. D. Y. Patil Vidyapeeth
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#202124] dark:text-[#F1F2F0] tabular-nums">
              1,250
            </p>
            <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1">
              Bed NABH &amp; NABL Teaching Hospital (SMIH)
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#202124] dark:text-[#F1F2F0] tabular-nums">
              {completedDepartments} / 11
            </p>
            <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1">
              Departmental Rotations Logged (27 Days)
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#202124] dark:text-[#F1F2F0] tabular-nums">
              50
            </p>
            <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1">
              Patients Surveyed in MBA Quality Study
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

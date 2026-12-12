import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import type { InterestItem } from '../types/portfolio';

interface BeyondWorkSectionProps {
  interests: InterestItem[];
}

export function BeyondWorkSection({ interests }: BeyondWorkSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<InterestItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const visualInterests = interests.filter((item) => item.imageUrl && !failedImages[item.id]);
  const textInterests = interests.filter((item) => !item.imageUrl || failedImages[item.id]);

  return (
    <section
      id="beyond-work"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
            08. Beyond Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
            Personal Interests &amp; Creative Discipline
          </h2>
          <p className="text-sm sm:text-base text-[#5F6368] dark:text-[#A4AAB2] mt-3">
            Habits and creative pursuits outside hospital administration that sustain focus, resilience, and clear communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {visualInterests.map((item, index) => {
            const colSpan =
              index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <figure
                key={item.id}
                className={`${colSpan} group relative h-[320px] sm:h-[360px] rounded-lg overflow-hidden border border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-[#ECECE8] dark:bg-[#1A1D21]`}
              >
                <img
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.caption}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/85 via-[#121417]/20 to-transparent pointer-events-none" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-[#F8F8F6]">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8F8F6]/85 mt-1 max-w-md">
                      {item.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`View ${item.title} photo and reflection`}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-md bg-[#121417]/60 text-[#F8F8F6] border border-[#F8F8F6]/25 hover:bg-[#243B53] transition-colors shrink-0"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </figcaption>
              </figure>
            );
          })}

          {textInterests.map((item) => (
            <div
              key={item.id}
              className="md:col-span-2 lg:col-span-12 border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] mb-2">
                  Ongoing Practice
                </p>
                <h3 className="font-display text-2xl font-bold text-[#202124] dark:text-[#F1F2F0]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-1.5">
                  {item.caption}
                </p>
              </div>
              <p className="lg:col-span-7 text-sm sm:text-[15.5px] leading-relaxed text-[#3C4043] dark:text-[#C5CAD0]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121417]/85 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-3xl rounded-lg overflow-hidden border border-[#F1F2F0]/15 bg-[#1A1D21] text-[#F1F2F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[65vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 h-10 w-10 inline-flex items-center justify-center rounded-md bg-[#121417]/75 text-[#F8F8F6] border border-[#F8F8F6]/25 hover:bg-[#243B53]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <h3 id="lightbox-title" className="font-display text-xl font-bold">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#A4AAB2] mt-1">{lightboxItem.caption}</p>
              {lightboxItem.description && (
                <p className="text-sm text-[#D1D5DB] mt-3 leading-relaxed">
                  {lightboxItem.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

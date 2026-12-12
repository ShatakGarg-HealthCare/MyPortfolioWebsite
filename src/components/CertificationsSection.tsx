import { useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import type { CertificationItem } from '../types/portfolio';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
  onOpenAdmin: () => void;
}

export function CertificationsSection({
  certifications,
  onOpenAdmin,
}: CertificationsSectionProps) {
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="py-20 lg:py-28 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-3">
              06. Certifications &amp; Courses
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0]">
              Verified Credentials
            </h2>
          </div>
        </div>

        {certifications.length === 0 ? (
          <div className="border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="font-display text-lg font-semibold text-[#202124] dark:text-[#F1F2F0]">
                No external certificates published yet
              </p>
              <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] mt-2 leading-relaxed">
                To maintain strict factual accuracy, no placeholder certifications are displayed here. Verified certificates, credential IDs, and downloadable PDFs can be uploaded directly from the Admin Dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="px-4 py-2.5 text-sm font-medium rounded-md border border-[#202124]/20 dark:border-[#F1F2F0]/20 text-[#202124] dark:text-[#F1F2F0] hover:border-[#243B53] dark:hover:border-[#9FB7D0] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Manage in Admin
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="border border-[#202124]/12 dark:border-[#F1F2F0]/12 rounded-lg bg-white dark:bg-[#1A1D21] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono text-[#5F6368] dark:text-[#9BA1A8] mb-2">
                    {cert.issuer} <span aria-hidden="true">·</span> {cert.completionDate}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#202124] dark:text-[#F1F2F0]">
                    {cert.title}
                  </h3>
                  {cert.credentialId && (
                    <p className="text-xs font-mono text-[#243B53] dark:text-[#9FB7D0] mt-2">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.description && (
                    <p className="text-sm text-[#3C4043] dark:text-[#C5CAD0] mt-3 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#202124]/8 dark:border-[#F1F2F0]/8 flex flex-wrap items-center gap-4 text-sm">
                  {cert.certificateUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 font-medium text-[#243B53] dark:text-[#9FB7D0] hover:underline underline-offset-4"
                      >
                        <FileText className="w-4 h-4" />
                        <span>View Certificate</span>
                      </button>
                      <a
                        href={cert.certificateUrl}
                        download
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0]"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </a>
                    </>
                  )}
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0]"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Verify</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121417]/80 backdrop-blur-xs"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-3xl rounded-lg border border-[#202124]/15 dark:border-[#F1F2F0]/15 bg-[#F8F8F6] dark:bg-[#1A1D21] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#202124]/10 dark:border-[#F1F2F0]/10 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg font-bold text-[#202124] dark:text-[#F1F2F0]"
                >
                  {previewCert.title}
                </h3>
                <p className="text-xs text-[#5F6368] dark:text-[#9BA1A8]">
                  {previewCert.issuer} · {previewCert.completionDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-[#202124]/15 dark:border-[#F1F2F0]/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-white dark:bg-[#121417]">
              {previewCert.certificateUrl.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={previewCert.certificateUrl}
                  title={previewCert.title}
                  className="w-full h-[65vh] border-0"
                />
              ) : (
                <img
                  src={previewCert.certificateUrl}
                  alt={previewCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[65vh] object-contain mx-auto"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

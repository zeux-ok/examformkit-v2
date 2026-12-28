import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Mail, ShieldCheck, Info } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type LegalPageId = 'about' | 'privacy' | 'contact';

interface LegalModalProps {
  activePage: LegalPageId | null;
  onChangePage: (page: LegalPageId) => void;
  onClose: () => void;
}

const SUPPORT_EMAIL = 'support@examphotokit.in';

const PAGE_META: Record<LegalPageId, { title: string; subtitle: string; icon: React.ReactNode }> = {
  about: {
    title: 'About Us',
    subtitle: 'Free browser-based photo & signature utility for Indian exam portals',
    icon: <Info className="w-4 h-4 text-emerald-700" aria-hidden="true" />,
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Zero server uploads · Standard cookies & advertising disclosure',
    icon: <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />,
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Support, bug reports & updated exam dimension submissions',
    icon: <Mail className="w-4 h-4 text-emerald-700" aria-hidden="true" />,
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({
  activePage,
  onChangePage,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  // Lock background scroll & support Escape key while open
  useEffect(() => {
    if (!activePage) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePage, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [activePage]);

  if (!activePage) return null;

  const meta = PAGE_META[activePage];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = SUPPORT_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {meta.icon}
              <h2
                id="legal-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-slate-900"
              >
                {meta.title}
              </h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">{meta.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Clean Segmented Switcher */}
        <div className="px-5 sm:px-6 py-2.5 bg-slate-50/80 border-b border-slate-200 shrink-0">
          <div
            role="tablist"
            aria-label="Information pages"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            {(['about', 'privacy', 'contact'] as LegalPageId[]).map((pageId) => {
              const isSelected = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangePage(pageId)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {PAGE_META[pageId].title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6 text-sm text-slate-700 leading-relaxed space-y-5">
          {activePage === 'about' && (
            <>
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <BrandLogo className="w-10 h-10 shrink-0" />
                <div>
                  <p className="font-display text-base font-extrabold text-slate-900">
                    ExamPhotoKit
                  </p>
                  <p className="text-xs text-slate-500">
                    Instant Exam Photo &amp; Signature Resizer
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p>
                  <strong>ExamPhotoKit</strong> is a free, fast, browser-based utility built to help
                  Indian students, competitive exam aspirants, and cyber cafes accurately resize and
                  compress passport photographs and scanned signatures to match official online
                  application portal specifications.
                </p>
                <p>
                  Every year, thousands of applications are delayed or rejected because an image is
                  1 KB over or under the portal limit, stretched to the wrong aspect ratio, or saved
                  at an unsupported DPI. We built ExamPhotoKit to eliminate that guesswork with
                  verified presets and instant local processing.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 mb-2">
                  Supported Exams &amp; Portals
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-600">
                  <li>SSC (CGL, CHSL, MTS, GD Constable)</li>
                  <li>UPSC (IAS, CSE, NDA, CDS, OTR)</li>
                  <li>IBPS &amp; SBI Banking Exams</li>
                  <li>RRB Railways (NTPC, Group D, ALP)</li>
                  <li>WBPSC (WBCS, Clerkship, Food SI)</li>
                  <li>PAN Card (NSDL Protean &amp; UTIITSL)</li>
                  <li>NTA (NEET UG, JEE Main, CUET)</li>
                  <li>Custom Size Mode (px, cm &amp; KB)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 mb-2">
                  Designed for Speed, Clarity &amp; Privacy
                </h3>
                <p className="text-slate-600">
                  Unlike traditional upload-based converters, ExamPhotoKit runs an HTML5 Canvas
                  aspect-locked cropper, optional Name &amp; Date of Photo (DOP) stamp generator,
                  and binary-search JPEG compressor directly on your phone or computer. No account,
                  no watermark, and no server waiting time.
                </p>
              </div>

              <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                Disclaimer: ExamPhotoKit is an independent utility and is not affiliated with SSC,
                UPSC, IBPS, SBI, RRB, WBPSC, Protean (NSDL), UTIITSL, or NTA. Always verify the
                latest official recruitment notification before submitting your final application.
              </p>
            </>
          )}

          {activePage === 'privacy' && (
            <>
              <p className="text-xs text-slate-500">
                Last updated: {new Date().getFullYear()} · Effective immediately for all visitors
              </p>

              <section className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  1. 100% Local In-Browser Image Processing
                </h3>
                <p className="text-slate-600">
                  Your privacy is fundamental to ExamPhotoKit. <strong>All photo and signature
                  resizing, cropping, Name &amp; Date stamping, white-paper cleanup, and KB
                  compression happen 100% locally inside your web browser using HTML5 Canvas.</strong>{' '}
                  Your photographs, signatures, and personal files are <strong>never uploaded,
                  transmitted to, or stored on any server</strong>. When you close or refresh the
                  browser tab, all image data is cleared from local memory.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  2. Cookies &amp; Local Preferences
                </h3>
                <p className="text-slate-600">
                  ExamPhotoKit itself does not require user registration and does not collect
                  names, phone numbers, or identity documents. Standard browser cookies or local
                  storage may be used by the platform or third-party partners to remember basic
                  preferences, improve loading speed, and maintain site security.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  3. Analytics
                </h3>
                <p className="text-slate-600">
                  When analytics tools are enabled, aggregated and non-personally identifiable
                  information (such as page views, device type, browser version, and selected exam
                  preset category) may be collected to help us improve tool speed, mobile usability,
                  and exam preset accuracy. No image content or form text is ever shared with
                  analytics providers.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  4. Third-Party Advertising Networks
                </h3>
                <p className="text-slate-600">
                  To keep ExamPhotoKit free for students and cyber cafes, we may display
                  advertisements served by third-party advertising networks (such as Google AdSense,
                  Adsterra, Monetag, or similar ad partners) once enabled. These third-party vendors
                  may use cookies, web beacons, or similar technologies to serve ads based on your
                  prior visits to this website or other websites on the internet.
                </p>
                <p className="text-slate-600">
                  Google and its advertising partners use advertising cookies to serve relevant ads.
                  You may opt out of personalized advertising by visiting Google Ads Settings (
                  <span className="font-mono-tabular text-xs text-slate-700">
                    adssettings.google.com
                  </span>
                  ) or adjusting your browser&apos;s cookie and tracking preferences. Third-party ad
                  networks operate under their own privacy policies, and ExamPhotoKit has no access
                  to or control over cookies set by third-party advertisers.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  5. Children&apos;s Privacy &amp; Policy Updates
                </h3>
                <p className="text-slate-600">
                  ExamPhotoKit does not knowingly collect personal information from children under
                  the age of 13. We may update this Privacy Policy periodically as new features or
                  advertising partners are introduced; any revisions will be reflected right here
                  with an updated revision date.
                </p>
              </section>

              <section className="space-y-1.5 pt-2 border-t border-slate-100">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  6. Questions About Privacy
                </h3>
                <p className="text-slate-600">
                  If you have any questions about this Privacy Policy, reach us at{' '}
                  <button
                    type="button"
                    onClick={() => onChangePage('contact')}
                    className="font-semibold text-emerald-700 hover:underline underline-offset-2 cursor-pointer"
                  >
                    {SUPPORT_EMAIL}
                  </button>
                  .
                </p>
              </section>
            </>
          )}

          {activePage === 'contact' && (
            <>
              <p className="text-slate-600">
                Have a question, spotted a bug, or noticed that an official recruitment board
                updated its photo or signature dimensions? Let us know and we will review and update
                the preset promptly.
              </p>

              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500 mb-1">Support Email</p>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=ExamPhotoKit%20Support%20%2F%20Preset%20Update`}
                    className="font-mono-tabular text-sm sm:text-base font-semibold text-slate-900 hover:text-emerald-700 hover:underline underline-offset-4 break-all"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-h-[42px] px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Feedback &amp; Updated Exam Dimension Reports
                </h3>
                <p className="text-slate-600">
                  When reporting a new or revised exam requirement (such as a new SSC, UPSC, WBPSC,
                  RRB, IBPS, PAN, or NTA notification), please include:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  <li>Exam name and notification year (e.g., SSC CGL or WBPSC Clerkship).</li>
                  <li>Updated pixel or centimeter dimensions and Min/Max KB limits.</li>
                  <li>Whether a Name &amp; Date of Photo (DOP) strip or specific DPI is required.</li>
                </ul>
              </div>

              <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                Please do not attach your personal passport photos, signatures, Aadhaar, or PAN
                cards when emailing support—we never need your documents to troubleshoot a resizing
                rule. Typical email response time is 1–2 business days.
              </p>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-500">
            ExamPhotoKit · 100% Local Browser Processing
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

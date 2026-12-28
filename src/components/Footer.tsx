import React, { useState } from 'react';
import { ExamPreset } from '../data/exams';
import { TOOLS_SEO, getToolSeoById } from '../config/toolsSeo';
import { BrandLogo } from './BrandLogo';
import { LegalModal, LegalPageId } from './LegalModal';

interface FooterProps {
  exams: ExamPreset[];
  selectedExamId: string;
  onSelectExam: (examId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ exams, selectedExamId, onSelectExam }) => {
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageId | null>(null);

  return (
    <footer className="bg-white border-t border-slate-200 mt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-100">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onSelectExam(TOOLS_SEO[0].id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 hover:opacity-90 transition-opacity"
            >
              <BrandLogo className="w-7 h-7 shrink-0" />
              <span className="font-display text-base font-extrabold tracking-tight text-slate-900">
                ExamPhotoKit
              </span>
            </a>
            <p className="text-sm font-medium text-slate-700">
              Instant Exam Photo &amp; Signature Resizer
            </p>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Built for Indian competitive exam aspirants and KYC applicants. All cropping,
              Name &amp; Date stamping, and exact-KB JPEG compression execute 100% locally in your
              browser—your files are never uploaded to any server.
            </p>
          </div>

          {/* All Tools / Quick-Jump Clean-Path Directory */}
          <div className="lg:col-span-8">
            <h2 className="font-display text-sm font-bold text-slate-900 mb-3">
              All Tools — Exam Photo &amp; Signature Resizer Directory
            </h2>
            <nav
              aria-label="All tools directory"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2.5"
            >
              {exams.map((exam) => {
                const isActive = exam.id === selectedExamId;
                const toolSeo = getToolSeoById(exam.id);
                return (
                  <a
                    key={exam.id}
                    href={toolSeo.path}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onSelectExam(exam.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`group block py-1.5 text-sm transition-colors ${
                      isActive
                        ? 'font-semibold text-emerald-700'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span className="group-hover:underline underline-offset-4 block">
                      {exam.name}
                    </span>
                    <span className="block text-[11px] font-mono-tabular text-slate-400">
                      {exam.id === 'custom'
                        ? 'Custom px / cm & KB'
                        : `${exam.photo.width}×${exam.photo.height} · ${exam.photo.minKB}–${exam.photo.maxKB}KB`}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Legal Links & Quiet Copyright */}
        <div className="pt-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-xs font-medium text-slate-700">
            <button
              type="button"
              onClick={() => setActiveLegalPage('about')}
              className="min-h-[36px] py-1 hover:text-emerald-700 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalPage('privacy')}
              className="min-h-[36px] py-1 hover:text-emerald-700 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalPage('contact')}
              className="min-h-[36px] py-1 hover:text-emerald-700 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} ExamPhotoKit. Free client-side utility for Indian exam portals.</p>
            <div className="flex items-center gap-3">
              <span>Zero Backend</span>
              <span aria-hidden="true">·</span>
              <span>HTML5 Canvas Engine</span>
              <span aria-hidden="true">·</span>
              <span>Private &amp; Offline-Capable</span>
            </div>
          </div>
        </div>
      </div>

      <LegalModal
        activePage={activeLegalPage}
        onChangePage={setActiveLegalPage}
        onClose={() => setActiveLegalPage(null)}
      />
    </footer>
  );
};

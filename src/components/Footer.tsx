import React from 'react';
import { Code2, Mail, Share2 } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/25 mt-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-outline-variant/20">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-primary-fixed">
              Available for internships &amp; collaborations
            </span>
            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              Undergraduate engineer bridging computational intelligence, machine learning models,
              and reliable web applications.
            </p>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs text-on-surface-variant">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-on-surface-variant">
          <p className="text-center sm:text-left">
            © 2026 Vamshi Krishna · B.Tech CSE (AI &amp; ML)
          </p>
          <div className="flex items-center gap-5">
            {(['home', 'about', 'skills', 'projects'] as const).map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(id);
                }}
                className="capitalize hover:text-on-surface transition-colors"
              >
                {id}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenContact}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { Mail, Code2, Share2, Copy, Check, Send } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

interface ConnectSectionProps {
  onOpenContact: () => void;
}

export const ConnectSection: React.FC<ConnectSectionProps> = ({ onOpenContact }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Safe fallback
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-16 sm:py-20 scroll-mt-16"
    >
      <div className="relative rounded-2xl bg-gradient-to-r from-surface-container-high via-surface-container to-surface-container-high border border-outline-variant/40 p-8 sm:p-12 overflow-hidden shadow-2xl">
        {/* Ambient Decorative Orb */}
        <div
          className="absolute -right-20 -top-20 w-80 h-80 bg-primary-container/15 rounded-full blur-[100px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Text Group */}
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-primary">
              <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Let&apos;s collaborate</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface text-balance">
              Looking to collaborate or build innovative projects?
            </h2>

            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              I&apos;m actively seeking opportunities to learn, contribute to open-source software,
              and tackle exciting artificial intelligence and web development challenges.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="font-mono text-xs text-on-surface-variant">{CONTACT_EMAIL}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:text-primary-container transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary-container" />
                    <span className="text-primary-container">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-container text-on-primary-container text-sm font-semibold shadow-lg shadow-primary-container/25 hover:bg-primary transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Message</span>
            </button>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-mono text-xs border border-outline-variant/30 hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-mono text-xs border border-outline-variant/30 hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              <span>LinkedIn</span>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-mono text-xs border border-outline-variant/30 hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ArrowDown, Mail, Download, Terminal, Copy, Check } from 'lucide-react';
import { IDE_TABS } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreSkills: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSkills,
  onOpenContact,
  onOpenResume,
}) => {
  const [activeTabId, setActiveTabId] = useState(IDE_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeTab = IDE_TABS.find((t) => t.id === activeTabId) ?? IDE_TABS[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.rawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <section
      id="home"
      className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-20 sm:pb-24 scroll-mt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Hero Left: Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start gap-6">
          {/* Clean Editorial Kicker (no decorative pulsing dot or pill clutter) */}
          <p className="font-mono text-xs tracking-wider text-primary-fixed">
            Welcome to My Portfolio · B.Tech CSE (AI &amp; ML)
          </p>

          {/* Headline */}
          <div className="flex flex-col gap-1.5">
            <span className="text-lg sm:text-xl text-on-surface-variant font-medium">
              Hello, World;
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-extrabold tracking-tight text-on-surface text-balance">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-on-surface via-primary to-primary-container bg-clip-text text-transparent">
                Vamshi Krishna
              </span>
            </h1>
          </div>

          {/* Focus Description */}
          <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            A dedicated B.Tech student specializing in{' '}
            <strong className="text-on-surface font-semibold">
              Computer Science &amp; Engineering
            </strong>{' '}
            with <span className="text-primary font-medium">Artificial Intelligence</span> and{' '}
            <span className="text-secondary font-medium">Machine Learning</span>. Exploring
            algorithms, neural pipelines, and modern web architectures.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto">
            <button
              type="button"
              onClick={onExploreSkills}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container text-sm font-semibold shadow-lg shadow-primary-container/20 transition-all duration-150 hover:shadow-primary-container/40 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Explore my skills</span>
              <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-medium border border-outline-variant/40 hover:bg-surface-container-high transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get in Touch</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary font-mono text-xs border border-outline-variant/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </div>
        </div>

        {/* Hero Right: High-Tech IDE Code Card */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="relative rounded-xl bg-surface-container-lowest/95 border border-outline-variant/40 shadow-2xl p-4 flex flex-col gap-3">
            {/* Terminal Title Bar & Tab Switcher */}
            <div className="flex items-center justify-between gap-2 pb-1">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-error/70 inline-block" />
                <span className="w-3 h-3 rounded-full bg-secondary-fixed/50 inline-block" />
                <span className="w-3 h-3 rounded-full bg-primary-container/70 inline-block" />
              </div>

              <div className="flex items-center gap-1 bg-surface-dim p-1 rounded-lg">
                {IDE_TABS.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-surface-container-high text-primary font-medium'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <Terminal className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{tab.filename}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy code snippet"
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary-container" />
                    <span className="text-primary-container">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Body Container */}
            <div className="rounded-lg bg-surface-dim p-4 font-mono text-xs leading-relaxed overflow-x-auto text-on-surface border border-outline-variant/25">
              <div className="flex items-start gap-4">
                <div
                  className="flex flex-col text-outline select-none text-right tabular-nums shrink-0"
                  aria-hidden="true"
                >
                  {activeTab.lines.map((_, idx) => (
                    <span key={idx}>{String(idx + 1).padStart(2, '0')}</span>
                  ))}
                </div>
                <pre className="flex flex-col font-mono text-xs m-0">
                  <code>
                    {activeTab.lines.map((line, idx) => (
                      <div key={idx} className="min-h-[18px]">
                        {line.tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={tok.cls}>
                            {tok.text}
                          </span>
                        ))}
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            {/* Clean IDE Footer Metadata */}
            <div className="flex items-center justify-between px-1 pt-0.5 font-mono text-[11px] text-on-surface-variant">
              <span>{activeTab.language} · UTF-8</span>
              <span className="text-primary">B.Tech CSE (AI &amp; ML)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Micro Stats Strip Below Hero Split */}
      <div className="mt-12 pt-8 border-t border-outline-variant/30 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">
            2nd Year
          </span>
          <span className="font-mono text-xs text-on-surface-variant">
            B.Tech CSE (AI &amp; ML) Undergraduate
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl sm:text-3xl font-bold text-secondary tabular-nums">
            7+ Core Stacks
          </span>
          <span className="font-mono text-xs text-on-surface-variant">
            C, Python, SQL, HTML/CSS, JS &amp; React
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl sm:text-3xl font-bold text-tertiary-fixed tabular-nums">
            3 Applied Projects
          </span>
          <span className="font-mono text-xs text-on-surface-variant">
            ML Classification, Relational DBMS &amp; Algorithms
          </span>
        </div>
      </div>
    </section>
  );
};

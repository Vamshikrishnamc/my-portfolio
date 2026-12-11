import React from 'react';
import { GraduationCap, Brain, Cpu, Compass, Handshake } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-surface-container-low/65 border-y border-outline-variant/25 py-20 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2">
          <span className="font-mono text-xs tracking-wider text-primary">
            Get to Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface text-balance">
            About Myself
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Narrative Card */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-surface-container border border-outline-variant/30 p-6 sm:p-8 gap-6">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-container/15 flex items-center justify-center text-primary-container shrink-0">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-lg sm:text-xl font-semibold text-on-surface">
                    Undergraduate Engineer
                  </h3>
                  <span className="font-mono text-xs text-on-surface-variant">
                    Department of CSE (AI &amp; ML)
                  </span>
                </div>
              </div>

              {/* Exact Bio Text from Stitch Design */}
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                I am a second-year B.Tech student specializing in Computer Science and Engineering
                with Artificial Intelligence and Machine Learning. I have basic knowledge of C,
                Python, HTML, CSS, JavaScript, and DBMS. I am interested in learning new
                technologies, developing my programming skills, solving problems, and working on
                innovative projects. I am a quick learner and a good team player.
              </p>
            </div>

            {/* Highlight Quotation / Vision Banner (no left thick border, clean surface contrast) */}
            <div className="rounded-lg bg-surface-container-highest/60 border border-outline-variant/25 p-4 flex items-start gap-3.5">
              <Brain className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-on-surface leading-relaxed">
                Constantly curious about how mathematical models translate into algorithmic
                breakthroughs, striving to engineer software that is both technically robust and
                user-centric.
              </p>
            </div>
          </div>

          {/* Right Column: Distinct Highlight Metric Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            <div className="rounded-xl bg-surface-container border border-outline-variant/30 p-5 sm:p-6 flex items-start gap-4 hover:bg-surface-container-high transition-colors">
              <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <Cpu className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-secondary">Specialization</span>
                <h3 className="text-lg font-semibold text-on-surface">
                  Computer Science &amp; AI/ML
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Deep dive into computational theory, neural paradigms, and core data engineering
                  principles.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-surface-container border border-outline-variant/30 p-5 sm:p-6 flex items-start gap-4 hover:bg-surface-container-high transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary-container/15 flex items-center justify-center text-primary-container shrink-0">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-primary">Current Focus</span>
                <h3 className="text-lg font-semibold text-on-surface">
                  Core Engineering &amp; Applied Intelligence
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Mastering robust algorithmic logic, data structures, and foundational front-end
                  interfaces.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-surface-container border border-outline-variant/30 p-5 sm:p-6 flex items-start gap-4 hover:bg-surface-container-high transition-colors">
              <div className="w-10 h-10 rounded-lg bg-tertiary-container/20 flex items-center justify-center text-tertiary shrink-0">
                <Handshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-tertiary-fixed">Mindset</span>
                <h3 className="text-lg font-semibold text-on-surface">
                  Continuous Learning &amp; Collaboration
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Quick assimilation of modern toolchains paired with an empathetic, cooperative
                  work ethic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

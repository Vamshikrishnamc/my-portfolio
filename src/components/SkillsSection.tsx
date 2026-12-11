import React, { useState } from 'react';
import {
  Terminal,
  Braces,
  Code2,
  Database,
  Layers,
  Cpu,
  FileText,
  Presentation,
  Table,
  TerminalSquare,
  GitBranch,
  CheckCircle2,
  Zap,
  Users,
  MessageSquare,
  Clock,
  RefreshCw,
  Lightbulb,
  Laptop,
  Sparkles,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  TECHNICAL_SKILLS,
  COMPUTER_SKILLS,
  PERSONAL_SKILLS,
  type SkillItem,
} from '../data/portfolioData';

type CategoryFilter = 'all' | 'technical' | 'computer' | 'personal';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  terminal: Terminal,
  data_object: Braces,
  code: Code2,
  braces: Braces,
  database: Database,
  layers: Layers,
  cpu: Cpu,
  'file-text': FileText,
  presentation: Presentation,
  table: Table,
  'terminal-square': TerminalSquare,
  'git-branch': GitBranch,
  'check-circle': CheckCircle2,
  zap: Zap,
  users: Users,
  'message-square': MessageSquare,
  clock: Clock,
  'refresh-cw': RefreshCw,
  lightbulb: Lightbulb,
};

function getAccentTextClass(accent: SkillItem['accent']) {
  switch (accent) {
    case 'primary':
      return 'text-primary';
    case 'secondary':
      return 'text-secondary';
    case 'tertiary':
      return 'text-tertiary-fixed';
    default:
      return 'text-on-surface-variant';
  }
}

export const SkillsSection: React.FC = () => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(TECHNICAL_SKILLS[0]);

  const showTechnical = filter === 'all' || filter === 'technical';
  const showComputer = filter === 'all' || filter === 'computer';
  const showPersonal = filter === 'all' || filter === 'personal';

  const renderSkillRow = (skill: SkillItem) => {
    const Icon = ICON_MAP[skill.icon] ?? Terminal;
    const isSelected = selectedSkill?.id === skill.id;
    const iconColor = getAccentTextClass(skill.accent);

    return (
      <button
        key={skill.id}
        type="button"
        onClick={() => setSelectedSkill(skill)}
        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${
          isSelected
            ? 'bg-surface-container-highest ring-1 ring-primary-container/50'
            : 'bg-surface-dim hover:bg-surface-container-highest'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} aria-hidden="true" />
          <span className="font-mono text-xs text-on-surface font-medium truncate">
            {skill.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className={`font-mono text-[11px] whitespace-nowrap ${iconColor}`}>
            {skill.descriptor}
          </span>
          <ChevronRight
            className={`w-3.5 h-3.5 transition-transform ${
              isSelected ? 'text-primary-container translate-x-0.5' : 'text-outline'
            }`}
            aria-hidden="true"
          />
        </div>
      </button>
    );
  };

  return (
    <section
      id="skills"
      className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-20 sm:py-24 scroll-mt-16"
    >
      <div className="flex flex-col gap-10">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-2 max-w-2xl">
            <span className="font-mono text-xs tracking-wider text-primary-fixed">
              What I Bring
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface text-balance">
              My Skills
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant">
              A collection of the technical, computer, and personal skills I am developing. Select
              any skill to inspect topics and practice focus.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container-low border border-outline-variant/30 self-start md:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'technical', label: 'Technical' },
                { id: 'computer', label: 'Computer' },
                { id: 'personal', label: 'Personal' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div
          className={`grid grid-cols-1 gap-6 items-stretch ${
            filter === 'all' ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-2xl'
          }`}
        >
          {/* CARD A: Technical Skills */}
          {showTechnical && (
            <div className="rounded-xl bg-surface-container border border-outline-variant/30 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-surface-container-high/60">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center font-mono text-sm font-bold shrink-0">
                      &lt;/&gt;
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-lg font-semibold text-on-surface">Technical Skills</h3>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Coding &amp; Data
                      </span>
                    </div>
                  </div>
                  <Code2 className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Fundamental languages, structured database management, and emerging intelligence
                  stacks.
                </p>

                <div className="flex flex-col gap-2 pt-1">
                  {TECHNICAL_SKILLS.map(renderSkillRow)}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-outline-variant/25 flex items-center justify-between font-mono text-xs text-on-surface-variant">
                <span className="tabular-nums">7 core competencies</span>
                <span className="text-primary-container">Continuous practice</span>
              </div>
            </div>
          )}

          {/* CARD B: Computer Skills */}
          {showComputer && (
            <div className="rounded-xl bg-surface-container border border-outline-variant/30 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-surface-container-high/60">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary-container/25 text-secondary flex items-center justify-center font-mono text-sm font-bold shrink-0">
                      ▣
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-lg font-semibold text-on-surface">Computer Skills</h3>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Tools &amp; Workflows
                      </span>
                    </div>
                  </div>
                  <Laptop className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Professional software packages, code editors, and industry standard version
                  control platforms.
                </p>

                <div className="flex flex-col gap-2 pt-1">
                  {COMPUTER_SKILLS.map(renderSkillRow)}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-outline-variant/25 flex items-center justify-between font-mono text-xs text-on-surface-variant">
                <span>Productivity suite</span>
                <span className="text-secondary">Daily tooling</span>
              </div>
            </div>
          )}

          {/* CARD C: Personal Skills */}
          {showPersonal && (
            <div
              className={`rounded-xl bg-surface-container border border-outline-variant/30 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-surface-container-high/60 ${
                filter === 'all' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-tertiary-container/20 text-tertiary-fixed flex items-center justify-center font-mono text-sm font-bold shrink-0">
                      ✦
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-lg font-semibold text-on-surface">Personal Skills</h3>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Mindset &amp; Synergy
                      </span>
                    </div>
                  </div>
                  <Sparkles className="w-5 h-5 text-tertiary-fixed shrink-0" aria-hidden="true" />
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Essential professional attributes fostering rapid growth, leadership, and team
                  collaboration.
                </p>

                <div
                  className={`grid gap-2 pt-1 ${
                    filter === 'all' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1' : 'grid-cols-1'
                  }`}
                >
                  {PERSONAL_SKILLS.map(renderSkillRow)}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-outline-variant/25 flex items-center justify-between font-mono text-xs text-on-surface-variant">
                <span className="tabular-nums">8 key attributes</span>
                <span className="text-tertiary-fixed">Growth mindset</span>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Skill Inspector Bar */}
        {selectedSkill && (
          <div className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
                <span className="text-primary font-semibold">{selectedSkill.name}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedSkill.focusArea}</span>
              </div>
              <p className="text-sm text-on-surface leading-relaxed">
                {selectedSkill.experienceNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-on-surface-variant shrink-0">
              {selectedSkill.sampleTopics.map((topic, i) => (
                <React.Fragment key={topic}>
                  {i > 0 && (
                    <span className="text-outline" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span className="text-secondary">{topic}</span>
                </React.Fragment>
              ))}
              <button
                type="button"
                onClick={() => setSelectedSkill(TECHNICAL_SKILLS[0])}
                aria-label="Reset selected skill to C Programming"
                className="ml-2 p-1 rounded text-outline hover:text-on-surface transition-colors cursor-pointer"
                title="Reset focus"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

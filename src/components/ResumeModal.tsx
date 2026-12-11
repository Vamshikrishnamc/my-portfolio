import React, { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import {
  CONTACT_EMAIL,
  TECHNICAL_SKILLS,
  COMPUTER_SKILLS,
  PERSONAL_SKILLS,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadResume = () => {
    const textContent = [
      'VAMSHI KRISHNA',
      'Second-Year B.Tech CSE (Artificial Intelligence & Machine Learning)',
      `Email: ${CONTACT_EMAIL}`,
      '',
      'SUMMARY',
      'Second-year B.Tech student specializing in Computer Science and Engineering with Artificial Intelligence and Machine Learning. Foundational knowledge of C, Python, HTML, CSS, JavaScript, and DBMS. Quick learner and collaborative team player passionate about problem solving and building innovative projects.',
      '',
      'EDUCATION',
      'B.Tech in Computer Science & Engineering (AI & ML) — Second Year (Current)',
      '',
      'TECHNICAL SKILLS',
      TECHNICAL_SKILLS.map((s) => `- ${s.name} (${s.descriptor})`).join('\n'),
      '',
      'COMPUTER SKILLS & TOOLS',
      COMPUTER_SKILLS.map((s) => `- ${s.name} (${s.descriptor})`).join('\n'),
      '',
      'PERSONAL ATTRIBUTES',
      PERSONAL_SKILLS.map((s) => `- ${s.name}`).join('\n'),
      '',
      'PROJECTS',
      PROJECTS.map(
        (p) => `- ${p.title} [${p.stack.join(', ')}]: ${p.summary}`
      ).join('\n'),
    ].join('\n');

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Vamshi_Krishna_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container border border-outline-variant/50 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-outline-variant/30">
          <div>
            <span className="font-mono text-xs text-primary">Curriculum Vitae</span>
            <h3 id="resume-modal-title" className="text-xl font-bold text-on-surface">
              Vamshi Krishna — Resume
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container text-xs font-semibold hover:bg-primary transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-xs font-medium hover:bg-surface-container-highest transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-9 h-9 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Structured CV Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-6 text-sm">
          <div className="pb-4 border-b border-outline-variant/25 flex flex-col gap-1">
            <h4 className="text-2xl font-bold text-on-surface">Vamshi Krishna</h4>
            <p className="font-mono text-xs text-primary">
              B.Tech CSE (Artificial Intelligence &amp; Machine Learning) · Second-Year Undergraduate
            </p>
            <p className="font-mono text-xs text-on-surface-variant">{CONTACT_EMAIL}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-mono text-xs text-secondary uppercase tracking-wider">Profile</h5>
            <p className="text-on-surface-variant leading-relaxed">
              I am a second-year B.Tech student specializing in Computer Science and Engineering with
              Artificial Intelligence and Machine Learning. I have foundational knowledge of C,
              Python, HTML, CSS, JavaScript, and DBMS. I am interested in learning new
              technologies, developing programming skills, solving problems, and collaborating on
              innovative projects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <h5 className="font-mono text-xs text-secondary uppercase tracking-wider">
                Technical Stack
              </h5>
              <ul className="flex flex-col gap-1.5 text-on-surface">
                {TECHNICAL_SKILLS.map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-2">
                    <span>{s.name}</span>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {s.descriptor}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h5 className="font-mono text-xs text-secondary uppercase tracking-wider">
                Computer &amp; Personal Skills
              </h5>
              <ul className="flex flex-col gap-1.5 text-on-surface">
                {COMPUTER_SKILLS.map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-2">
                    <span>{s.name}</span>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {s.descriptor}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 text-xs text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface font-medium">Strengths:</strong>{' '}
                {PERSONAL_SKILLS.map((s) => s.name).join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h5 className="font-mono text-xs text-secondary uppercase tracking-wider">
              Academic &amp; Personal Projects
            </h5>
            <div className="flex flex-col gap-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant/25 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-on-surface">{project.title}</span>
                    <span className="font-mono text-xs text-primary">
                      {project.stack.join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

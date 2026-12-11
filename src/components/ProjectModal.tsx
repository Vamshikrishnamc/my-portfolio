import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Play, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [knnValue, setKnnValue] = useState(5);
  const [sortStep, setSortStep] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setCopied(false);
    setKnnValue(5);
    setSortStep(0);
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Safe clipboard fallback
    }
  };

  // Interactive simulation helpers per project
  const knnAccuracies: Record<number, string> = {
    1: '93.3%',
    3: '95.6%',
    5: '96.7%',
    7: '95.6%',
    9: '93.3%',
  };

  const sortSteps = [
    [38, 14, 52, 9, 27, 44],
    [14, 38, 9, 52, 27, 44],
    [9, 14, 38, 52, 27, 44],
    [9, 14, 27, 38, 44, 52],
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container border border-outline-variant/50 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant/30">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
              <span className="text-primary">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.stack.join(' · ')}</span>
            </div>
            <h3 id="project-modal-title" className="text-2xl font-bold text-on-surface">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex flex-col gap-6">
          {/* Cover Visual */}
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant/30">
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-on-surface-variant">
                <Layers className="w-8 h-8 text-primary-container" />
                <span className="font-mono text-xs">{project.title}</span>
              </div>
            )}
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 rounded-xl bg-surface-container-low border border-outline-variant/25 p-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  {metric.label}
                </span>
                <span className="text-lg font-bold text-primary tabular-nums">{metric.value}</span>
              </div>
            ))}
          </div>

          {/* Architecture & Highlights */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-on-surface">Architecture &amp; Approach</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {project.architectureNote}
            </p>
            <ul className="flex flex-col gap-2 pt-1">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-on-surface leading-relaxed"
                >
                  <span className="text-primary-container font-mono mt-0.5" aria-hidden="true">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Mini-Lab Preview */}
          {project.id === 'neural-classifier' && (
            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-primary">
                  Interactive k-NN Validation Explorer
                </span>
                <span className="font-mono text-xs text-on-surface tabular-nums">
                  Accuracy: <strong className="text-primary-container">{knnAccuracies[knnValue]}</strong>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[1, 3, 5, 7, 9].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKnnValue(k)}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs cursor-pointer transition-colors tabular-nums ${
                      knnValue === k
                        ? 'bg-primary-container text-on-primary-container font-semibold'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    k = {k}
                  </button>
                ))}
              </div>
            </div>
          )}

          {project.id === 'algo-visualizer' && (
            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-primary">
                  Merge Sort Pass Preview (Step {sortStep + 1} / {sortSteps.length})
                </span>
                <button
                  type="button"
                  onClick={() => setSortStep((s) => (s + 1) % sortSteps.length)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-primary-container text-on-primary-container font-mono text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Next Step</span>
                </button>
              </div>
              <div className="flex items-end gap-2 h-20 pt-2">
                {sortSteps[sortStep].map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t bg-primary-container/80 transition-all duration-200"
                      style={{ height: `${Math.round((val / 52) * 52)}px` }}
                    />
                    <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Code Snippet */}
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/30 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-outline-variant/25">
              <span className="font-mono text-xs text-on-surface-variant">
                {project.codeFilename}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary-container" />
                    <span className="text-primary-container">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy snippet</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 font-mono text-xs text-on-surface overflow-x-auto leading-relaxed m-0">
              <code>{project.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

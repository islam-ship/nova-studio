import { ArrowRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { Project } from '../types';
import { DeviceMockup } from './DeviceMockup';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onStartSimilar: (project: Project) => void;
}

export function ProjectModal({
  project,
  onClose,
  onStartSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative w-full max-w-4xl bg-[#FAF6F0] text-[#09090B] rounded-3xl shadow-2xl border border-[#DED4C5] overflow-hidden my-auto max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#FAF6F0] border-b border-[#DED4C5] px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#6F6860]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#09090B] mt-0.5 truncate"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-10 h-10 rounded-full bg-[#EFE7DA] hover:bg-[#DED4C5] flex items-center justify-center text-[#09090B] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <DeviceMockup key={project.id} project={project} variant="modal" />

          {/* Quantified Outcomes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-5 rounded-2xl bg-[#F5EFE6] border border-[#DED4C5]"
              >
                <p className="font-display font-mono-tabular text-2xl sm:text-3xl font-semibold tracking-tight text-[#C2410C]">
                  {metric.value}
                </p>
                <p className="text-sm text-[#433E39] mt-1">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#09090B]">
                Business Challenge
              </h3>
              <p className="text-sm text-[#433E39] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#09090B]">
                NOVA STUDIO Solution
              </h3>
              <p className="text-sm text-[#433E39] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="pt-4 border-t border-[#DED4C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6F6860]">Deliverables</p>
              <p className="text-sm text-[#09090B]">
                {project.deliverables.join(' · ')}
              </p>
            </div>
          </div>

          {/* Attributable Testimonial */}
          <blockquote className="p-6 rounded-2xl bg-[#09090B] text-[#F5EFE6] space-y-3 border border-white/10">
            <p className="text-base sm:text-lg leading-relaxed text-[#F5EFE6]">
              “{project.testimonial.quote}”
            </p>
            <footer className="text-xs text-[#A39A90]">
              {project.testimonial.author} — {project.testimonial.role}
            </footer>
          </blockquote>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-studio px-5 py-2.5 text-sm font-medium text-[#09090B] bg-[#EFE7DA] hover:bg-[#DED4C5] rounded-full cursor-pointer"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={() => onStartSimilar(project)}
              className="group/btn btn-studio inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-[#FAF6F0] bg-[#D14900] hover:bg-[#E85D04] rounded-full cursor-pointer"
            >
              <span>Start a Similar Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

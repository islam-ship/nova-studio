import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { DeviceMockup } from './DeviceMockup';
import { InteractiveTilt } from './InteractiveTilt';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const leadMetric = project.metrics[0];

  return (
    <InteractiveTilt maxTilt={4}>
      <article className="group h-full flex flex-col bg-[#FAF6F0] rounded-3xl border border-[#DED4C5] p-5 sm:p-6 shadow-[0_18px_45px_rgba(9,9,11,0.08)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(9,9,11,0.14)]">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-2xl"
        >
          <DeviceMockup project={project} />
        </button>

        <div className="pt-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            {/* Quiet unboxed inline metadata per zero-pill discipline */}
            <div className="flex items-center gap-2 text-xs text-[#6F6860]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.year}</span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#09090B]">
              {project.title}
            </h3>

            <p className="text-sm text-[#433E39] leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-[#DED4C5] flex items-center justify-between gap-4">
            {leadMetric && (
              <div>
                <span className="font-display font-mono-tabular text-base font-semibold text-[#C2410C]">
                  {leadMetric.value}
                </span>
                <span className="block text-xs text-[#6F6860]">
                  {leadMetric.label}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="group/btn btn-studio inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] hover:text-[#D14900] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-md px-2 py-1"
            >
              <span>Case Study</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </InteractiveTilt>
  );
}

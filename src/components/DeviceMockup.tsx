import { Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Project } from '../types';

interface DeviceMockupProps {
  project: Project;
  variant?: 'card' | 'modal';
}

export function DeviceMockup({ project, variant = 'card' }: DeviceMockupProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project.image]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-[#0D0C0B] border border-black/10 ${
        variant === 'modal' ? 'p-5 sm:p-8' : 'p-4 sm:p-6'
      }`}
    >
      {/* Pre-baked warm radial lighting glow behind hardware frame (zero blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 90% 10%, rgba(232, 93, 4, 0.22) 0%, rgba(232, 93, 4, 0) 55%)',
        }}
      />

      {/* Desktop Studio Browser Mockup */}
      <div className="relative rounded-xl overflow-hidden bg-[#09090B] shadow-[0_24px_60px_rgba(0,0,0,0.42)] border border-white/15">
        {/* Minimal macOS window chrome */}
        <div className="h-7 px-3.5 bg-[#151413] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#E85D04]/80" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[10px] text-[#A39A90] font-mono-tabular truncate max-w-[160px]">
            {project.id}.com
          </span>
          <span className="w-6" aria-hidden="true" />
        </div>

        {/* Screen viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121110]">
          {project.image && !imageError ? (
            <img
              src={project.image}
              alt={`${project.title} website showcase`}
              loading={variant === 'card' ? 'lazy' : 'eager'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${project.accentTone} flex flex-col items-center justify-center p-6 text-center`}
            >
              <Layers className="w-8 h-8 text-[#FF6B1A] mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-[#F5EFE6] tracking-tight">
                {project.title}
              </p>
              <p className="text-xs text-[#A39A90] mt-1">{project.category}</p>
            </div>
          )}

          {/* Measured contrast scrim for crisp UI overlay inside mockup */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Simulated client site UI inside the mockup */}
          <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-between text-[#F5EFE6]">
            <div className="flex items-center justify-between text-[10px] text-[#F5EFE6]/80">
              <span className="font-display font-semibold tracking-tight text-[#F5EFE6]">
                {project.title}
              </span>
              <span className="hidden sm:inline text-[#F5EFE6]/70">
                {project.location}
              </span>
            </div>

            <div className="max-w-[82%] space-y-2">
              <p className="font-display text-sm sm:text-lg font-semibold tracking-tight leading-snug text-[#F5EFE6]">
                {project.mockupHeadline}
              </p>
              <p className="text-[11px] sm:text-xs text-[#F5EFE6]/80 line-clamp-2">
                {project.mockupSubline}
              </p>
              <span className="inline-block mt-1 px-2.5 py-1 rounded-full bg-[#D14900] text-[#FAF6F0] text-[10px] font-medium whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                {project.mockupAction}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating iPhone Companion Mockup (bottom-right) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex flex-col absolute right-4 bottom-4 w-[24%] max-w-[118px] rounded-[18px] bg-[#09090B] p-1.5 shadow-[0_20px_44px_rgba(0,0,0,0.5)] border border-white/20 transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
      >
        <div className="w-8 h-1 bg-white/25 rounded-full mx-auto mb-1" />
        <div className="relative aspect-[9/16] rounded-[12px] overflow-hidden bg-[#121110]">
          {project.image && !imageError ? (
            <img
              src={project.image}
              alt=""
              loading={variant === 'card' ? 'lazy' : 'eager'}
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-b ${project.accentTone}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
          <div className="absolute inset-x-2 bottom-2 text-[#F5EFE6]">
            <p className="font-display text-[8px] font-semibold leading-tight truncate">
              {project.title}
            </p>
            <p className="text-[7px] text-[#FF6B1A] truncate mt-0.5">
              {project.mockupAction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SculptureStage() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[320px] sm:h-[400px] lg:h-[450px] flex items-center justify-center perspective-stage select-none group"
    >
      {/* Pre-baked radial studio glow (zero GPU blur filter cost) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(232, 93, 4, 0.24) 0%, rgba(209, 73, 0, 0.08) 38%, rgba(9, 9, 11, 0) 68%)',
        }}
      />

      {/* Lightweight Pure-CSS 3D Kinetic Architectural Sculpture */}
      <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center animate-css-float-3d transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        {/* Outer Anodized Obsidian Ring */}
        <div className="absolute inset-0 rounded-full border-[3px] border-white/20 shadow-[inset_0_0_24px_rgba(255,255,255,0.06)] animate-ring-orbit" />

        {/* Secondary Warm Cream Ceramic Orbital Ring */}
        <div className="absolute inset-5 rounded-full border-2 border-[#F5EFE6]/40 animate-ring-orbit-reverse">
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F5EFE6] shadow-[0_0_10px_rgba(245,239,230,0.6)]" />
        </div>

        {/* Tertiary Deep Orange Accent Ring */}
        <div className="absolute inset-11 rounded-full border border-[#FF6B1A]/75 rotate-45" />

        {/* Core Kinetic Deep-Orange Lacquered Prism */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-[34px] rotate-12 bg-gradient-to-br from-[#FF6B1A] via-[#E85D04] to-[#7C2D12] shadow-[0_24px_48px_rgba(232,93,4,0.38)] border border-white/25 flex items-center justify-center transition-transform duration-500 ease-out group-hover:rotate-[24deg]">
          {/* Specular Apple-style sheen */}
          <div
            className="absolute inset-0 rounded-[34px] pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 48%)',
            }}
          />
          {/* Inner Matte Obsidian Facet */}
          <div className="w-12 h-12 rounded-2xl -rotate-12 bg-[#09090B] border border-[#F5EFE6]/30 shadow-inner flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-[#FF6B1A]" />
          </div>
        </div>
      </div>

      {/* Subtle Grounding Contact Shadow */}
      <div
        className="pointer-events-none absolute bottom-5 w-48 h-6 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(232, 93, 4, 0.28) 0%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />
    </div>
  );
}

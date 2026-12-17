import { ReactNode } from 'react';

interface InteractiveTiltProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function InteractiveTilt({
  children,
  className = '',
}: InteractiveTiltProps) {
  return (
    <div
      className={`group/tilt relative transition-transform duration-300 ease-out hover:-translate-y-1 ${className}`}
    >
      {/* Zero-JS warm orange rim highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background:
            'radial-gradient(480px circle at 50% 0%, rgba(232, 93, 4, 0.12), transparent 65%)',
        }}
      />
      {children}
    </div>
  );
}

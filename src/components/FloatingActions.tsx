import type { ReactNode } from 'react';

interface FloatingActionsProps {
  children: ReactNode;
}

export function FloatingActions({children}: FloatingActionsProps) {
  return (
    <div className="floating-actions pointer-events-none fixed z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3">
      {children}
    </div>
  );
}

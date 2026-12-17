import type { ReactNode } from 'react';
import { Background } from '@/components/ui/background';

export function DemoStage({ children }: { children: ReactNode }) {
  return (
    <div
      data-demo-stage
      className="relative isolate overflow-hidden rounded-xl bg-kumo-canvas p-1.5 sm:p-5"
    >
      <Background
        variant="dither-depth"
        animated={false}
        aria-hidden="true"
        className="absolute inset-0 min-h-0"
      />
      <div
        data-demo-stage-content
        className="relative z-10 rounded-lg bg-card p-3 shadow-md ring ring-kumo-line max-sm:overflow-x-auto sm:p-6"
      >
        {children}
      </div>
    </div>
  );
}

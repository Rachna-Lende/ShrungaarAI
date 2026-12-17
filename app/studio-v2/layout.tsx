import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shrungaar AI Studio — Phase 1',
  description: 'Photorealistic Indian fashion styling with two AI-generated models.',
};

export default function StudioV2Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

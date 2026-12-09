'use client';

import dynamic from 'next/dynamic';

const ImageEditorTool = dynamic(() => import('./image-editor/ImageEditorTool'), {
  loading: () => (
    <div className="min-h-screen bg-[var(--color-paper)] flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-16 h-16 bg-gray-200 rounded-2xl"></div>
        <div className="h-4 w-48 bg-gray-200 rounded"></div>
      </div>
    </div>
  ),
  ssr: false,
});

export default function Home() {
  return <ImageEditorTool />;
}
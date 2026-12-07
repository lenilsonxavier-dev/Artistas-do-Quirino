import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[99999] flex items-center gap-2 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg border border-white/50">
      <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
      Modo Offline — Usando dados salvos.
    </div>
  );
};

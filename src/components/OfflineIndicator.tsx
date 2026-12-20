import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-5 left-4 right-4 sm:right-auto sm:left-5 z-40 flex items-center gap-2.5 rounded-lg bg-[#92400E] text-[#FEF3C7] dark:bg-[#78350F] dark:text-[#FDE68A] px-3.5 py-2.5 text-xs font-medium shadow-lg border border-[#B45309]/40"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>وضع عدم الاتصال — يُعرض المحتوى المحفوظ على جهازك.</span>
    </div>
  );
}

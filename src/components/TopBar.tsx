import { Printer } from 'lucide-react';
import { AppSection } from '../types/legal';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  onPrint: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'monograph', label: 'المرجع' },
  { id: 'cases', label: 'القضايا العملية' },
  { id: 'articles', label: 'جدول المواد' },
  { id: 'glossary', label: 'المسرد' },
  { id: 'quiz', label: 'الاختبار' },
];

export function TopBar({ activeSection, onSelectSection, onPrint }: TopBarProps) {
  const handleNav = (id: AppSection) => {
    onSelectSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 pt-[env(safe-area-inset-top)] border-b border-[#E2DDD3] dark:border-[#2E2A24] bg-[#FBF9F5]/95 dark:bg-[#171512]/95 backdrop-blur-sm">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('monograph')}
          className="font-editorial text-2xl font-bold tracking-tight text-[#14532D] dark:text-[#86EFAC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
        >
          حسان-مدني
        </button>

        {/* Zone 2: 5 concise single-line navigation links (desktop; mobile uses BottomNav) */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm ${
                  isActive
                    ? 'text-[#14532D] dark:text-[#86EFAC] font-semibold'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#EDE8DF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#14532D] dark:bg-[#86EFAC]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Install App action + Print action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <PWAInstallButton />

          <button
            type="button"
            onClick={onPrint}
            aria-label="طباعة المرجع"
            className="inline-flex items-center justify-center gap-2 h-9 sm:h-auto w-9 sm:w-auto sm:px-4 sm:py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] dark:bg-[#166534] dark:hover:bg-[#15803D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
          >
            <Printer className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">طباعة المرجع</span>
          </button>
        </div>
      </div>
    </header>
  );
}

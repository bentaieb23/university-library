import {
  BookOpen,
  BookText,
  ClipboardCheck,
  FileText,
  Scale,
} from 'lucide-react';
import { ComponentType } from 'react';
import { AppSection } from '../types/legal';

interface BottomNavProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
}

const MOBILE_NAV_ITEMS: {
  id: AppSection;
  label: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  { id: 'monograph', label: 'المرجع', icon: BookOpen },
  { id: 'cases', label: 'القضايا', icon: Scale },
  { id: 'articles', label: 'المواد', icon: FileText },
  { id: 'glossary', label: 'المسرد', icon: BookText },
  { id: 'quiz', label: 'الاختبار', icon: ClipboardCheck },
];

export function BottomNav({ activeSection, onSelectSection }: BottomNavProps) {
  const handleSelect = (id: AppSection) => {
    onSelectSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="التنقل السفلي"
      className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#E2DDD3] dark:border-[#2E2A24] bg-[#FBF9F5]/95 dark:bg-[#171512]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {MOBILE_NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D] ${
                isActive
                  ? 'text-[#14532D] dark:text-[#86EFAC] font-semibold'
                  : 'text-[#78716C] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#EDE8DF]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-[#14532D] dark:bg-[#86EFAC]"
                />
              )}
              <Icon className="w-[19px] h-[19px]" aria-hidden={true} />
              <span className="text-[11px] leading-none whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

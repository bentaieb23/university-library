import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Copy,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

type GuideTab = 'android' | 'ios';

export function PWAInstallButton() {
  const { isInstalled, isInstallable, platform, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<GuideTab>('android');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (platform === 'ios') {
      setActiveTab('ios');
    } else {
      setActiveTab('android');
    }
  }, [platform]);

  useEffect(() => {
    if (!guideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideOpen]);

  // Suppress install UI entirely when running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const handlePrimaryClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        return;
      }
      return;
    }
    setGuideOpen(true);
  };

  const handleCopyUrl = () => {
    const url = window.location.origin;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={handlePrimaryClick}
        aria-label="تثبيت التطبيق على الهاتف"
        className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-medium rounded-md border border-[#14532D]/35 dark:border-[#86EFAC]/35 text-[#14532D] dark:text-[#86EFAC] bg-[#14532D]/5 hover:bg-[#14532D]/12 dark:bg-[#86EFAC]/8 dark:hover:bg-[#86EFAC]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
      >
        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">تثبيت التطبيق</span>
        <span className="sm:hidden">تثبيت</span>
      </button>

      {guideOpen &&
        createPortal(
          <div
            className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            onClick={() => setGuideOpen(false)}
          >
            <div
              className="w-full sm:max-w-md rounded-t-2xl sm:rounded-xl bg-[#FBF9F5] dark:bg-[#1C1A17] border border-[#E2DDD3] dark:border-[#2E2A24] shadow-2xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-6"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2DDD3] dark:border-[#2E2A24]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#14532D] flex items-center justify-center shrink-0 overflow-hidden border border-[#C8A96A]/35">
                  <img
                    src="/pwa-192x192.png"
                    alt="أيقونة تطبيق حسان-مدني"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3
                    id="pwa-install-title"
                    className="font-editorial text-xl font-bold text-[#14532D] dark:text-[#86EFAC]"
                  >
                    تثبيت حسان-مدني على هاتفك
                  </h3>
                  <p className="text-xs text-[#78716C] dark:text-[#A8A29E]">
                    يعمل كتطبيق مستقل ويدعم القراءة دون إنترنت
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="إغلاق نافذة التثبيت"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#57534E] dark:text-[#A8A29E] hover:bg-[#EBE6DF] dark:hover:bg-[#292524] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Platform switcher tabs */}
            <div
              role="tablist"
              aria-label="اختر نوع الهاتف"
              className="mt-4 grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#EFEBE3] dark:bg-[#26231F]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'android'}
                onClick={() => setActiveTab('android')}
                className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'android'
                    ? 'bg-[#FBF9F5] dark:bg-[#141311] text-[#14532D] dark:text-[#86EFAC] shadow-sm'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#EDE8DF]'
                }`}
              >
                أندرويد (Chrome)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ios'}
                onClick={() => setActiveTab('ios')}
                className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'ios'
                    ? 'bg-[#FBF9F5] dark:bg-[#141311] text-[#14532D] dark:text-[#86EFAC] shadow-sm'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#EDE8DF]'
                }`}
              >
                آيفون (Safari)
              </button>
            </div>

            {activeTab === 'android' ? (
              <ol className="mt-5 space-y-3.5 text-sm text-[#292524] dark:text-[#E7E5E4]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14532D]/12 dark:bg-[#86EFAC]/15 text-[#14532D] dark:text-[#86EFAC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    1
                  </span>
                  <span className="leading-6">
                    افتح هذا الرابط في متصفح <strong>Chrome</strong> على هاتفك.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14532D]/12 dark:bg-[#86EFAC]/15 text-[#14532D] dark:text-[#86EFAC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    2
                  </span>
                  <span className="leading-6 inline-flex flex-wrap items-center gap-1">
                    اضغط على أيقونة القائمة
                    <MoreVertical className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC] inline shrink-0" aria-hidden="true" />
                    في أعلى المتصفح.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14532D]/12 dark:bg-[#86EFAC]/15 text-[#14532D] dark:text-[#86EFAC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    3
                  </span>
                  <span className="leading-6 inline-flex flex-wrap items-center gap-1">
                    اختر <strong>تثبيت التطبيق</strong> أو <strong>الإضافة إلى الشاشة الرئيسية</strong>.
                    <Smartphone className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC] inline shrink-0" aria-hidden="true" />
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-5 space-y-3.5 text-sm text-[#292524] dark:text-[#E7E5E4]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14532D]/12 dark:bg-[#86EFAC]/15 text-[#14532D] dark:text-[#86EFAC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    1
                  </span>
                  <span className="leading-6">
                    افتح هذا الرابط في متصفح <strong>Safari</strong> على الآيفون أو الآيباد.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14532D]/12 dark:bg-[#86EFAC]/15 text-[#14532D] dark:text-[#86EFAC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    2
                  </span>
                  <span className="leading-6 inline-flex flex-wrap items-center gap-1">
                    اضغط على زر <strong>مشاركة</strong>
                    <Share className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC] inline shrink-0" aria-hidden="true" />
                    في شريط Safari.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14532D]/12 dark:bg-[#86EFAC]/15 text-[#14532D] dark:text-[#86EFAC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    3
                  </span>
                  <span className="leading-6 inline-flex flex-wrap items-center gap-1">
                    مرر للأسفل واختر <strong>إضافة إلى الشاشة الرئيسية</strong>
                    <PlusSquare className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC] inline shrink-0" aria-hidden="true" />
                    ثم <strong>إضافة</strong>.
                  </span>
                </li>
              </ol>
            )}

            <div className="mt-6 pt-4 border-t border-[#E2DDD3] dark:border-[#2E2A24] flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-md border border-[#D6CEBE] dark:border-[#3D3730] text-[#1C1917] dark:text-[#EDE8DF] hover:bg-[#EBE6DF]/60 dark:hover:bg-[#292524] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copied ? 'تم نسخ الرابط' : 'نسخ رابط التطبيق'}</span>
              </button>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="px-5 py-2.5 text-xs font-medium rounded-md bg-[#14532D] text-[#FBF9F5] hover:bg-[#0F3F22] dark:bg-[#166534] dark:hover:bg-[#15803D] transition-colors cursor-pointer"
              >
                حسناً
              </button>
            </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

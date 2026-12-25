import { useLang } from '../i18n/useLang';
import { UI } from '../data/uiCopy';
export default function SkipLink() {
  const lang = useLang();
  return (
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#002F6C] focus:shadow-lg">
      {UI[lang].skipLink}
    </a>
  );
}

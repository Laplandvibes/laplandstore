import PrivacyContent from '../shared/Legal/PrivacyContent';
import { useLang } from '../i18n/useLang';
import { PAGE_META } from '../data/pageMeta.mjs';
import { useSEO } from '../lib/useSEO';

export default function PrivacyPolicy() {
  const lang = useLang();
  const m = PAGE_META['/privacy'][lang];
  useSEO({ title: m.title, description: m.description, path: '/privacy/' });
  return (
    <div className="sk-ehdot">
      <div className="ev-sisus">
        <div className="sk-ehdot-kortti">
          <PrivacyContent siteName="LaplandStore" lang={lang} variant="shop" />
        </div>
      </div>
    </div>
  );
}

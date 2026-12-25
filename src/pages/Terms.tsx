import TermsContent from '../shared/Legal/TermsContent';
import { useLang } from '../i18n/useLang';
import { PAGE_META } from '../data/pageMeta.mjs';
import { useSEO } from '../lib/useSEO';

export default function Terms() {
  const lang = useLang();
  const m = PAGE_META['/terms'][lang];
  useSEO({ title: m.title, description: m.description, path: '/terms/' });
  return (
    <div className="sk-ehdot">
      <div className="ev-sisus">
        <div className="sk-ehdot-kortti">
          <TermsContent siteName="LaplandStore" siteUrl="laplandstore.fi" lang={lang} variant="shop" />
        </div>
      </div>
    </div>
  );
}

import CookieContent from '../shared/Legal/CookieContent';
import { useLang } from '../i18n/useLang';
import { PAGE_META } from '../data/pageMeta.mjs';
import { useSEO } from '../lib/useSEO';

export default function CookiePolicy() {
  const lang = useLang();
  const m = PAGE_META['/cookie-policy'][lang];
  useSEO({ title: m.title, description: m.description, path: '/cookie-policy/' });
  return (
    <div className="sk-ehdot">
      <div className="ev-sisus">
        <div className="sk-ehdot-kortti">
          <CookieContent siteId="laplandstore" siteName="LaplandStore" lang={lang} />
        </div>
      </div>
    </div>
  );
}

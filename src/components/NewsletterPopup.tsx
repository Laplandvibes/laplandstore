import SharedNewsletterPopup from '../shared/NewsletterPopup';
// Teksti ja ulkoasu ovat verkoston yhteiset (23.12.2026). Ei lupauksia hälytyksistä eikä lähetystahdista (9.8.2026).
import { useLang } from '../lang';
import { SUPABASE_URL, SUPABASE_ANON_KEY as SUPABASE_KEY } from '../lib/supabase';


// Founder popup (2026-08-09): the per-locale dict/headline tables are gone —
// the shared founder default (Vesa + spiral avatar + social links) is the
// network standard. Do not re-add per-site copy overrides here.
export default function NewsletterPopup() {
  const { lang } = useLang();
  return (
    <SharedNewsletterPopup
      lang={lang as 'en' | 'fi' | 'de' | 'ja' | 'es' | 'pt-BR' | 'zh-CN' | 'ko' | 'fr' | 'it' | 'nl' | 'sv'}
      siteId="laplandstore"
      brandWord="STORE"
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_KEY}
    />
  );
}

import SharedNewsletterPopup from '../shared/NewsletterPopup';
import { useLang, useLocalePath } from '../i18n/useLang';
import { SUPABASE_URL, SUPABASE_ANON_KEY as SUPABASE_KEY } from '../lib/supabase';

export default function NewsletterPopup() {
  const lang = useLang();
  const tp = useLocalePath();
  return (
    <SharedNewsletterPopup
      lang={lang}
      siteId="laplandstore"
      brandWord="STORE"
      privacyHref={tp('/privacy')}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_KEY}
    />
  );
}

import { Link } from 'react-router-dom';
import { useLang } from '../i18n/useLang';
import { UI } from '../data/uiCopy';
import { href } from '../lib/polku';

export default function NotFound() {
  const lang = useLang();
  const ui = UI[lang];
  return (
    <div className="sk-ehdot">
      <div className="ev-sisus">
        <div className="sk-ehdot-kortti">
          <h1>{ui.notFoundTitle}</h1>
          <p>{ui.notFoundBody}</p>
          <p className="mt-6">
            <Link to={href(lang, '/')} className="ev-nappi ev-nappi--teko">{ui.backHome}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

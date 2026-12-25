import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { LANG_PREFIX } from '../lang';

const ETULIITTEET = new Set(Object.values(LANG_PREFIX));

/** Sivun nimi ilman kieltä: '/privacy' ja '/fi/privacy/' ovat sama sivu. */
const sivu = (polku: string): string => polku.split('/').filter((osa) => !ETULIITTEET.has(osa)).join('/');

/**
 * Uusi sivu alkaa alusta. React Router vaihtaa sivun mutta jättää vierityskohdan ennalleen, joten alaosan linkki
 * tietosuojasivulle avasi sivun sen lopusta. Kielen vaihto pitää lukijan samassa kohdassa, linkin osioon hoitaa
 * OsioonVieritys ja takaisin-napin selain.
 */
export default function SivunAlku() {
  const { pathname, hash, key } = useLocation();
  const tapa = useNavigationType();
  const edellinen = useRef(pathname);

  useEffect(() => {
    const ennen = edellinen.current;
    edellinen.current = pathname;
    if (tapa === 'POP' || hash.length > 1) return;
    if (ennen !== pathname && sivu(ennen) === sivu(pathname)) return;
    window.scrollTo(0, 0);
  }, [pathname, hash, key, tapa]);

  return null;
}

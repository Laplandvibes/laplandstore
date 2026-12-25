import { useState, useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import EcosystemMenu from '../shared/EcosystemMenu';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { useLang, type Lang } from '../i18n/useLang';
import { SIVUT } from '../data/sisalto.generated';
import { UI, type TopicKey } from '../data/uiCopy';
import { href } from '../lib/polku';

import type { CSSProperties } from 'react';
import '../shared/uusiIlme/ylapalkki.css';

const WM_STYLE = { '--lv-wm-k': 8.122 } as CSSProperties;
const samePath = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

const MENU: Record<Lang, { open: string; close: string }> = {
  en: { open: 'Open menu', close: 'Close menu' }, fi: { open: 'Avaa valikko', close: 'Sulje valikko' },
  de: { open: 'Menü öffnen', close: 'Menü schließen' }, fr: { open: 'Ouvrir le menu', close: 'Fermer le menu' },
  it: { open: 'Apri il menu', close: 'Chiudi il menu' }, es: { open: 'Abrir menú', close: 'Cerrar menú' },
  'pt-BR': { open: 'Abrir menu', close: 'Fechar menu' }, nl: { open: 'Menu openen', close: 'Menu sluiten' },
  sv: { open: 'Öppna menyn', close: 'Stäng menyn' }, ja: { open: 'メニューを開く', close: 'メニューを閉じる' },
  ko: { open: '메뉴 열기', close: '메뉴 닫기' }, 'zh-CN': { open: '打开菜单', close: '关闭菜单' },
};

function Dropdown({ label, active, wide, children }: { label: string; active: boolean; wide?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const loc = useLocation();
  useEffect(() => { setOpen(false); }, [loc.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  }, [open]);
  const later = (v: boolean) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(v), 150); };
  return (
    <div ref={ref} className="relative" onMouseEnter={() => later(true)} onMouseLeave={() => later(false)}>
      <button type="button" aria-expanded={open} aria-haspopup="true"
        onClick={() => { window.clearTimeout(timer.current); setOpen((v) => !v); }}
        className={`inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${active ? 'yp-linkki yp-nyt' : 'yp-linkki'}`}>
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div hidden={!open} className={`absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-2xl border border-[#B4C7DD] bg-white p-4 shadow-[0_24px_50px_-18px_rgba(0,47,108,0.45)] ${wide ? 'w-[340px]' : 'w-72'}`}>
        {children}
      </div>
    </div>
  );
}

function PanelLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link to={to} className={`block rounded-xl px-3 py-2.5 no-underline transition-colors hover:bg-[#EAF2FB] ${active ? 'bg-[#EAF2FB]' : ''}`}>
      <span className={`font-body text-sm font-semibold ${active ? 'text-[#BE185D]' : 'text-[#0F172A]'}`}>{label}</span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const lang = useLang();
  const ui = UI[lang];
  const path = loc.pathname;
  const home = href(lang, '/');
  const towns = (SIVUT.etusivu.langs[lang].osiot.find((o) => o.id === 'paikat')?.paikat ?? []).map((p) => ({
    to: p.linkki ?? '/', label: p.h3 ?? '',
  }));
  const topicMap: { key: TopicKey; page: string }[] = [
    { key: 'puukko', page: 'puukko' }, { key: 'kuksa', page: 'kuksa' }, { key: 'saam', page: 'saamenkasityo' },
    { key: 'taljat', page: 'taljat-ja-sarvi' }, { key: 'pajat', page: 'pajat' },
  ];
  const topics = topicMap.map((t) => ({ to: href(lang, `/${SIVUT[t.page].slug}/`), label: ui.topics[t.key] }));
  const inGroup = (items: { to: string }[]) => items.some((i) => samePath(path, i.to));
  const homeActive = samePath(path, home);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [loc.pathname]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [open]);

  const row = (item: { to: string; label: string }) => {
    const active = samePath(path, item.to);
    return (
      <Link key={item.to} to={item.to} className={`flex min-h-12 items-center border-l-[3px] py-2.5 pl-[13px] pr-4 font-body text-base font-semibold no-underline ${active ? 'border-[#DB2777] bg-[#EAF2FB] text-[#002F6C]' : 'border-transparent text-[#0F172A]'}`}>
        {item.label}
      </Link>
    );
  };

  return (
    <header className={`yp${scrolled ? ' yp--vieritetty' : ''} fixed top-0 inset-x-0 z-50`}>
      <div className="lv-navrivi max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 h-16">
        <div className="lv-navvasen flex items-center gap-2 sm:gap-5 min-w-0">
          <EcosystemMenu lang={lang} currentDomain="laplandstore.fi" variant="light" />
          <div className="lv-wm-paikka">
            <Link to={home} className="flex items-center shrink-0 xl:mr-2 min-h-11" style={{ textDecoration: 'none' }}>
              <span translate="no" className="notranslate lv-wm text-3xl leading-none inline-block" data-lv-sanamerkki="" style={WM_STYLE}>
                <img src="/brand/laplandstore-tummalle-virallinen.svg" alt="#LaplandStore" width={1149} height={141} style={{ width: `${8.122}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
              </span>
            </Link>
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-0.5" aria-label={ui.navHome}>
          <Link to={home} className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium no-underline transition-colors ${homeActive ? 'yp-linkki yp-nyt' : 'yp-linkki'}`}>
            {ui.navHome}
          </Link>
          <Dropdown label={ui.navTowns} active={inGroup(towns)}>
            {towns.map((t) => <PanelLink key={t.to} {...t} active={samePath(path, t.to)} />)}
          </Dropdown>
          <Dropdown label={ui.navTopics} active={inGroup(topics)}>
            {topics.map((t) => <PanelLink key={t.to} {...t} active={samePath(path, t.to)} />)}
          </Dropdown>
          <div className="ml-1.5 mr-2">
            <LanguageSwitcher tone="light" />
          </div>
          <Link to={`${home}#paikkakunnat`} className="px-5 py-2 text-sm font-semibold rounded-full transition-all duration-200 hover:bg-[#BE185D] bg-[#DB2777] text-white whitespace-nowrap shrink-0 no-underline">
            {ui.heroCta}
          </Link>
        </nav>

        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitcher tone="light" />
          <button type="button" className="yp-nappi shrink-0 flex h-11 w-11 items-center justify-center rounded-full transition-colors"
            onClick={() => setOpen(!open)} aria-label={open ? MENU[lang].close : MENU[lang].open} aria-expanded={open}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && createPortal(
        <>
          <button type="button" aria-label={MENU[lang].close} onClick={() => setOpen(false)}
            className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] hidden bg-[#002F6C]/40 md:block" />
          <nav className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] yp-peite overflow-y-auto overscroll-contain pb-10 md:left-auto md:w-[400px] md:border-l md:border-[#B4C7DD]">
            <div className="p-4">
              <Link to={home} className="flex min-h-14 items-center justify-center rounded-full bg-[#DB2777] px-3 text-center font-body text-base font-bold text-white no-underline">{ui.navHome}</Link>
            </div>
            <p className="mb-1.5 mt-2 px-4 font-body text-sm font-semibold text-[#475569]">{ui.navTowns}</p>
            {towns.map(row)}
            <p className="mb-1.5 mt-4 px-4 font-body text-sm font-semibold text-[#475569]">{ui.navTopics}</p>
            {topics.map(row)}
          </nav>
        </>,
        document.body,
      )}
    </header>
  );
}

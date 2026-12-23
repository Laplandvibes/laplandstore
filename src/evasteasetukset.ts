import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandstore.fi evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandstore_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandstore.fi',
  palvelut: {
    googleAnalytics: 'G-VCL88MVXK5',
    getYourGuide: 'VRMKD7N',
  },
};

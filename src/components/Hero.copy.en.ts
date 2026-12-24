// Auto-split per-locale copy chunk. EN is the source of truth for the shape.
const copy = {
  badge1: (n: number) => `${n} Lapland boutiques`,
  badge2: (n: number) => `${n} towns and villages`,
  badge3: 'Online + brick-and-mortar',
  titleA: 'Bring a piece of',
  titleHi: 'Lapland',
  titleB: ' home',
  sub1: 'Rovaniemi puukko knives, Inari silver and Saariselkä berry jams.',
  sub2: 'See where the shops are and which of them also sell online.',
  cta1: 'Browse boutiques',
  cta2: 'Lapland delicacies',
};

export type CopyShape = typeof copy;
export default copy;

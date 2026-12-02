import type { Era, EraId, Theme, ThemeId } from './types';

export const ERAS: Record<EraId, Era> = {
  gilded: {
    id: 'gilded',
    name: 'Exclusion at the Golden Gate',
    span: '1882 – 1898',
    paper: '#ece0c4',
    ink: '#33251a',
    muted: '#7d6a52',
    accent: '#8a2e1c',
    display: '"IM Fell English", "Iowan Old Style", Georgia, serif',
  },
  quota: {
    id: 'quota',
    name: 'The Quota Years',
    span: '1898 – 1941',
    paper: '#e4ddcc',
    ink: '#2c2925',
    muted: '#6f675b',
    accent: '#6b4627',
    display: '"IM Fell English", "Iowan Old Style", Georgia, serif',
  },
  wartime: {
    id: 'wartime',
    name: 'Emergency and Removal',
    span: '1941 – 1944',
    paper: '#d9d7d0',
    ink: '#1d1d1c',
    muted: '#5c5c58',
    accent: '#962b21',
    display: '"Oswald", "Arial Narrow", sans-serif',
  },
  coldwar: {
    id: 'coldwar',
    name: 'Cold War Reform',
    span: '1944 – 1965',
    paper: '#eee6d6',
    ink: '#1c3540',
    muted: '#566a70',
    accent: '#c25a26',
    display: '"Jost", "Futura", "Century Gothic", sans-serif',
  },
  contemporary: {
    id: 'contemporary',
    name: 'Security and the Executive',
    span: '2017 – 2018',
    paper: '#eef0f1',
    ink: '#151a20',
    muted: '#566170',
    accent: '#2c55c4',
    display: '"Inter Tight", "Helvetica Neue", Arial, sans-serif',
  },
};

export const THEMES: Record<ThemeId, Theme> = {
  sovereignty: {
    id: 'sovereignty',
    name: 'National sovereignty',
    description:
      'Exclusion defended as an inherent power of an independent nation to decide who may enter its territory.',
    colorVar: '--t-sovereignty',
  },
  security: {
    id: 'security',
    name: 'National security & emergency',
    description:
      'Restrictions justified as necessary responses to foreign threats, war, or perceived danger.',
    colorVar: '--t-security',
  },
  executive: {
    id: 'executive',
    name: 'Executive authority',
    description:
      'Power exercised by the President or military commanders, by order or by authority delegated from Congress.',
    colorVar: '--t-executive',
  },
  racial: {
    id: 'racial',
    name: 'Racial & national exclusion',
    description:
      'Policies that drew legal lines around particular racial, national, or religious populations.',
    colorVar: '--t-racial',
  },
  constitutional: {
    id: 'constitutional',
    name: 'Constitutional protections',
    description:
      'The limits the Constitution places on government power over individuals — and when courts enforced them.',
    colorVar: '--t-constitutional',
  },
  deference: {
    id: 'deference',
    name: 'Judicial deference',
    description:
      'The Supreme Court’s willingness to accept the political branches’ judgments about national interest.',
    colorVar: '--t-deference',
  },
};

export const THEME_ORDER: ThemeId[] = [
  'sovereignty',
  'security',
  'executive',
  'racial',
  'constitutional',
  'deference',
];

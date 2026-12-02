/**
 * Structured data model for the journey.
 *
 * Every factual claim on a stop should be traceable to a `SourceRef`
 * (a Works Cited entry or a primary/reference source listed in sources.ts).
 */

export type EraId = 'gilded' | 'quota' | 'wartime' | 'coldwar' | 'contemporary';

/** What kind of movement or power a stop concerns. Drives marker glyph + label. */
export type Category =
  | 'restriction' // law or order restricting immigration / entry
  | 'court' // Supreme Court decision
  | 'removal' // forced internal removal / incarceration (NOT migration)
  | 'limit' // constitutional limit on government power
  | 'reform' // removal of a discriminatory restriction
  | 'event' // political / historical event
  | 'source' // primary source as its own stop
  | 'synthesis'; // conclusion

export type ThemeId =
  | 'sovereignty'
  | 'security'
  | 'executive'
  | 'racial'
  | 'constitutional'
  | 'deference';

export type VehicleId = 'steamship' | 'liner' | 'halted' | 'propliner' | 'jet' | 'widebody';

export type LensId = 'ngai' | 'agamben';

export interface SourceRef {
  /** key into SOURCES */
  id: string;
  /** pinpoint, e.g. "at 606" */
  pin?: string;
}

export interface Quote {
  text: string;
  speaker: string;
  source: SourceRef;
  /** optional bracketed note shown under the quote */
  note?: string;
}

export interface ImageRef {
  /** key into IMAGES */
  id: string;
}

export interface Echo {
  to: string; // stop id
  theme: ThemeId;
  note: string;
}

export interface Stop {
  id: string;
  /** context stops are factual but not discussed in the essay */
  context?: boolean;
  category: Category;
  era: EraId;
  year: number;
  /** fractional month for placement inside a year (1–12) */
  month?: number;
  dateLabel: string;
  title: string;
  kicker: string;
  /** one-sentence standfirst */
  lede: string;
  sections: {
    context?: string;
    happened?: string[];
    affected?: string;
    justification?: { basis: string; text: string };
    significance?: string;
  };
  quotes?: Quote[];
  images?: ImageRef[];
  lenses?: Partial<Record<LensId, string>>;
  themes: ThemeId[];
  echoes?: Echo[];
  sources: SourceRef[];
  /** short label for the minimap */
  short: string;
}

export interface Theme {
  id: ThemeId;
  name: string;
  description: string;
  /** CSS custom property name for its colour */
  colorVar: string;
}

export interface Era {
  id: EraId;
  name: string;
  span: string;
  /** palette — interpolated as the visitor travels */
  paper: string;
  ink: string;
  muted: string;
  accent: string;
  /** css font-family token for display type */
  display: string;
}

export interface Source {
  id: string;
  /** MLA-formatted Works Cited entry (HTML allowed for italics) */
  mla: string;
  url?: string;
  /** true when the entry appears in the essay's own Works Cited */
  inEssay: boolean;
  /** note shown when the entry was added by the exhibition */
  addedNote?: string;
}

export interface ArchiveImage {
  id: string;
  file: string;
  alt: string;
  /** original caption, quoted */
  caption: string;
  credit: string;
  date: string;
  license: string;
  url: string;
  /** optional terminology note */
  note?: string;
}

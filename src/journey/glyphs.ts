import type { Category } from '../data/types';

/**
 * Category glyphs — a small visual vocabulary that distinguishes immigration
 * restriction, forced removal, constitutional limits, reform, etc.
 * Returns SVG markup centred on (0,0) within a radius r.
 */
export function glyph(cat: Category, r = 9, context = false): string {
  const dash = context ? ' stroke-dasharray="2.2 2"' : '';
  const ring = `<circle r="${r}" class="g-ring"${dash}/>`;
  const k = r * 0.5;
  switch (cat) {
    case 'restriction': // a closed gate
      return `${ring}<path class="g-ink" d="M${-k} ${-k} L${-k} ${k} M${k} ${-k} L${k} ${k} M${-k} 0 L${k} 0"/>`;
    case 'court': // a column with pediment
      return `${ring}<path class="g-ink" d="M${-k} ${-k * 0.35} L0 ${-k} L${k} ${-k * 0.35} Z M${-k * 0.55} ${-k * 0.2} L${-k * 0.55} ${k * 0.8} M0 ${-k * 0.2} L0 ${k * 0.8} M${k * 0.55} ${-k * 0.2} L${k * 0.55} ${k * 0.8} M${-k} ${k} L${k} ${k}"/>`;
    case 'removal': // hatched — forced removal
      return `<circle r="${r}" class="g-ring g-solid"${dash}/><path class="g-paper" d="M${-k} ${k} L${k} ${-k} M${-k * 1.3} ${k * 0.2} L${k * 0.2} ${-k * 1.3} M${-k * 0.2} ${k * 1.3} L${k * 1.3} ${-k * 0.2}"/>`;
    case 'limit': // a shield line — constitutional limit
      return `${ring}<path class="g-ink" d="M${-k} ${-k * 0.8} L${k} ${-k * 0.8} L${k} ${k * 0.1} Q${k} ${k} 0 ${k * 1.2} Q${-k} ${k} ${-k} ${k * 0.1} Z"/>`;
    case 'reform': // an opened gate
      return `${ring}<path class="g-ink" d="M${-k} ${-k} L${-k} ${k} M${-k} 0 L${k * 0.6} ${-k * 0.8}"/>`;
    case 'event':
      return `${ring}<path class="g-fill" d="M0 ${-k} L${k} 0 L0 ${k} L${-k} 0 Z"/>`;
    case 'source': // document
      return `${ring}<path class="g-ink" d="M${-k * 0.7} ${-k} L${k * 0.35} ${-k} L${k * 0.75} ${-k * 0.6} L${k * 0.75} ${k} L${-k * 0.7} ${k} Z M${-k * 0.35} ${-k * 0.25} L${k * 0.4} ${-k * 0.25} M${-k * 0.35} ${k * 0.25} L${k * 0.4} ${k * 0.25}"/>`;
    case 'synthesis':
      return `${ring}<path class="g-ink" d="M0 ${-k} L0 ${k} M${-k * 0.87} ${-k / 2} L${k * 0.87} ${k / 2} M${-k * 0.87} ${k / 2} L${k * 0.87} ${-k / 2}"/>`;
  }
}

export const CATEGORY_LABEL: Record<Category, string> = {
  restriction: 'Immigration restriction',
  court: 'Supreme Court decision',
  removal: 'Forced internal removal',
  limit: 'Constitutional limit',
  reform: 'Removal of a restriction',
  event: 'Historical event',
  source: 'Primary source',
  synthesis: 'Conclusion',
};

export function glyphSvg(cat: Category, size = 22, context = false): string {
  const r = size / 2 - 1.5;
  return `<svg class="glyph" width="${size}" height="${size}" viewBox="${-size / 2} ${-size / 2} ${size} ${size}" aria-hidden="true">${glyph(cat, r, context)}</svg>`;
}

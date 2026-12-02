/** Destination panel: the exhibition placard revealed on arrival. */
import { IMAGES, SOURCES } from '../data/sources';
import { THEMES } from '../data/eras';
import type { Stop } from '../data/types';
import { CATEGORY_LABEL, glyphSvg } from '../journey/glyphs';
import { TRACK, byId } from '../journey/track';

const strip = (html: string) => html.replace(/<[^>]+>/g, '');

/** Short citation for inline use: "Korematsu v. United States, at 246". */
function shortCite(id: string, pin?: string) {
  const src = SOURCES[id];
  if (!src) return '';
  const short: Record<string, string> = {
    agamben: 'Agamben, <i>State of Exception</i>',
    chaeChanPing: '<i>Chae Chan Ping v. United States</i>, 130 U.S. 581',
    lange: 'Lange, <i>Posted Exclusion Orders</i>',
    ngai: 'Ngai, <i>Impossible Subjects</i>',
    korematsu: '<i>Korematsu v. United States</i>, 323 U.S. 214',
    trumpHawaii: '<i>Trump v. Hawaii</i>, 585 U.S. 667',
    wongKimArk: '<i>United States v. Wong Kim Ark</i>, 169 U.S. 649',
    fitzgerald: 'FitzGerald and Cook-Martín, <i>Culling the Lines</i>',
    essay: 'Gozek, “The Evolution of Exclusion”',
    naraExclusionAct: 'National Archives, “Chinese Exclusion Act (1882)”',
    naraEO9066: 'National Archives, “Executive Order 9066”',
    stateChinese: 'Office of the Historian, “Chinese Immigration and the Chinese Exclusion Acts”',
    state1924: 'Office of the Historian, “The Immigration Act of 1924”',
    lbj1965: 'Johnson, “Remarks at the Signing of the Immigration Bill”',
  };
  const base = short[id] ?? strip(src.mla);
  const p = pin ? (id === 'essay' ? ` (${pin})` : `, ${pin}`) : '';
  return `${base}${p}`;
}

export function renderPanel(stop: Stop, lensesOn: boolean): string {
  const t = byId(stop.id);
  const prev = TRACK[t.index - 1]?.stop;
  const next = TRACK[t.index + 1]?.stop;
  const S = stop.sections;

  const figures = (stop.images ?? [])
    .map(({ id }) => {
      const im = IMAGES[id];
      return `<figure class="archive">
        <button class="archive-zoom" data-zoom="${im.id}" aria-label="Enlarge photograph: ${im.alt}">
          <img src="${im.file}" alt="${im.alt}" loading="lazy" decoding="async" />
        </button>
        <figcaption>
          <span class="cap">${im.caption}</span>
          <span class="credit">${im.credit}. ${im.license}.</span>
          ${im.note ? `<span class="term-note">${im.note}</span>` : ''}
        </figcaption>
      </figure>`;
    })
    .join('');

  const quotes = (stop.quotes ?? [])
    .map(
      (q) => `<blockquote class="quote">
        <p>${q.text}</p>
        <footer>— ${q.speaker}<cite>${shortCite(q.source.id, q.source.pin)}</cite></footer>
        ${q.note ? `<p class="quote-note">${q.note}</p>` : ''}
      </blockquote>`,
    )
    .join('');

  const lenses = stop.lenses
    ? `<section class="lenses${lensesOn ? '' : ' is-collapsed'}" aria-label="Theoretical lenses">
        ${stop.lenses.ngai ? `<div class="lens lens-ngai"><h4>Through Ngai</h4><p>${stop.lenses.ngai}</p></div>` : ''}
        ${stop.lenses.agamben ? `<div class="lens lens-agamben"><h4>Through Agamben</h4><p>${stop.lenses.agamben}</p></div>` : ''}
      </section>`
    : '';

  const echoes = (stop.echoes ?? [])
    .map((e) => {
      const to = byId(e.to);
      return `<li><button class="echo" data-goto="${to.index}" style="--c: var(${THEMES[e.theme].colorVar})">
        <span class="echo-theme">${THEMES[e.theme].name}</span>
        <span class="echo-to">${to.stop.title} · ${to.stop.year}</span>
        <span class="echo-note">${e.note}</span>
      </button></li>`;
    })
    .join('');

  const themes = stop.themes
    .map((th) => `<li class="theme-chip" style="--c: var(${THEMES[th].colorVar})" title="${THEMES[th].description}">${THEMES[th].name}</li>`)
    .join('');

  const sources = stop.sources.map((r) => `<li>${shortCite(r.id, r.pin)}</li>`).join('');

  const happened = S.happened?.length
    ? `<section><h3>What happened</h3><ul class="happened">${S.happened.map((h) => `<li>${h}</li>`).join('')}</ul></section>`
    : '';

  return `
  <article class="placard cat-${stop.category}${stop.context ? ' is-context' : ''}" aria-labelledby="placard-title">
    <header class="placard-head">
      <p class="kicker">${glyphSvg(stop.category, 20, stop.context)}<span>${stop.context ? '<b class="ctx-flag">Context — not in the essay</b> · ' : ''}${CATEGORY_LABEL[stop.category]}</span></p>
      <p class="date">${stop.dateLabel}</p>
      <h2 id="placard-title" tabindex="-1">${stop.title}</h2>
      <p class="sub">${stop.kicker}</p>
      <p class="lede">${stop.lede}</p>
    </header>
    ${stop.category === 'removal' || stop.id === 'exclusion-order' ? `<p class="distinction"><b>Not immigration.</b> This was the forced removal and incarceration of people already living in the United States — most of them citizens.</p>` : ''}
    ${figures}
    ${S.context ? `<section><h3>Context</h3><p>${S.context}</p></section>` : ''}
    ${happened}
    ${S.affected ? `<section><h3>Who was affected</h3><p>${S.affected}</p></section>` : ''}
    ${S.justification ? `<section class="justification"><h3>Legal &amp; political justification</h3><p class="basis">${S.justification.basis}</p><p>${S.justification.text}</p></section>` : ''}
    ${S.significance ? `<section class="significance"><h3>Why it matters to the argument</h3><p>${S.significance}</p></section>` : ''}
    ${quotes ? `<section class="quotes"><h3>In their words</h3>${quotes}</section>` : ''}
    ${lenses}
    <section class="threads-sec"><h3>Threads</h3><ul class="theme-chips">${themes}</ul>${echoes ? `<ul class="echoes">${echoes}</ul>` : ''}</section>
    <section class="sources"><h3>Sources</h3><ol>${sources}</ol></section>
    <nav class="placard-nav" aria-label="Adjacent destinations">
      ${prev ? `<button data-goto="${t.index - 1}" class="pn prev"><span>← ${prev.year}</span>${prev.short}</button>` : '<span></span>'}
      ${next ? `<button data-goto="${t.index + 1}" class="pn next"><span>${next.category === 'synthesis' ? 'Arrival' : next.year} →</span>${next.short}</button>` : ''}
    </nav>
  </article>`;
}

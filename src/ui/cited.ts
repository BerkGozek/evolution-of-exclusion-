/** Works Cited, added sources, image credits and a note on method. */
import { ADDED_SOURCES, ESSAY_WORKS_CITED, IMAGES, SOURCES } from '../data/sources';

const entry = (id: string) => {
  const s = SOURCES[id];
  const link = s.url ? ` <a href="${s.url}" target="_blank" rel="noopener">Source ↗</a>` : '';
  return `<li><p class="mla">${s.mla}${link}</p>${s.addedNote ? `<p class="added-note">${s.addedNote}</p>` : ''}</li>`;
};

export function renderCited(): string {
  return `
  <div class="cited-inner">
    <header>
      <p class="f-kicker">Bibliography</p>
      <h2 id="cited-title">Works Cited</h2>
      <p class="cited-lede">The essay’s own Works Cited, preserved in its original order.</p>
    </header>
    <ol class="cited-list">${ESSAY_WORKS_CITED.map(entry).join('')}</ol>

    <h3>Added by this exhibition</h3>
    <p class="cited-lede">Sources consulted to verify dates, statutory text, and quotations, plus one source the essay cites in its text but omits from its Works Cited.</p>
    <ol class="cited-list">${ADDED_SOURCES.map(entry).join('')}</ol>

    <h3>Image sources</h3>
    <ol class="cited-list images">
      ${Object.values(IMAGES)
        .map(
          (im) =>
            `<li><p class="mla">${im.caption.replace(/^“|”$/g, '')} ${im.credit}. ${im.license}. <a href="${im.url}" target="_blank" rel="noopener">Wikimedia Commons ↗</a></p></li>`,
        )
        .join('')}
    </ol>

    <h3>A note on method</h3>
    <ul class="method">
      <li>Every quotation from a Supreme Court opinion was checked word for word against the official <i>United States Reports</i> (Library of Congress scans of volumes 130, 169 and 323; the Supreme Court’s bound volume 585). Pinpoint pages refer to those volumes.</li>
      <li>Stops marked <b>Context — not in the essay</b> add verified background the essay does not discuss directly. Every other stop adapts the essay’s own analysis, cited by its page numbers (“Gozek n”).</li>
      <li>Original government photo captions are quoted as written. Their terms, such as “evacuation,” were the War Relocation Authority’s; this exhibition uses “forced removal” and “incarceration.”</li>
      <li>Vehicles and landscapes are illustrations of historically appropriate transport and places, not depictions of specific events, except where a caption says otherwise.</li>
    </ul>
    <p class="colophon">An interactive exhibition adapted from Berk Gozek, “The Evolution of Exclusion in American Immigration Policy: From Chinese Exclusion to the Trump Administration” (CAS WR 152, 2026).</p>
  </div>`;
}

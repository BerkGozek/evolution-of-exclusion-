/**
 * The arrival: the journey's threads gathered into one view. Three
 * justifications stacked over a single unbroken line of judicial deference,
 * with the two counterpoints (1898, 1965) set between them.
 */
import { byId } from '../journey/track';

const idx = (id: string) => byId(id).index;

export function renderFinale(): string {
  const col = (
    year: string,
    title: string,
    who: string,
    power: string,
    claim: string,
    posture: string,
    quote: string,
    cite: string,
    goto: number,
  ) => `
    <div class="f-col">
      <p class="f-year">${year}</p>
      <h3><button class="f-link" data-goto="${goto}">${title}</button></h3>
      <dl>
        <dt>Excluded</dt><dd>${who}</dd>
        <dt>Power invoked</dt><dd class="f-power">${power}</dd>
        <dt>Stated justification</dt><dd>${claim}</dd>
        <dt>The Court’s posture</dt><dd>${posture}</dd>
      </dl>
      <blockquote><p>${quote}</p><cite>${cite}</cite></blockquote>
    </div>`;

  return `
  <div class="finale-inner">
    <header class="f-head">
      <p class="f-kicker">Arrival · 1882 – 2018</p>
      <h2 id="finale-title" tabindex="-1">The language changed.<br/>The deference did not.</h2>
      <p class="f-lede">From explicit racial distinction, to military necessity, to statutory national security: the legal vocabulary of exclusion evolved. Beneath it, the Supreme Court’s willingness to defer to the political branches when exclusion was presented as protecting the nation remained largely consistent.</p>
    </header>

    <div class="f-grid" role="group" aria-label="Three justifications for exclusion compared">
      <p class="f-arrow" aria-hidden="true"><span>Explicit race</span><span>Military necessity</span><span>Statutory security</span></p>
      ${col('1889', 'Chae Chan Ping', 'Chinese laborers, by race and nationality', 'National sovereignty — Congress', 'Protection against “foreign aggression and encroachment”', 'The political branches’ determination is “conclusive upon the judiciary”', 'In both cases its determination is conclusive upon the judiciary.', '130 U.S. at 606', idx('chae-chan-ping'))}
      <div class="f-counter f-c1">
        <p class="f-year">1898</p>
        <p><button class="f-link" data-goto="${idx('wong-kim-ark')}">Wong Kim Ark</button> — a constitutional limit: exclusion could not erase citizenship by birth.</p>
      </div>
      ${col('1944', 'Korematsu', 'Japanese Americans, by ancestry — most of them citizens', 'Military necessity — wartime executive and military', 'The “military urgency of the situation”', 'Deference to military judgment; no individualized evidence required', 'We cannot—by availing ourselves of the calm perspective of hindsight—now say that at that time these actions were unjustified.', '323 U.S. at 224', idx('korematsu'))}
      <div class="f-counter f-c2">
        <p class="f-year">1965</p>
        <p><button class="f-link" data-goto="${idx('ina-1965')}">The Immigration and Nationality Act</button> — geopolitics removes the quotas, yet leaves broad discretion over entry in place.</p>
      </div>
      ${col('2018', 'Trump v. Hawaii', 'Nationals of designated countries, by a formally neutral nationality line', 'Statutory authority delegated to the President', 'Vetting and national security', 'Rational-basis review; the security rationale accepted', '… we must accept that independent justification.', '585 U.S. at 706', idx('trump-v-hawaii'))}
      <div class="f-deference" aria-label="Judicial deference persists across all three decisions">
        <span>Judicial deference to federal judgments of national interest — 1889 · 1944 · 2018</span>
      </div>
    </div>

    <div class="f-lenses">
      <div><h4>Ngai explains <em>who</em></h4><p>Immigration law creates the racial and national categories that decide belonging — and so decides which populations become vulnerable to exclusion.</p></div>
      <div><h4>Agamben explains <em>how</em></h4><p>Exceptional powers, justified by emergency or threat, wear down individual protections and settle into ordinary legal institutions.</p></div>
      <div><h4>Jackson warned <em>why it lasts</em></h4><p>“The principle then lies about like a loaded weapon ready for the hand of any authority that can bring forward a plausible claim of an urgent need.” <cite>323 U.S. at 246</cite></p></div>
    </div>

    <blockquote class="f-close">
      <p>The important question is therefore not simply whether the government possesses the authority to regulate immigration, but how courts should evaluate the exercise of that authority when national security claims intersect with concerns about discrimination and constitutional protections.</p>
      <cite>Gozek, “The Evolution of Exclusion,” 20</cite>
    </blockquote>

    <nav class="f-actions" aria-label="After the journey">
      <button class="btn" data-goto="0">Travel again from 1882</button>
      <button class="btn ghost" data-action="threads">Show every thread</button>
      <button class="btn ghost" data-action="cited">Works Cited</button>
      <button class="btn ghost" data-action="close-finale">Return to the timeline</button>
    </nav>
  </div>`;
}

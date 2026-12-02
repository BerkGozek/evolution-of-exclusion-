import type { Stop } from './types';

/**
 * The journey's destinations, in chronological order.
 *
 * Interpretive text adapts the essay (cited as `essay` with its page numbers,
 * "Gozek n"). Facts and quotations are drawn from the primary sources listed
 * in sources.ts; every quotation has been checked verbatim against the
 * official U.S. Reports (Library of Congress scans; 585 U.S. bound volume).
 * Stops flagged `context: true` are factual background the essay does not
 * discuss directly.
 */
export const STOPS: Stop[] = [
  // ───────────────────────────── 1882
  {
    id: 'exclusion-act',
    category: 'restriction',
    era: 'gilded',
    year: 1882,
    month: 5,
    dateLabel: '6 May 1882',
    short: 'Exclusion Act',
    kicker: 'Federal law · Immigration restriction',
    title: 'The Chinese Exclusion Act',
    lede: 'Congress suspends the immigration of Chinese laborers — one of the earliest federally enforced exclusions in American history.',
    sections: {
      context:
        'By the late nineteenth century, economic competition, racial prejudice, and anxieties about national identity had turned hostility toward Chinese immigrants into national policy.',
      happened: [
        'The Act suspended the coming of Chinese laborers to the United States for ten years.',
        'Chinese laborers already living in the country who wished to travel abroad and return had to carry a government-issued certificate.',
        'Exclusion was extended in 1892 and not repealed until 1943.',
      ],
      affected:
        'Chinese laborers — both those hoping to immigrate and those already settled in the United States whose ability to leave and return now depended on federal paperwork.',
      justification: {
        basis: 'Congressional power over admission',
        text: 'The statute’s preamble rested on a claim about public order rather than any individual’s conduct.',
      },
      significance:
        'Unlike laws that set general requirements for entry, the Act targeted a population defined by nationality. It marked the federal government’s growing power to decide which groups could enter the United States.',
    },
    quotes: [
      {
        text: 'Whereas in the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof …',
        speaker: 'Preamble, Chinese Exclusion Act (1882)',
        source: { id: 'naraExclusionAct' },
      },
    ],
    images: [{ id: 'exclusionAct' }],
    lenses: {
      ngai: 'Ngai shows that immigration laws do more than regulate entry: they create legal categories that separate those eligible for membership from those who are not, shaping how race and belonging are understood.',
    },
    themes: ['racial', 'sovereignty'],
    sources: [
      { id: 'essay', pin: 'Gozek 4' },
      { id: 'naraExclusionAct' },
      { id: 'ngai' },
    ],
  },

  // ───────────────────────────── 1888 (context)
  {
    id: 'scott-act',
    context: true,
    category: 'restriction',
    era: 'gilded',
    year: 1888,
    month: 10,
    dateLabel: '1 October 1888',
    short: 'Scott Act',
    kicker: 'Context · Federal law · Immigration restriction',
    title: 'The Scott Act voids return certificates',
    lede: 'The essay describes this law without naming it: Congress cancels the certificates that had promised Chinese laborers the right to return.',
    sections: {
      happened: [
        'The Act of October 1, 1888 — known as the Scott Act — barred Chinese laborers who had left the United States from returning.',
        'It declared every return certificate previously issued “void and of no effect.”',
        'Long-term residents who were abroad when it passed were shut out, whatever papers they carried.',
      ],
      affected:
        'Chinese laborers temporarily outside the country — including Chae Chan Ping, whose ship was already crossing the Pacific.',
      justification: {
        basis: 'Congressional power over admission',
        text: 'The Supreme Court later recounted that the Act was passed to prevent the policy of excluding Chinese laborers from being evaded.',
      },
    },
    quotes: [
      {
        text: '… every certificate heretofore issued in pursuance thereof is hereby declared void and of no effect, and the Chinese laborer claiming admission by virtue thereof shall not be permitted to enter the United States.',
        speaker: 'Act of October 1, 1888, § 2, as quoted by the Supreme Court',
        source: { id: 'chaeChanPing', pin: 'at 599' },
      },
    ],
    themes: ['racial', 'sovereignty'],
    sources: [{ id: 'stateChinese' }, { id: 'chaeChanPing', pin: 'at 599' }],
  },

  // ───────────────────────────── 1889
  {
    id: 'chae-chan-ping',
    category: 'court',
    era: 'gilded',
    year: 1889,
    month: 5,
    dateLabel: '13 May 1889',
    short: 'Chae Chan Ping',
    kicker: 'Supreme Court · Unanimous',
    title: 'Chae Chan Ping v. United States',
    lede: 'The “Chinese Exclusion Case” grounds the power to exclude in national sovereignty — and declares the government’s judgment conclusive upon the courts.',
    sections: {
      context:
        'Chae Chan Ping, a Chinese laborer, had lived in San Francisco from 1875 until June 1887, when he left for China carrying a certificate entitling him to return. He sailed home from Hong Kong on the steamship Belgic on 7 September 1888. While he was at sea, Congress passed the Scott Act. When the Belgic reached San Francisco on 8 October, he was refused permission to land and held aboard the ship.',
      happened: [
        'The case asked whether Congress could revoke an individual’s previously recognized permission to return.',
        'The Court upheld the exclusion. The power to exclude foreigners, it held, is an incident of sovereignty that belongs to every independent nation.',
        'Any license Chinese laborers held to return was “held at the will of the government, revocable at any time.”',
      ],
      affected:
        'Chinese laborers who had built lives in the United States — and, through the precedent, every non-citizen seeking entry thereafter.',
      justification: {
        basis: 'Sovereignty · Congressional authority',
        text: 'The Court treated immigration control as essential to national independence and protection from perceived foreign threats, rather than as a question of individual rights.',
      },
      significance:
        'Although the policy explicitly targeted Chinese immigrants, the reasoning used to defend it emphasized broad principles of federal authority. That framework — sovereignty plus judicial deference — would outlast its original target and reappear in later cases.',
    },
    quotes: [
      {
        text: 'Jurisdiction over its own territory to that extent is an incident of every independent nation. It is a part of its independence. If it could not exclude aliens it would be to that extent subject to the control of another power.',
        speaker: 'Justice Stephen J. Field, for the Court',
        source: { id: 'chaeChanPing', pin: 'at 603–04' },
      },
      {
        text: 'It matters not in what form such aggression and encroachment come, whether from the foreign nation acting in its national character, or from vast hordes of its people crowding in upon us.',
        speaker: 'Justice Field, for the Court',
        source: { id: 'chaeChanPing', pin: 'at 606' },
      },
      {
        text: 'If, therefore, the government of the United States, through its legislative department, considers the presence of foreigners of a different race in this country, who will not assimilate with us, to be dangerous to its peace and security, their exclusion is not to be stayed because at the time there are no actual hostilities with the nation of which the foreigners are subjects.',
        speaker: 'Justice Field, for the Court',
        source: { id: 'chaeChanPing', pin: 'at 606' },
        note: 'The opinion itself joins racial language to the vocabulary of security and war.',
      },
    ],
    images: [{ id: 'belgic' }],
    lenses: {
      ngai: 'Read through Ngai, the decision shows how federal immigration authority could reinforce racial boundaries while presenting them as legitimate exercises of sovereign power.',
    },
    themes: ['sovereignty', 'deference', 'racial', 'security'],
    echoes: [
      {
        to: 'trump-v-hawaii',
        theme: 'deference',
        note: 'Both decisions defer to the political branches’ judgment over who may enter.',
      },
      {
        to: 'korematsu',
        theme: 'security',
        note: 'Field’s reasoning already links a racial group to “peace and security” and to war.',
      },
    ],
    sources: [
      { id: 'chaeChanPing', pin: 'at 582, 599, 603–09' },
      { id: 'essay', pin: 'Gozek 4–5' },
      { id: 'ngai' },
    ],
  },

  // ───────────────────────────── 1898
  {
    id: 'wong-kim-ark',
    category: 'limit',
    era: 'gilded',
    year: 1898,
    month: 3,
    dateLabel: '28 March 1898',
    short: 'Wong Kim Ark',
    kicker: 'Supreme Court · 6–2 · Constitutional limit',
    title: 'United States v. Wong Kim Ark',
    lede: 'Amid exclusion, the Court holds that the Fourteenth Amendment makes a child born on American soil to Chinese parents a citizen.',
    sections: {
      context:
        'Wong Kim Ark was born in San Francisco in 1873 to Chinese parents who were domiciled there. Returning from a temporary visit to China aboard the steamship Coptic in August 1895, he was refused permission to land on the ground that he was not a citizen.',
      happened: [
        'Writing for a 6–2 majority, Justice Horace Gray held that Wong Kim Ark became a citizen at birth under the first clause of the Fourteenth Amendment.',
        'Chief Justice Fuller and Justice Harlan dissented; Justice McKenna took no part.',
      ],
      affected:
        'Children born in the United States to Chinese parents — and, by extension, all persons born on American soil.',
      justification: {
        basis: 'The Fourteenth Amendment',
        text: '“All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States.”',
      },
      significance:
        'The decision drew a line: the government’s broad authority to exclude foreign nationals did not extend to denying the constitutional citizenship of those born in the country. Exclusion and constitutional protection could coexist — without resolving the conflict between them.',
    },
    quotes: [
      {
        text: '… becomes at the time of his birth a citizen of the United States, by virtue of the first clause of the Fourteenth Amendment of the Constitution …',
        speaker: 'Justice Horace Gray, for the Court',
        source: { id: 'wongKimArk', pin: 'at 705' },
      },
    ],
    images: [{ id: 'wongKimArk' }],
    themes: ['constitutional'],
    echoes: [
      {
        to: 'korematsu',
        theme: 'constitutional',
        note: 'Citizenship protected Wong Kim Ark’s right to return; in 1944 it did not protect Fred Korematsu from removal.',
      },
    ],
    sources: [
      { id: 'wongKimArk', pin: 'at 649–50, 693–94, 705' },
      { id: 'essay', pin: 'Gozek 5–6' },
    ],
  },

  // ───────────────────────────── 1924 (context)
  {
    id: 'quotas-1924',
    context: true,
    category: 'restriction',
    era: 'quota',
    year: 1924,
    month: 5,
    dateLabel: '1924',
    short: 'Quota Act',
    kicker: 'Context · Federal law · Immigration restriction',
    title: 'The national-origins quota system',
    lede: 'The essay refers to the quota system that 1965 would dismantle; the Immigration Act of 1924 is its best-known expression.',
    sections: {
      happened: [
        'The Act gave each nationality immigration visas equal to two percent of that nationality’s population in the United States as of the 1890 census.',
        'It completely excluded immigrants from Asia, barring any alien who, by race or nationality, was ineligible for citizenship.',
      ],
      affected:
        'Asian immigrants, excluded outright, and Southern and Eastern Europeans, whose quotas were small — while Northern and Western Europeans were favored.',
      justification: {
        basis: 'Congressional power over admission',
        text: 'Quotas tied admission directly to national origin, encoding racial and national hierarchies in federal law.',
      },
      significance:
        'In the essay, this system is the backdrop for 1965: the explicitly discriminatory structure that geopolitical pressure would later help remove.',
    },
    themes: ['racial', 'sovereignty'],
    echoes: [
      {
        to: 'ina-1965',
        theme: 'racial',
        note: 'The quotas abolished in 1965.',
      },
    ],
    sources: [{ id: 'state1924' }, { id: 'essay', pin: 'Gozek 12' }],
  },

  // ───────────────────────────── 1941
  {
    id: 'pearl-harbor',
    category: 'event',
    era: 'wartime',
    year: 1941,
    month: 12,
    dateLabel: '7 December 1941',
    short: 'Pearl Harbor',
    kicker: 'Event · War',
    title: 'Pearl Harbor and the turn to suspicion',
    lede: 'After Japan’s attack, the government increasingly portrays people of Japanese ancestry — citizens and non-citizens alike — as potential security threats.',
    sections: {
      context:
        'The United States entered the Second World War. National security now became the language through which policy toward a whole population would be justified.',
      significance:
        'From this point the journey changes character. What follows is not immigration policy at the border but the forced removal and incarceration of people already living in the United States — most of them American citizens.',
    },
    themes: ['security'],
    sources: [{ id: 'essay', pin: 'Gozek 6' }],
  },

  // ───────────────────────────── 1942 Feb
  {
    id: 'eo-9066',
    category: 'removal',
    era: 'wartime',
    year: 1942,
    month: 2,
    dateLabel: '19 February 1942',
    short: 'EO 9066',
    kicker: 'Executive order · Forced internal removal — not immigration',
    title: 'Executive Order 9066',
    lede: 'President Franklin D. Roosevelt authorizes military commanders to designate areas from which “any or all persons may be excluded.”',
    sections: {
      context:
        'Unlike Chinese exclusion, which governed the admission of foreign nationals, this order restricted people already inside the country. The government was no longer exercising only its authority over borders, but wartime powers over the movement and liberty of people who ordinarily held constitutional protections.',
      happened: [
        'The order did not name Japanese Americans.',
        'Its implementation resulted in the forced removal and incarceration of roughly 120,000 people of Japanese ancestry, most of them American citizens. The National Archives counts about 122,000 people forcibly moved, nearly 70,000 of them citizens.',
        'People were taken by bus and train to temporary “assembly centers,” then to incarceration camps in the interior.',
      ],
      affected:
        'Japanese Americans and Japanese immigrants on the West Coast — families, farmers, workers, and children — removed on the basis of ancestry.',
      justification: {
        basis: 'Military necessity · Executive war power',
        text: 'The government argued, as it had in the era of Chinese exclusion, that national security required extraordinary federal authority.',
      },
      significance:
        'Here the logic of exclusion turns inward. The essay distinguishes this sharply from immigration restriction: the targets were residents and citizens, and the power invoked was military.',
    },
    quotes: [
      {
        text: '… to prescribe military areas in such places and of such extent as he or the appropriate Military Commander may determine, from which any or all persons may be excluded …',
        speaker: 'Executive Order 9066',
        source: { id: 'naraEO9066' },
      },
    ],
    images: [{ id: 'centervilleBus' }, { id: 'woodlandTrain' }],
    themes: ['security', 'executive', 'racial'],
    echoes: [
      {
        to: 'trump-v-hawaii',
        theme: 'executive',
        note: 'Executive action justified by security; the 2018 majority insisted the two were not comparable.',
      },
    ],
    sources: [{ id: 'essay', pin: 'Gozek 6–7' }, { id: 'naraEO9066' }],
  },

  // ───────────────────────────── 1942 Apr
  {
    id: 'exclusion-order',
    category: 'source',
    era: 'wartime',
    year: 1942,
    month: 4,
    dateLabel: '11 April 1942',
    short: 'Exclusion Order',
    kicker: 'Primary source · The essay’s Fig. 1',
    title: 'A Civilian Exclusion Order, posted',
    lede: 'Dorothea Lange photographs the notices ordering removal of “all persons of Japanese ancestry” from a district of San Francisco.',
    sections: {
      context:
        'Lange, working for the government’s War Relocation Authority, photographed the posted orders at First and Front Streets. The notice, dated April 1, 1942, set a deadline of noon on April 7 for “all Japanese persons, both alien and non-alien” to leave the designated area.',
      happened: [
        'The notice did not evaluate anyone by personal conduct or individual risk.',
        'Exclusion was imposed on a population defined by ancestry — “non-alien” standing in for American citizens.',
        'Its formal language and public display presented an extraordinary restriction as routine administrative procedure.',
      ],
      significance:
        'The photograph turns an abstract legal principle into a wall notice on a city street. Through Agamben’s lens, it records the moment emergency authority becomes ordinary governmental practice.',
    },
    images: [{ id: 'langeOrder' }],
    lenses: {
      agamben:
        'For Agamben, powers first justified as temporary emergency measures can become accepted practices of governance. The posted order shows the state of exception wearing the clothes of ordinary administration.',
    },
    themes: ['security', 'racial', 'executive'],
    sources: [{ id: 'lange' }, { id: 'essay', pin: 'Gozek 9–10' }, { id: 'agamben', pin: '2–3' }],
  },

  // ───────────────────────────── 1943 (context)
  {
    id: 'repeal-1943',
    context: true,
    category: 'reform',
    era: 'wartime',
    year: 1943,
    month: 12,
    dateLabel: '1943',
    short: 'Repeal',
    kicker: 'Context · Federal law · Removal of a restriction',
    title: 'Meanwhile: Chinese exclusion is repealed',
    lede: 'Sixty-one years after 1882, Congress repeals the Chinese exclusion acts — while Japanese Americans remain incarcerated.',
    sections: {
      happened: [
        'Congress repealed the exclusion laws in 1943, during the war, with China an American ally.',
      ],
      significance:
        'Not discussed in the essay, but it anticipates the essay’s argument about 1965: the same wartime and geopolitical pressures could tighten restrictions on one group while loosening them on another.',
    },
    themes: ['racial'],
    echoes: [
      { to: 'exclusion-act', theme: 'racial', note: 'The 1882 Act, repealed.' },
    ],
    sources: [{ id: 'naraExclusionAct' }],
  },

  // ───────────────────────────── 1944
  {
    id: 'korematsu',
    category: 'court',
    era: 'wartime',
    year: 1944,
    month: 12,
    dateLabel: '18 December 1944',
    short: 'Korematsu',
    kicker: 'Supreme Court · 6–3',
    title: 'Korematsu v. United States',
    lede: 'The Court calls racial restrictions “immediately suspect” — then upholds the exclusion of Japanese Americans on grounds of military necessity.',
    sections: {
      context:
        'Fred Korematsu, an American citizen of Japanese ancestry living in San Leandro, California, was convicted of remaining in a designated military area in violation of Civilian Exclusion Order No. 34. He argued that the order violated his constitutional rights.',
      happened: [
        'The central question: could the government restrict citizens on the basis of ancestry when the restriction was presented as necessary for national defense?',
        'The majority, by Justice Hugo Black, acknowledged that such restrictions were constitutionally suspect, yet upheld the conviction.',
        'It required no individualized evidence that Korematsu posed any threat, deferring to military judgment about wartime risk.',
        'Justices Roberts, Murphy, and Jackson dissented.',
      ],
      affected:
        'Fred Korematsu — and, through the ruling, every person of Japanese ancestry removed from the West Coast.',
      justification: {
        basis: 'Military necessity · Wartime deference',
        text: 'The Court accepted the government’s claim that the military urgency of the situation justified excluding a group defined by ancestry.',
      },
      significance:
        'Korematsu shows how judicial deference to national-security claims can weaken protections against discrimination. Justice Jackson warned that the reasoning would outlive the emergency — a warning the journey will return to in 2018.',
    },
    quotes: [
      {
        text: 'It should be noted, to begin with, that all legal restrictions which curtail the civil rights of a single racial group are immediately suspect. That is not to say that all such restrictions are unconstitutional. It is to say that courts must subject them to the most rigid scrutiny. Pressing public necessity may sometimes justify the existence of such restrictions; racial antagonism never can.',
        speaker: 'Justice Hugo Black, for the Court',
        source: { id: 'korematsu', pin: 'at 216' },
      },
      {
        text: 'Korematsu was not excluded from the Military Area because of hostility to him or his race. He was excluded because we are at war with the Japanese Empire …',
        speaker: 'Justice Black, for the Court',
        source: { id: 'korematsu', pin: 'at 223' },
      },
      {
        text: 'Such exclusion goes over ‘the very brink of constitutional power’ and falls into the ugly abyss of racism.',
        speaker: 'Justice Frank Murphy, dissenting',
        source: { id: 'korematsu', pin: 'at 233' },
      },
      {
        text: 'The principle then lies about like a loaded weapon ready for the hand of any authority that can bring forward a plausible claim of an urgent need. Every repetition imbeds that principle more deeply in our law and thinking and expands it to new purposes.',
        speaker: 'Justice Robert H. Jackson, dissenting',
        source: { id: 'korematsu', pin: 'at 246' },
      },
    ],
    images: [{ id: 'lonePine' }],
    lenses: {
      agamben:
        'Agamben’s state of exception explains the shape of the ruling: an emergency is used to restrict rights while preserving the appearance of constitutional legitimacy. Jackson’s dissent anticipates Agamben’s fear that exceptional powers become normalized through legal institutions.',
      ngai: 'Agamben cannot explain why this population was chosen. Ngai’s history of racial classification in immigration law shows why Japanese Americans were vulnerable to emergency power in the first place.',
    },
    themes: ['security', 'deference', 'racial', 'constitutional', 'executive'],
    echoes: [
      {
        to: 'trump-v-hawaii',
        theme: 'constitutional',
        note: 'Formally repudiated in 2018 — and invoked again in dissent.',
      },
      {
        to: 'chae-chan-ping',
        theme: 'deference',
        note: 'Sovereignty in 1889, military necessity in 1944: different powers, similar deference.',
      },
    ],
    sources: [
      { id: 'korematsu', pin: 'at 215–16, 223, 233, 246' },
      { id: 'essay', pin: 'Gozek 7–11' },
      { id: 'agamben', pin: '2–3' },
      { id: 'ngai' },
    ],
  },

  // ───────────────────────────── 1965
  {
    id: 'ina-1965',
    category: 'reform',
    era: 'coldwar',
    year: 1965,
    month: 10,
    dateLabel: '3 October 1965',
    short: 'INA 1965',
    kicker: 'Federal law · Removal of a restriction',
    title: 'The Immigration and Nationality Act of 1965',
    lede: 'Signed at the foot of the Statue of Liberty, the Act abolishes the national-origins quotas — complicating any simple story of steady exclusion.',
    sections: {
      context:
        'Since the 1920s, quotas had favored immigrants from Northern and Western Europe while severely restricting others. As newly independent nations emerged in Asia, Africa, and the Caribbean, and as the United States competed with the Soviet Union for influence, an openly Eurocentric system became a liability for American foreign policy.',
      happened: [
        'The Act replaced national-origins quotas with a preference system emphasizing family relationships and employment-related qualifications.',
        'It formally rejected nationality-based discrimination in the issuance of immigrant visas.',
        'President Lyndon B. Johnson signed it on Liberty Island on 3 October 1965.',
      ],
      affected:
        'Prospective immigrants from Asia, Africa, Southern and Eastern Europe, and elsewhere, for whom the quotas had closed or narrowed the door.',
      justification: {
        basis: 'Geopolitics · Cold War competition',
        text: 'FitzGerald and Cook-Martín argue that Cold War competition, decolonization, and international criticism played important roles in ending the quotas.',
      },
      significance:
        'Here geopolitical concern removed discrimination rather than imposing it. Yet the reform did not end broad federal discretion over immigration; it changed the categories through which that discretion operated. The statutory power to suspend entry, enacted in 1952, remained in place.',
    },
    quotes: [
      {
        text: 'This bill that we will sign today is not a revolutionary bill. It does not affect the lives of millions.',
        speaker: 'President Lyndon B. Johnson, Liberty Island',
        source: { id: 'lbj1965' },
      },
      {
        text: '… for over four decades the immigration policy of the United States has been twisted and has been distorted by the harsh injustice of the national origins quota system.',
        speaker: 'President Lyndon B. Johnson, Liberty Island',
        source: { id: 'lbj1965' },
      },
    ],
    images: [{ id: 'lbj1965' }],
    lenses: {
      agamben:
        'The 1965 Act complicates Agamben: there was no state of exception here, and national-security interests helped dismantle discriminatory restrictions. Their effect depends on the political circumstances of the moment.',
    },
    themes: ['racial', 'sovereignty', 'executive'],
    echoes: [
      {
        to: 'trump-v-hawaii',
        theme: 'executive',
        note: 'The framework that ended the quotas also preserved the President’s power to suspend entry.',
      },
    ],
    sources: [
      { id: 'essay', pin: 'Gozek 12–14, 18' },
      { id: 'fitzgerald' },
      { id: 'lbj1965' },
      { id: 'trumpHawaii', pin: 'at 692' },
    ],
  },

  // ───────────────────────────── 2017 Jan
  {
    id: 'eo-13769',
    category: 'restriction',
    era: 'contemporary',
    year: 2017,
    month: 1,
    dateLabel: '27 January 2017',
    short: 'EO 13769',
    kicker: 'Executive order · Entry restriction',
    title: 'Executive Order 13769',
    lede: 'Days into his presidency, Donald Trump suspends entry from seven predominantly Muslim countries.',
    sections: {
      context:
        'The order, “Protecting the Nation From Foreign Terrorist Entry Into the United States,” directed a review of the information foreign governments provided about their nationals.',
      happened: [
        'Pending that review, it suspended for 90 days the entry of foreign nationals from Iran, Iraq, Libya, Somalia, Sudan, Syria, and Yemen.',
        'A federal court in Washington State blocked the restrictions, and the Ninth Circuit declined to reinstate them.',
        'The President revoked the order and replaced it in March 2017 with Executive Order 13780, which in turn was challenged in court.',
      ],
      affected:
        'Nationals of the seven listed countries seeking to enter the United States.',
      justification: {
        basis: 'National security · Screening',
        text: 'The administration defended the order as necessary to protect national security and improve the screening of foreign nationals. Critics argued it targeted Muslims and reflected discriminatory political rhetoric.',
      },
    },
    themes: ['security', 'executive', 'racial'],
    sources: [{ id: 'essay', pin: 'Gozek 14' }, { id: 'trumpHawaii', pin: 'at 676–77' }],
  },

  // ───────────────────────────── 2017 Sep
  {
    id: 'proclamation-9645',
    category: 'restriction',
    era: 'contemporary',
    year: 2017,
    month: 9,
    dateLabel: '24 September 2017',
    short: 'Proc. 9645',
    kicker: 'Presidential proclamation · Entry restriction',
    title: 'Presidential Proclamation 9645',
    lede: 'After a worldwide review, a revised policy restricts entry for nationals of eight countries whose information-sharing the government judged inadequate.',
    sections: {
      happened: [
        'The Proclamation placed entry restrictions on nationals of eight countries following a review of their information-sharing practices and security procedures.',
        'By the time the Supreme Court ruled, seven countries remained covered, five of them Muslim-majority.',
      ],
      justification: {
        basis: 'Statutory authority · National security',
        text: 'The government presented the policy as the product of a national-security assessment, grounded in the President’s statutory power to suspend the entry of “any class of aliens.”',
      },
      significance:
        'Formally neutral and security-based in its framing, the policy still drew lines by nationality — raising the question of whether entry could be restricted by nationality when the surrounding political record suggested religious discrimination.',
    },
    themes: ['security', 'executive', 'racial'],
    sources: [
      { id: 'essay', pin: 'Gozek 14–15' },
      { id: 'trumpHawaii', pin: 'at 667, 677, 706' },
    ],
  },

  // ───────────────────────────── 2018
  {
    id: 'trump-v-hawaii',
    category: 'court',
    era: 'contemporary',
    year: 2018,
    month: 6,
    dateLabel: '26 June 2018',
    short: 'Trump v. Hawaii',
    kicker: 'Supreme Court · 5–4',
    title: 'Trump v. Hawaii',
    lede: 'The Court upholds the Proclamation under deferential review — and, in the same opinion, declares Korematsu “gravely wrong the day it was decided.”',
    sections: {
      context:
        'Challengers argued the policy exceeded the President’s authority and violated the Establishment Clause, pointing to the President’s statements about Muslims. The government relied on the President’s statutory power under the Immigration and Nationality Act and on national-security concerns.',
      happened: [
        'Chief Justice John Roberts wrote for a 5–4 majority (with Justices Kennedy, Thomas, Alito, and Gorsuch).',
        'The Court held the Proclamation fell within the President’s statutory powers under 8 U.S.C. § 1182(f).',
        'Applying rational-basis review, it accepted the government’s national-security justification.',
        'Answering the dissent, the majority rejected any comparison to Korematsu — and explicitly repudiated that decision.',
        'Justice Breyer (with Justice Kagan) and Justice Sotomayor (with Justice Ginsburg) dissented.',
      ],
      affected:
        'Nationals of the covered countries seeking entry. The challengers were the State of Hawaii, three U.S. citizens or lawful permanent residents with relatives affected by the suspension, and the Muslim Association of Hawaii.',
      justification: {
        basis: 'Statutory executive authority · National security',
        text: 'Where Chae Chan Ping rested on sovereignty, this decision rested on powers Congress had delegated to the President.',
      },
      significance:
        'Like Chae Chan Ping, the decision shows considerable deference to governmental judgments about who may enter. Like Korematsu — Justice Sotomayor argued — it accepted a security rationale without sufficiently examining evidence of discrimination. Korematsu was condemned, but the problem of deference remained.',
    },
    quotes: [
      {
        text: 'By its terms, § 1182(f) exudes deference to the President in every clause.',
        speaker: 'Chief Justice John Roberts, for the Court',
        source: { id: 'trumpHawaii', pin: 'at 684' },
      },
      {
        text: 'The forcible relocation of U. S. citizens to concentration camps, solely and explicitly on the basis of race, is objectively unlawful and outside the scope of Presidential authority. But it is wholly inapt to liken that morally repugnant order to a facially neutral policy denying certain foreign nationals the privilege of admission.',
        speaker: 'Chief Justice Roberts, for the Court',
        source: { id: 'trumpHawaii', pin: 'at 710' },
      },
      {
        text: 'Korematsu was gravely wrong the day it was decided, has been overruled in the court of history, and—to be clear—“has no place in law under the Constitution.”',
        speaker: 'Chief Justice Roberts, for the Court',
        source: { id: 'trumpHawaii', pin: 'at 710' },
        note: 'The inner quotation is from Justice Jackson’s Korematsu dissent, 323 U.S. at 248.',
      },
      {
        text: 'By blindly accepting the Government’s misguided invitation to sanction a discriminatory policy motivated by animosity toward a disfavored group, all in the name of a superficial claim of national security, the Court redeploys the same dangerous logic underlying Korematsu and merely replaces one “gravely wrong” decision with another.',
        speaker: 'Justice Sonia Sotomayor, dissenting',
        source: { id: 'trumpHawaii', pin: 'at 754' },
      },
    ],
    lenses: {
      agamben:
        'No wartime emergency was declared, yet the security rationale still drew deference. Agamben suggests exceptional power need not suspend ordinary law; it can be absorbed into existing legal institutions when justified as a response to threat.',
    },
    themes: ['deference', 'executive', 'security', 'sovereignty', 'constitutional', 'racial'],
    echoes: [
      {
        to: 'chae-chan-ping',
        theme: 'sovereignty',
        note: 'Authority over entry, 129 years apart: sovereignty then, delegated statute now.',
      },
      {
        to: 'korematsu',
        theme: 'security',
        note: 'Repudiated by the majority; its logic, the dissent warned, redeployed.',
      },
    ],
    sources: [
      { id: 'trumpHawaii', pin: 'at 680–81, 684, 692, 706, 710, 754' },
      { id: 'essay', pin: 'Gozek 15–18' },
      { id: 'agamben', pin: '2–3' },
    ],
  },

  // ───────────────────────────── Conclusion
  {
    id: 'conclusion',
    category: 'synthesis',
    era: 'contemporary',
    year: 2018,
    month: 12,
    dateLabel: '1882 – 2018',
    short: 'Arrival',
    kicker: 'Conclusion',
    title: 'The language changed. The deference did not.',
    lede: 'Across 136 years, the justification for exclusion moved from race, to military necessity, to statutory security — while the courts’ deference to federal judgment held steady.',
    sections: {},
    themes: ['sovereignty', 'security', 'executive', 'racial', 'constitutional', 'deference'],
    sources: [{ id: 'essay', pin: 'Gozek 18–20' }],
  },
];

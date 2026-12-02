import type { ArchiveImage, Source } from './types';

/**
 * Works Cited. Entries with `inEssay: true` reproduce the essay's own list
 * (order and wording preserved). Others were consulted by the exhibition to
 * verify facts and quotations, and are labelled as additions.
 */
export const SOURCES: Record<string, Source> = {
  agamben: {
    id: 'agamben',
    mla: 'Agamben, Giorgio. <i>State of Exception</i>. Translated by Kevin Attell, University of Chicago Press, 2005.',
    inEssay: true,
  },
  chaeChanPing: {
    id: 'chaeChanPing',
    mla: '<i>Chae Chan Ping v. United States</i>. 130 U.S. 581. Supreme Court of the United States. 1889.',
    url: 'https://www.loc.gov/item/usrep130581/',
    inEssay: true,
  },
  lange: {
    id: 'lange',
    mla: 'Lange, Dorothea. <i>Posted Exclusion Orders</i>. 11 Apr. 1942. National Archives and Records Administration, Densho Digital Repository, https://ddr.densho.org/ddr-densho-151-76/.',
    url: 'https://ddr.densho.org/ddr-densho-151-76/',
    inEssay: true,
  },
  ngai: {
    id: 'ngai',
    mla: 'Ngai, Mae M. <i>Impossible Subjects: Illegal Aliens and the Making of Modern America</i>. Princeton University Press, 2004.',
    inEssay: true,
  },
  korematsu: {
    id: 'korematsu',
    mla: '<i>Korematsu v. United States</i>. 323 U.S. 214. Supreme Court of the United States. 1944.',
    url: 'https://www.loc.gov/item/usrep323214/',
    inEssay: true,
  },
  trumpHawaii: {
    id: 'trumpHawaii',
    mla: '<i>Trump v. Hawaii</i>. 585 U.S. 667. Supreme Court of the United States. 2018.',
    url: 'https://www.supremecourt.gov/opinions/boundvolumes/585bv.pdf',
    inEssay: true,
  },
  wongKimArk: {
    id: 'wongKimArk',
    mla: '<i>United States v. Wong Kim Ark</i>. 169 U.S. 649. Supreme Court of the United States. 1898.',
    url: 'https://www.loc.gov/item/usrep169649/',
    inEssay: true,
  },
  fitzgerald: {
    id: 'fitzgerald',
    mla: 'FitzGerald, David Scott, and David Cook-Martín. <i>Culling the Lines: The Democratic Origins of Racism in the Immigration Policy of the Americas</i>. Harvard University Press, 2014.',
    inEssay: false,
    addedNote:
      'Cited in the essay’s text (Gozek 12–13) but missing from its Works Cited; added here.',
  },
  essay: {
    id: 'essay',
    mla: 'Gozek, Berk. “The Evolution of Exclusion in American Immigration Policy: From Chinese Exclusion to the Trump Administration.” CAS WR 152, Boston University, 6 Nov. 2026.',
    inEssay: false,
    addedNote: 'The source essay for this exhibition.',
  },
  // ——— Primary & reference sources consulted to verify facts ———
  naraExclusionAct: {
    id: 'naraExclusionAct',
    mla: '“Chinese Exclusion Act (1882).” <i>Milestone Documents</i>, National Archives, www.archives.gov/milestone-documents/chinese-exclusion-act.',
    url: 'https://www.archives.gov/milestone-documents/chinese-exclusion-act',
    inEssay: false,
    addedNote: 'Primary-source transcript; consulted to verify dates and statutory text.',
  },
  naraEO9066: {
    id: 'naraEO9066',
    mla: '“Executive Order 9066: Resulting in Japanese-American Incarceration (1942).” <i>Milestone Documents</i>, National Archives, www.archives.gov/milestone-documents/executive-order-9066.',
    url: 'https://www.archives.gov/milestone-documents/executive-order-9066',
    inEssay: false,
    addedNote: 'Primary-source transcript; consulted to verify the order’s text and figures.',
  },
  stateChinese: {
    id: 'stateChinese',
    mla: '“Chinese Immigration and the Chinese Exclusion Acts.” <i>Milestones in the History of U.S. Foreign Relations</i>, Office of the Historian, U.S. Department of State, history.state.gov/milestones/1866-1898/chinese-immigration.',
    url: 'https://history.state.gov/milestones/1866-1898/chinese-immigration',
    inEssay: false,
    addedNote: 'Consulted for the 1888 Scott Act.',
  },
  state1924: {
    id: 'state1924',
    mla: '“The Immigration Act of 1924 (The Johnson-Reed Act).” <i>Milestones in the History of U.S. Foreign Relations</i>, Office of the Historian, U.S. Department of State, history.state.gov/milestones/1921-1936/immigration-act.',
    url: 'https://history.state.gov/milestones/1921-1936/immigration-act',
    inEssay: false,
    addedNote: 'Consulted for the national-origins quota system.',
  },
  lbj1965: {
    id: 'lbj1965',
    mla: 'Johnson, Lyndon B. “Remarks at the Signing of the Immigration Bill, Liberty Island, New York.” 3 Oct. 1965. <i>The American Presidency Project</i>, edited by Gerhard Peters and John T. Woolley, www.presidency.ucsb.edu.',
    url: 'https://www.presidency.ucsb.edu/documents/remarks-the-signing-the-immigration-bill-liberty-island-new-york',
    inEssay: false,
    addedNote: 'Primary source; consulted for the signing of the 1965 Act.',
  },
};

/** Order of the essay's own Works Cited, preserved. */
export const ESSAY_WORKS_CITED = [
  'agamben',
  'chaeChanPing',
  'lange',
  'ngai',
  'korematsu',
  'trumpHawaii',
  'wongKimArk',
];

export const ADDED_SOURCES = [
  'fitzgerald',
  'naraExclusionAct',
  'stateChinese',
  'state1924',
  'naraEO9066',
  'lbj1965',
];

const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const PD_FED =
  'Public domain — work of the U.S. federal government (17 U.S.C. § 105)';

export const IMAGES: Record<string, ArchiveImage> = {
  exclusionAct: {
    id: 'exclusionAct',
    file: 'archive/chinese-exclusion-act.jpg',
    alt: 'Handwritten first page of the Chinese Exclusion Act, 1882, from the enrolled bill.',
    caption: 'First page of the Chinese Exclusion Act.',
    credit: 'National Archives and Records Administration, via Wikimedia Commons',
    date: '1882',
    license: PD_FED,
    url: COMMONS + 'Chineseexclusionact.JPG',
  },
  belgic: {
    id: 'belgic',
    file: 'archive/ss-belgic.jpg',
    alt: 'Black-and-white photograph of the iron steamship Belgic under way, with a single funnel and four masts, marked “O.O. Line”.',
    caption:
      'SS Belgic under charter by the Occidental and Oriental Steamship Company — the ship on which Chae Chan Ping returned to San Francisco in October 1888.',
    credit: 'Photograph, c. 1885–1889; John Haskell Kemble collection, via Wikimedia Commons',
    date: 'c. 1885–1889',
    license: 'Public domain (published before 1930)',
    url: COMMONS + 'SS_Belgic.jpg',
  },
  wongKimArk: {
    id: 'wongKimArk',
    file: 'archive/wong-kim-ark-1904.jpg',
    alt: 'Identification photograph of Wong Kim Ark, a man in a dark jacket, attached to a 1904 immigration affidavit.',
    caption:
      'Identification photograph on the affidavit “In the Matter of Wong Kim Ark, Native Born Citizen of the United States,” filed with the Immigration Service in San Francisco before a trip abroad in 1904 — six years after the Supreme Court confirmed his citizenship.',
    credit: 'National Archives and Records Administration, via Wikimedia Commons',
    date: '1904',
    license: PD_FED,
    url: COMMONS + 'WongKimArk.gif',
  },
  langeOrder: {
    id: 'langeOrder',
    file: 'archive/lange-exclusion-order.jpg',
    alt: 'Photograph of a posted notice headed “Instructions to All Persons of Japanese Ancestry,” dated April 1, 1942, beside a Civilian Exclusion Order, on a San Francisco wall.',
    caption:
      '“San Francisco, California. Exclusion Order posted at First and Front Streets directing removal of persons of Japanese ancestry from the first San Francisco section to be effected by the evacuation.”',
    credit:
      'Dorothea Lange, 11 April 1942. War Relocation Authority; National Archives and Records Administration (NAID 536017). The essay’s Fig. 1, cited via the Densho Digital Repository.',
    date: '11 April 1942',
    license: PD_FED,
    url: COMMONS + 'San_Francisco,_California._Exclusion_Order_posted_at_First_and_Front_Streets_directing_removal_of_p_._._._-_NARA_-_536017.jpg',
    note: 'Original government caption. “Evacuation” was the official term; historians and community archives such as Densho describe it as a euphemism for forced removal.',
  },
  centervilleBus: {
    id: 'centervilleBus',
    file: 'archive/lange-centerville-bus.jpg',
    alt: 'Members of a Japanese American farm family, carrying bags, board a bus in Centerville, California, in May 1942.',
    caption:
      '“Centerville, California. Members of farm family board evacuation bus. Evacuees of Japanese ancestry will be housed in War Relocation Authority centers for the duration.”',
    credit: 'Dorothea Lange, 9 May 1942. War Relocation Authority; National Archives (NAID 537584)',
    date: '9 May 1942',
    license: PD_FED,
    url: COMMONS + 'Centerville,_California._Members_of_farm_family_board_evacuation_bus._Evacuees_of_Japanese_ancestr_._._._-_NARA_-_537584.jpg',
    note: 'Original government caption; its terminology (“evacuation,” “evacuees”) is the War Relocation Authority’s.',
  },
  woodlandTrain: {
    id: 'woodlandTrain',
    file: 'archive/lange-woodland-train.jpg',
    alt: 'Japanese Americans with luggage board a passenger train at Woodland, California, under supervision, in May 1942.',
    caption:
      '“Woodland, California. Evacuees of Japanese ancestry are boarding a special train for Merced Assembly center. These people are a part of a group of 750 persons evacuated from this rich farming area.”',
    credit: 'Dorothea Lange, 20 May 1942. War Relocation Authority; National Archives (NAID 537818)',
    date: '20 May 1942',
    license: PD_FED,
    url: COMMONS + 'Woodland,_California._Evacuees_of_Japanese_ancestry_are_boarding_a_special_train_for_Merced_Assembl_._._._-_NARA_-_537818.jpg',
    note: 'Original government caption; its terminology is the War Relocation Authority’s.',
  },
  lonePine: {
    id: 'lonePine',
    file: 'archive/albers-lone-pine.jpg',
    alt: 'Japanese Americans with luggage wait beside a train at Lone Pine, California, for buses to Manzanar, in April 1942.',
    caption:
      '“Lone Pine, California. Evacuees of Japanese ancestry arrive here by train and await buses for Manzanar, now a War Relocation Authority center.”',
    credit: 'Clem Albers, April 1942. War Relocation Authority; National Archives (NAID 536239)',
    date: 'April 1942',
    license: PD_FED,
    url: COMMONS + 'Lone_Pine,_California._Evacuees_of_Japanese_ancestry_arrive_here_by_train_and_await_buses_for_Manza_._._._-_NARA_-_536239.jpg',
    note: 'Original government caption; its terminology is the War Relocation Authority’s.',
  },
  lbj1965: {
    id: 'lbj1965',
    file: 'archive/lbj-1965-signing.jpg',
    alt: 'President Lyndon B. Johnson signs the Immigration Act at a desk on Liberty Island, surrounded by officials including Hubert Humphrey and Senators Edward and Robert Kennedy.',
    caption:
      'President Lyndon B. Johnson signs the Immigration Act on Liberty Island as Vice President Hubert Humphrey, Lady Bird Johnson, Muriel Humphrey, Sen. Edward Kennedy, Sen. Robert F. Kennedy, and others look on.',
    credit: 'Yoichi Okamoto, 3 October 1965. LBJ Presidential Library, via Wikimedia Commons',
    date: '3 October 1965',
    license: PD_FED,
    url: COMMONS + 'President_Lyndon_B._Johnson_Signing_of_the_Immigration_Act_of_1965_(02).jpg',
  },
};

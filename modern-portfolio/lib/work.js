// The work catalogue.
//
// Kept in the repo rather than Firestore on purpose: this is ~60 editorial
// records with taxonomy attached, which is miserable to type into an admin
// form and valuable to have under version control. The Firestore-backed
// photo gallery is untouched and still drives the photography section.
//
// Every href here was checked with a real request. science.org and
// nycitynewsservice.com answer 403 to anything that isn't a browser, so those
// were confirmed from their author pages and the search index instead.

// A piece's `kind` decides which section it lands in. Order here is the order
// the sections appear on the page: on-camera first, because the pitch is
// multimedia and the reel should be the first thing a visitor meets.
// Two independent axes, because a hiring editor asks two separate questions:
// "can she work in my medium?" and "does she know my subject?"
//
// The old single list of sections mixed the two together, so "On camera" and
// "Science" sat side by side as though they were the same sort of category.
// They are not, and a medium filter bolted on top of that would have fought
// with the sections instead of complementing them. Medium is now the outer
// structure, subject grouping sits inside it, and topic cuts across both.
export const MEDIA = [
  { id: 'all', label: 'All media' },
  {
    id: 'articles',
    trackId: 'T1',
    label: 'Articles',
  },
  {
    id: 'video',
    trackId: 'V1',
    label: 'Video',
  },
  {
    id: 'audio',
    trackId: 'A1',
    label: 'Audio',
  },
  {
    id: 'social',
    trackId: 'V2',
    label: 'Social',
  },
];

// Subject groupings, nested inside a medium. Order here is render order.
export const KINDS = [
  {
    id: 'business',
    medium: 'articles',
    label: 'Business & housing',
  },
  {
    id: 'markets',
    medium: 'articles',
    label: 'Economy & markets',
  },
  {
    id: 'science',
    medium: 'articles',
    label: 'Science',
  },
  {
    id: 'leadership',
    medium: 'articles',
    label: 'Campus & student press',
  },
  {
    id: 'citywire',
    medium: 'articles',
    label: 'City, politics & labour',
  },
  {
    id: 'on-camera',
    medium: 'video',
    label: 'Television & live',
  },
  {
    id: 'audio',
    medium: 'audio',
    label: 'Audio',
  },
  {
    id: 'explainers',
    medium: 'social',
    label: 'Reporting',
  },
  {
    id: 'production',
    medium: 'social',
    label: 'Brand & community',
  },
];

const KIND_MEDIUM = Object.fromEntries(KINDS.map((k) => [k.id, k.medium]));

export function mediumFor(item) {
  return KIND_MEDIUM[item.kind];
}

// Beats power the filter strip. `all` is synthetic and handled by the UI.
export const BEATS = [
  { id: 'all', label: 'All work' },
  { id: 'housing', label: 'Housing & mortgage' },
  { id: 'economy', label: 'Economy & markets' },
  { id: 'science', label: 'Science' },
  { id: 'politics', label: 'Politics' },
  { id: 'campus', label: 'Campus & local' },
];

// Sub-groupings inside a kind. Only the business section is large enough to
// need them — twenty-seven near-identical mortgage headlines read as a wall
// until they are split by what each story actually demanded.
export const MODES = {
  enterprise: 'Enterprise',
  data: 'Markets & data',
  policy: 'Policy & regulation',
  companies: 'Companies & earnings',
  climate: 'Climate & risk',
};

// `featured` promotes a piece into Selected work at the top of the page. Six
// of them, one per kind, so the first screen states the range on its own.
export const WORK = [
  /* ------------------------------------------------------------ on camera */
  {
    title: 'House Democrats host shadow hearing ahead of midterm elections',
    outlet: 'NYC News Service',
    date: '2026-10-13',
    href: 'https://www.nycitynewsservice.com/2026/10/13/house-democrats-host-shadow-hearing-ahead-of-midterm-elections/',
    kind: 'citywire',
    beats: ['politics'],
    note: 'Democrats framing the midterms as a referendum on democracy itself. Also reported as a television package.',
  },
  {
    title: 'After Halloween, where do all the pumpkins go?',
    outlet: 'NYC News Service',
    date: '2026-10-26',
    href: 'https://www.nycitynewsservice.com/2026/10/26/after-halloween-where-do-all-the-pumpkins-go/',
    kind: 'citywire',
    beats: ['economy'],
  },
  {
    title: 'European Union partners with Canada for better ocean monitoring',
    outlet: 'NYC News Service',
    date: '2026-09-25',
    href: 'https://www.nycitynewsservice.com/2026/09/25/european-union-partners-with-canada-for-better-ocean-monitoring/',
    kind: 'citywire',
    beats: ['science', 'politics'],
  },
  {
    title: 'Advocates rally to oppose Hochul’s support for federal tax-credit scholarships',
    outlet: 'NYC News Service',
    date: '2026-09-21',
    href: 'https://www.nycitynewsservice.com/2026/09/21/rally-against-hochuls-support-for-federal-scholarship-tax-credit-program/',
    kind: 'citywire',
    beats: ['politics'],
  },
  {
    title: 'On Labor Day, hundreds rally outside Trump Tower for higher restaurant wages',
    outlet: 'NYC News Service',
    date: '2025-09-04',
    href: 'https://www.nycitynewsservice.com/2025/09/04/on-labor-day-hundreds-outside-trump-tower-rally-for-higher-wages-for-restaurant-workers/',
    kind: 'citywire',
    beats: ['economy', 'politics'],
  },
  {
    title: 'New city walk-in career center aims to speed up the job hunt',
    outlet: 'NYC News Service',
    date: '2026-10-20',
    href: 'https://www.nycitynewsservice.com/2026/10/20/new-city-walk-in-career-center-aims-to-speed-up-the-job-hunt/',
    kind: 'citywire',
    beats: ['economy', 'politics'],
  },
  {
    title: 'In an expensive city, unemployment stretches household budgets',
    outlet: '@nazreports',
    date: '2026-12-10',
    href: 'https://www.instagram.com/p/DgwbrMUv6xI/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'TV package',
    note: 'Reported and fronted. City resources and nonprofits that help New Yorkers out of work are seeing added demand.',
    featured: true,
  },
  {
    title: 'Midterms: “democracy itself is on the ballot”',
    outlet: 'NYC News Service',
    date: '2026-10-07',
    href: 'https://www.instagram.com/nazreports/reel/DeN02cNPOm1/',
    kind: 'on-camera',
    beats: ['politics'],
    format: 'TV package',
    note: 'Reported and fronted for the city wire, a month out from the midterms.',
    featured: true,
  },
  {
    title: 'Finding pottery as a new career',
    outlet: 'Craig Newmark Graduate School of Journalism',
    date: '2025-11',
    href: 'https://www.instagram.com/reel/DRxdRXcD0Sh/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'Documentary feature',
    note: 'Filmed and edited. A three-minute profile built from field interviews, natural sound and b-roll.',
  },
  {
    title: 'New city walk-in career center',
    outlet: 'NYC News Service',
    date: '2026-10-14',
    href: 'https://www.instagram.com/p/DegGOf_PM3e/',
    kind: 'on-camera',
    beats: ['economy', 'politics'],
    format: 'TV package',
    note: 'Reported and fronted. The written version ran six days later.',
  },
  {
    title: 'The 64th New York Film Festival',
    outlet: 'NYC News Service',
    date: '2026-10-03',
    href: 'https://www.instagram.com/p/DeDRZrgP7tH/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'TV package',
    note: 'Shot and edited.',
  },
  {
    title: 'Spirit Airlines shutdown removes low-cost flying options',
    outlet: 'Craig Newmark Graduate School of Journalism',
    date: '2026-05',
    href: 'https://www.instagram.com/p/DYDS33ivG4G/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'TV package',
    note: 'Reported and fronted.',
  },
  {
    title: 'Skyrocketing gas prices strain NYC taxi drivers',
    outlet: 'Craig Newmark Graduate School of Journalism',
    date: '2026-04',
    href: 'https://www.instagram.com/p/DXws-8ZgE7m/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'TV package',
    note: 'Shot and edited.',
  },
  {
    title: 'Healthcare jobs',
    outlet: 'Craig Newmark Graduate School of Journalism',
    date: '2026-04-22',
    href: 'https://www.instagram.com/p/DXc71XTgC1j/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'Two-minute TV package',
    note: 'Reported and fronted. Booked a week out and turned same day.',
  },
  {
    title: 'Tip-flation',
    outlet: 'Craig Newmark Graduate School of Journalism',
    date: '2026-04-15',
    href: 'https://www.instagram.com/p/DXK29VBgPLg/',
    kind: 'on-camera',
    beats: ['economy'],
    format: 'Two-minute TV package',
    note: 'Shot and edited.',
  },
  {
    title: 'Live in Times Square',
    outlet: '@nazreports',
    date: '2026-11-05',
    href: 'https://www.instagram.com/nazreports/reel/DfXac49PIn_/',
    kind: 'on-camera',
    beats: ['politics'],
    format: 'Live shot',
  },
  {
    title: 'The ocean at the UN General Assembly',
    outlet: 'NYC News Service',
    date: '2026-09-24',
    href: 'https://www.instagram.com/p/Ddrls4APA7b/',
    kind: 'on-camera',
    beats: ['politics', 'science'],
    format: 'TV package',
    note: 'Reported and fronted from UN headquarters in Manhattan during the General Assembly. The written version ran the following day.',
  },
  {
    title: 'Can your phone save your life during an earthquake?',
    outlet: 'Science · TikTok',
    date: '2025-08-05',
    href: 'https://www.tiktok.com/@sciencemagazine/video/7537326976789400862',
    kind: 'explainers',
    beats: ['science'],
    format: 'Scripted explainer',
    note: 'Scripted and hosted, 62,000 views. The same reporting also ran as a news story and a newsletter.',
  },

  {
    title: 'The April jobs report, explained',
    outlet: '@nazreports',
    date: '2026-05-12',
    href: 'https://www.instagram.com/p/DYP2xGqvi2c/',
    kind: 'explainers',
    beats: ['economy'],
    format: 'Explainer',
    note: 'Shot, scripted and cut.',
  },

  /* ------------------------------------------------- business & housing */
  {
    title: 'Data center boom shifts rural property valuations',
    outlet: 'National Mortgage News',
    date: '2026-08-19',
    href: 'https://www.nationalmortgagenews.com/news/data-center-boom-shifts-rural-property-valuations',
    kind: 'business',
    mode: 'enterprise',
    beats: ['housing', 'economy'],
    note: 'Enterprise story on data centers reshaping rural land values, with original Flourish graphics.',
    featured: true,
  },
  {
    title: 'Home equity, non-QM deals dominate summer RMBS',
    outlet: 'National Mortgage News',
    date: '2026-08-11',
    href: 'https://www.nationalmortgagenews.com/news/home-equity-non-qm-deals-dominate-summer-rmbs',
    kind: 'business',
    mode: 'enterprise',
    beats: ['housing'],
  },
  {
    title: 'How A&D manages non-QM, second liens in securitization',
    outlet: 'National Mortgage News',
    date: '2026-08-06',
    href: 'https://www.nationalmortgagenews.com/news/how-ad-manages-non-qm-second-liens-in-securitization',
    kind: 'business',
    mode: 'enterprise',
    beats: ['housing'],
  },
  {
    title: 'Strong home sales mask impending slowdown for originators',
    outlet: 'National Mortgage News',
    date: '2026-08-06',
    href: 'https://www.nationalmortgagenews.com/news/strong-home-sales-mask-impending-slowdown-for-originators',
    kind: 'business',
    mode: 'data',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Price cuts spreading across housing markets this summer',
    outlet: 'National Mortgage News',
    date: '2026-08-13',
    href: 'https://www.nationalmortgagenews.com/news/price-cuts-spreading-across-housing-markets-this-summer',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Home sellers are cutting prices as pipelines slow',
    outlet: 'National Mortgage News',
    date: '2026-07-29',
    href: 'https://www.nationalmortgagenews.com/news/home-sellers-are-cutting-prices-as-pipelines-slow',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Where home prices and income diverge the most and least',
    outlet: 'National Mortgage News',
    date: '2026-07-06',
    href: 'https://www.nationalmortgagenews.com/news/where-home-prices-and-income-diverge-the-most-and-least',
    kind: 'business',
    mode: 'data',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Top 10 zip codes where LOs should expand coverage in 2026',
    outlet: 'National Mortgage News',
    date: '2026-08-03',
    href: 'https://www.nationalmortgagenews.com/news/top-10-zip-codes-where-los-should-expand-coverage-in-2026',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Supply gaps show where LOs should focus: Chicago, Pittsburgh lead',
    outlet: 'National Mortgage News',
    date: '2026-07-27',
    href: 'https://www.nationalmortgagenews.com/news/supply-gaps-show-where-los-should-focus-chicago-pittsburgh-lead',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'May home price gains split by region; LOs should look east',
    outlet: 'National Mortgage News',
    date: '2026-07-28',
    href: 'https://www.nationalmortgagenews.com/news/may-home-price-gains-split-by-region-los-should-look-east',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'The top housing markets for buyers this spring season',
    outlet: 'National Mortgage News',
    date: '2026-06-11',
    href: 'https://www.nationalmortgagenews.com/news/the-top-housing-markets-for-buyers-this-spring-season',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'New-home loan applications drop as builder sentiment ebbs',
    outlet: 'National Mortgage News',
    date: '2026-06-18',
    href: 'https://www.nationalmortgagenews.com/news/new-home-loan-applications-drop-as-builder-sentiment-ebbs',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Purchase demand lifts mortgage applications',
    outlet: 'National Mortgage News',
    date: '2026-07-01',
    href: 'https://www.nationalmortgagenews.com/news/purchase-demand-lifts-mortgage-applications',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Builders of affordable housing squeezed by rising costs: study',
    outlet: 'National Mortgage News',
    date: '2026-06-24',
    href: 'https://www.nationalmortgagenews.com/news/builders-of-affordable-housing-squeezed-by-rising-costs',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Loan modifications rose ahead of policy transition: FHFA',
    outlet: 'National Mortgage News',
    date: '2026-07-31',
    href: 'https://www.nationalmortgagenews.com/news/loan-modifications-rose-ahead-of-policy-transition-fhfa',
    kind: 'business',
    mode: 'policy',
    beats: ['housing', 'politics'],
  },
  {
    title: 'Short-term delinquencies steady after first quarter: FHFA',
    outlet: 'National Mortgage News',
    date: '2026-06-29',
    href: 'https://www.nationalmortgagenews.com/news/short-term-mortgage-delinquencies-steady-after-1q-fhfa',
    kind: 'business',
    mode: 'policy',
    beats: ['housing', 'politics'],
  },
  {
    title: "MBA backs HUD's manufactured home chassis rule change",
    outlet: 'National Mortgage News',
    date: '2026-08-12',
    href: 'https://www.nationalmortgagenews.com/news/mba-backs-huds-manufactured-home-chassis-rule-change',
    kind: 'business',
    mode: 'policy',
    beats: ['housing', 'politics'],
  },
  {
    title: 'MBA backs Duty to Serve rewrite but wants guardrails',
    outlet: 'National Mortgage News',
    date: '2026-07-27',
    href: 'https://www.nationalmortgagenews.com/news/mba-backs-duty-to-serve-rewrite-but-wants-guardrails',
    kind: 'business',
    mode: 'policy',
    beats: ['housing', 'politics'],
  },
  {
    title: "Loandepot's Q2 loss narrows sharply on home equity push",
    outlet: 'National Mortgage News',
    date: '2026-08-05',
    href: 'https://www.nationalmortgagenews.com/news/loandepots-q2-loss-narrows-sharply-on-home-equity-push',
    kind: 'business',
    mode: 'companies',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Altisource in the red for Q2, looks to diversify clientele',
    outlet: 'National Mortgage News',
    date: '2026-07-23',
    href: 'https://www.nationalmortgagenews.com/news/altisource-in-the-red-for-q2-looks-to-diversify-clientele',
    kind: 'business',
    mode: 'companies',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Wealthfront takes its low-rate mortgage push into California',
    outlet: 'National Mortgage News',
    date: '2026-08-14',
    href: 'https://www.nationalmortgagenews.com/news/wealthfront-takes-its-low-rate-mortgage-push-into-california',
    kind: 'business',
    mode: 'companies',
    beats: ['housing'],
  },
  {
    title: 'PrimeLending files trademark suit against mortgage originator',
    outlet: 'National Mortgage News',
    date: '2026-06-17',
    href: 'https://www.nationalmortgagenews.com/news/primelending-files-trademark-suit-against-mortgage-originator',
    kind: 'business',
    mode: 'companies',
    beats: ['housing'],
    note: 'Litigation.',
  },
  {
    title: 'DHS employee charged with wire and mortgage fraud',
    outlet: 'National Mortgage News',
    date: '2026-08-05',
    href: 'https://www.nationalmortgagenews.com/news/dhs-employee-charged-with-wire-and-mortgage-fraud',
    kind: 'business',
    mode: 'companies',
    beats: ['housing', 'politics'],
    note: 'Litigation.',
  },
  {
    title: 'Credit card with HELOC features vies with second lien loans',
    outlet: 'National Mortgage News',
    date: '2026-07-30',
    href: 'https://www.nationalmortgagenews.com/news/credit-card-with-heloc-features-vies-with-second-lien-loans',
    kind: 'business',
    mode: 'companies',
    beats: ['housing'],
  },
  {
    title: 'RiskSpan launches new credit model for non-QM loans',
    outlet: 'National Mortgage News',
    date: '2026-07-21',
    href: 'https://www.nationalmortgagenews.com/news/riskspan-launches-new-credit-model-for-non-qm-loans',
    kind: 'business',
    mode: 'companies',
    beats: ['housing'],
  },
  {
    title: 'Survey: AI handles docs, LOs should own the relationship',
    outlet: 'National Mortgage News',
    date: '2026-08-07',
    href: 'https://www.nationalmortgagenews.com/news/survey-ai-handles-docs-los-should-own-the-relationship',
    kind: 'business',
    mode: 'companies',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Uninsured homes in flood-prone areas pose growing credit risk',
    outlet: 'Digital Insurance',
    date: '2026-06-26',
    href: 'https://www.dig-in.com/news/uninsured-homes-in-flood-prone-areas-pose-growing-credit-risk',
    kind: 'business',
    mode: 'climate',
    beats: ['housing', 'economy'],
    featured: true,
  },
  {
    title: 'Lenders and servicers: navigating the 2026 Super El Niño',
    outlet: 'Digital Insurance',
    date: '2026-07-30',
    href: 'https://www.dig-in.com/news/lenders-servicers-navigating-the-2026-super-el-nino',
    kind: 'business',
    mode: 'climate',
    beats: ['housing'],
  },

  {
    title: 'Redfin adds weather data to every home listing',
    outlet: 'National Mortgage News',
    date: '2026-07-20',
    href: 'https://www.nationalmortgagenews.com/news/redfin-adds-weather-data-to-every-home-listing',
    kind: 'business',
    mode: 'climate',
    beats: ['housing'],
  },
  {
    title: 'Lender hit with suit over Do-Not-Call violations',
    outlet: 'National Mortgage News',
    date: '2026-07-13',
    href: 'https://www.nationalmortgagenews.com/news/lender-hit-with-suit-over-do-not-call-violations',
    kind: 'business',
    mode: 'companies',
    beats: ['housing'],
    note: 'Litigation.',
  },
  {
    title: 'Purchase demand points to resilient summer market',
    outlet: 'National Mortgage News',
    date: '2026-07-09',
    href: 'https://www.nationalmortgagenews.com/news/purchase-demand-points-to-resilient-summer-market',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Former FHA Commissioner Frank Cassidy reveals his next step',
    outlet: 'National Mortgage News',
    date: '2026-07-07',
    href: 'https://www.nationalmortgagenews.com/news/former-fha-commissioner-frank-cassidy-reveals-his-next-step',
    kind: 'business',
    mode: 'policy',
    beats: ['housing', 'politics'],
  },
  {
    title: 'Housing shortage may shift to oversupply long-term: study',
    outlet: 'National Mortgage News',
    date: '2026-06-24',
    href: 'https://www.nationalmortgagenews.com/news/housing-shortage-may-shift-to-oversupply-long-term-study',
    kind: 'business',
    mode: 'data',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Many borrowers still want to refinance their homes',
    outlet: 'National Mortgage News',
    date: '2026-06-23',
    href: 'https://www.nationalmortgagenews.com/news/many-borrowers-still-want-to-refinance-their-homes',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: 'Mortgage applications dip down as rates hold steady',
    outlet: 'National Mortgage News',
    date: '2026-06-17',
    href: 'https://www.nationalmortgagenews.com/news/mortgage-applications-dip-down-as-rates-hold-steady',
    kind: 'business',
    mode: 'data',
    beats: ['housing'],
  },
  {
    title: '2026 homebuilder outlook shifts to “deteriorating”: Fitch',
    outlet: 'National Mortgage News',
    date: '2026-06-16',
    href: 'https://www.nationalmortgagenews.com/news/2026-homebuilder-outlook-shifts-to-deteriorating-fitch',
    kind: 'business',
    mode: 'data',
    beats: ['housing', 'economy'],
  },

  /* ------------------------------------------------- markets & companies */
  {
    title: 'D.R. Horton profit falls 18% in Q4 as buyers back out and outlook cools',
    outlet: 'Covering Companies',
    date: '2026-11-06',
    href: 'https://coveringcompanies.journalism.cuny.edu/2026/11/06/d-r-horton-profit-falls-18-in-q4-as-buyers-back-out-and-outlook-cools/',
    kind: 'markets',
    beats: ['economy', 'housing'],
    note: 'Earnings, filed on the day.',
  },
  {
    title: 'Berkshire Hathaway invests heavily in Lennar, barely in D.R. Horton',
    outlet: 'Covering Companies',
    date: '2026-10-09',
    href: 'https://coveringcompanies.journalism.cuny.edu/2026/10/09/berkshire-hathaway-invests-heavily-in-lennar-barely-in-d-r-horton/',
    kind: 'markets',
    beats: ['economy', 'housing'],
  },
  {
    title: 'K-shaped economy keeps luxury homebuilder stocks steady despite high-rate environment',
    outlet: 'Covering Companies',
    date: '2026-10-01',
    href: 'https://coveringcompanies.journalism.cuny.edu/2026/10/01/k-shaped-economy-keeps-luxury-homebuilder-stocks-steady-despite-high-rate-environment/',
    kind: 'markets',
    beats: ['economy', 'housing'],
    note: 'Charted in Datawrapper.',
  },
  {
    title: 'Climate change worsens hailstorms in Colorado, driving up premiums for everyone',
    outlet: 'The Invisible Hand',
    date: '2026-06-16',
    href: 'https://bizeconreporting.journalism.cuny.edu/2026/06/16/climate-change-worsens-hailstorms-in-colorado-driving-up-premiums-for-everyone/',
    kind: 'markets',
    beats: ['economy', 'housing'],
    note: 'Climate risk priced into insurance, and who ends up paying for it.',
    featured: true,
  },
  {
    title: "In Arizona's hot sellers market, builders are pulling back from the pressure",
    outlet: 'The Invisible Hand',
    date: '2026-04-11',
    href: 'https://bizeconreporting.journalism.cuny.edu/2026/04/11/in-arizonas-hot-sellers-market-builders-pulling-back-from-the-pressure/',
    kind: 'markets',
    beats: ['housing', 'economy'],
  },
  {
    title: '5 things to watch for in the February and March new home sales report',
    outlet: 'The Invisible Hand',
    date: '2026-05-05',
    href: 'https://bizeconreporting.journalism.cuny.edu/2026/05/05/5-things-to-watch-for-in-the-february-and-march-new-home-sales-report/',
    kind: 'markets',
    beats: ['housing', 'economy'],
  },
  {
    title: 'Winter freeze slows new home sales in January',
    outlet: 'The Invisible Hand',
    date: '2026-03-26',
    href: 'https://bizeconreporting.journalism.cuny.edu/2026/03/26/winter-freeze-slows-new-home-sales-in-january/',
    kind: 'markets',
    beats: ['housing', 'economy'],
  },
  {
    title: 'New residential sales hold steady as homes become slightly more affordable',
    outlet: 'The Invisible Hand',
    date: '2026-02-23',
    href: 'https://bizeconreporting.journalism.cuny.edu/2026/02/23/new-residential-sales-hold-steady-as-homes-become-slightly-more-affordable/',
    kind: 'markets',
    beats: ['housing', 'economy'],
  },

  {
    title: 'Postdocs pushing for fair contract after one year at the negotiating table',
    outlet: 'The Chief',
    date: '2025-12-04',
    href: 'https://thechiefleader.com/stories/postdocs-pushing-for-fair-contract-after-one-year-at-the-negotiating-table,55494',
    kind: 'citywire',
    beats: ['economy', 'politics'],
    note: 'Einstein College postdocs seeking parity with Weill Cornell and Mount Sinai, fifteen months into bargaining. Reported and photographed.',
  },

  /* ------------------------------------------------------------- science */
  {
    title: "Genome-wide study makes 'quantum leap' in understanding stuttering",
    outlet: 'Science',
    date: '2025-07-28',
    href: 'https://www.science.org/content/article/genome-wide-study-makes-quantum-leap-understanding-stuttering',
    kind: 'science',
    beats: ['science'],
    note: 'The largest genetic study of stuttering to date, and what it does and does not explain.',
    featured: true,
  },
  {
    title: "Comprehensive look at U.S. children's health finds 'steady decline'",
    outlet: 'Science',
    date: '2025-07-07',
    href: 'https://www.science.org/content/article/comprehensive-look-u-s-children-s-health-finds-steady-decline',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: 'Why do some moms have more boys than girls—or vice versa? New study provides clues',
    outlet: 'Science',
    date: '2025-07-18',
    href: 'https://www.science.org/content/article/why-do-some-moms-have-more-boys-girls-or-vice-versa-new-study-provides-clues',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: 'Social media attacks on public health agencies are eroding trust',
    outlet: 'Science',
    date: '2025-08-12',
    href: 'https://www.science.org/content/article/social-media-attacks-public-health-agencies-are-eroding-trust',
    kind: 'science',
    beats: ['science', 'politics'],
  },
  {
    title: 'Democrats stage science fair of canceled grants to show what has been lost',
    outlet: 'Science',
    date: '2025-07-16',
    href: 'https://www.science.org/content/article/democrats-stage-science-fair-canceled-grants-show-what-s-been-lost',
    kind: 'science',
    beats: ['science', 'politics'],
    note: 'Science policy on Capitol Hill.',
  },
  {
    title: 'Google alerts offer quick, cheap earthquake warnings',
    outlet: 'Science',
    date: '2025-07-17',
    href: 'https://www.science.org/content/article/google-alerts-offer-quick-cheap-earthquake-warnings',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: 'Giant virus with record-long tail discovered in Pacific Ocean',
    outlet: 'Science',
    date: '2025-07-29',
    href: 'https://www.science.org/content/article/giant-virus-record-long-tail-discovered-pacific-ocean',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: "Songbirds play optical tricks to make their feather colors 'pop'",
    outlet: 'Science',
    date: '2025-07-23',
    href: 'https://www.science.org/content/article/songbirds-play-optical-tricks-make-their-feather-colors-pop',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: "Researchers make 'quantum cat' video out of individual atoms",
    outlet: 'Science',
    date: '2025-08-14',
    href: 'https://www.science.org/content/article/researchers-make-quantum-cat-video-out-individual-atoms',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: "Using electrons to make art, this scientist's biology images grace rock albums and stamps",
    outlet: 'Science',
    date: '2025-08-07',
    href: 'https://www.science.org/content/article/using-electrons-make-art-scientist-s-biology-images-grace-rock-albums-and-stamps',
    kind: 'science',
    beats: ['science'],
  },
  {
    title: 'ScienceAdviser: Can your phone save your life during an earthquake?',
    outlet: 'Science · ScienceAdviser',
    date: '2025-07-17',
    href: 'https://www.science.org/content/article/scienceadviser-can-your-phone-save-your-life-during-earthquake',
    kind: 'science',
    beats: ['science'],
    format: 'Newsletter',
  },
  {
    title: 'ScienceAdviser: To eat or not to eat, why nutrition research often contradicts itself',
    outlet: 'Science · ScienceAdviser',
    date: '2025-08-19',
    // Her item sits inside this issue rather than at its head: ScienceAdviser
    // is a newsletter and the Mucinex line is the issue's lead, further up
    // the same page.
    href: 'https://www.science.org/content/article/scienceadviser-move-aside-mucinex-robots-can-clear-sinus-mucus',
    kind: 'science',
    beats: ['science'],
    format: 'Newsletter',
  },

  /* --------------------------------------------------------------- audio */
  {
    title: 'How water pollution enters the air by the Tijuana River',
    outlet: 'Science',
    date: '2025-08-21',
    href: 'https://www.science.org/content/podcast/mother-lode-mexican-mammoths-how-water-pollution-enters-air-and-book-playing-dead',
    kind: 'audio',
    beats: ['science'],
    format: 'Podcast',
    note: 'Hosted and edited a fifteen-minute interview in Descript.',
    featured: true,
  },

  {
    title: 'Asking New Yorkers what matters in this election',
    outlet: '@nazreports',
    date: '2025-11-02',
    href: 'https://www.instagram.com/p/DQkkqUbAIrt/',
    kind: 'explainers',
    beats: ['politics'],
    format: 'Vertical video',
    note: 'Street vox pop walking Manhattan ahead of the mayoral election.',
  },
  {
    title: 'Local newscast: the New York City election',
    outlet: '@nazreports',
    date: '2025-11-03',
    href: 'https://www.instagram.com/p/DQmqLeIDlrr/',
    kind: 'audio',
    beats: ['politics'],
    format: 'Radio newscast',
    note: 'Written and read for air the night before the mayoral election.',
  },
  {
    title: 'Muslims react to Mamdani addressing Islamophobia',
    outlet: '@nazreports',
    date: '2025-11-04',
    href: 'https://www.instagram.com/p/DQqWLTAgDrP/',
    kind: 'explainers',
    beats: ['politics'],
    format: 'Vertical video',
  },
  {
    title: 'Community Kitchen NYC distributes Thanksgiving meals',
    outlet: '@nazreports',
    date: '2025-11-25',
    href: 'https://www.instagram.com/p/DRfpiKfErv-/',
    kind: 'explainers',
    beats: ['economy'],
    format: 'Vertical video',
  },
  {
    title: 'Muslims of New York',
    outlet: '@nazreports',
    date: '2025-11-04',
    href: 'https://www.instagram.com/p/DQqVINHgARc/',
    kind: 'explainers',
    beats: ['politics'],
    format: 'Vertical video',
  },

  /* ---------------------------------------------------------- production */
  {
    title: 'Fall Fiesta',
    outlet: 'International House',
    date: '2026-10-25',
    href: 'https://www.instagram.com/reel/De-bAfDiT4v/',
    kind: 'production',
    beats: [],
    format: 'Event Reel',
    note: 'Concept to publication, cut in Premiere Pro.',
  },
  {
    title: 'Diwali',
    outlet: 'International House',
    date: '2026-11-12',
    href: 'https://www.instagram.com/reel/DflCZGuhFt6/',
    kind: 'production',
    beats: [],
    format: 'Event Reel',
  },
  {
    title: 'Ethiopian coffee ceremony',
    outlet: 'International House',
    date: '2026-11-20',
    href: 'https://www.instagram.com/reel/Df-JKg9Mru9/',
    kind: 'production',
    beats: [],
    format: 'Event Reel',
  },
  {
    title: 'Community storytelling and promos',
    outlet: 'Brooklyn Org',
    date: '2026-11-18',
    href: 'https://www.instagram.com/bklynorg/reel/Df9_NKMxbUq/',
    kind: 'production',
    beats: [],
    format: 'Short-form video',
    note: 'Scripted, shot and edited on tight deadline; horizontal footage repurposed vertical with captions.',
  },

  /* ---------------------------------------------------------- leadership */
  {
    title:
      "'Yesterday's actions set back years of progress': Campus community reacts to encampment and police confrontation",
    outlet: 'The Gauntlet',
    date: '2024-05-10',
    href: 'https://thegauntlet.ca/yesterdays-actions-set-back-years-of-progress-campus-community-reacts-to-encampment-and-police-confrontation-with-protests-and-condemnation-2-2/',
    kind: 'leadership',
    beats: ['campus', 'politics'],
    note: 'Nine days into the job as editor-in-chief, a contested story that had to be reported carefully and fast.',
  },
  {
    title:
      "Analysis: University of Calgary's May 9 encampment decision-making was 'comprehensive', consulting firm reports",
    outlet: 'The Gauntlet',
    date: '2024-12-21',
    href: 'https://thegauntlet.ca/analysis-university-of-calgarys-may-9-encampment-decision-making-was-comprehensive-consulting-firm-reports-2/',
    kind: 'leadership',
    beats: ['campus', 'politics'],
    note: 'The accountability follow-up, seven months on.',
  },
  {
    title:
      "University of Calgary's Aquatic Centre struggling with aging infrastructure and high demand, mirroring citywide pool challenges",
    outlet: 'The Gauntlet',
    date: '2025-01-31',
    href: 'https://thegauntlet.ca/university-of-calgarys-aquatic-centre-struggling-with-aging-infrastructure-and-high-demand-mirroring-citywide-pool-challenges-2/',
    kind: 'leadership',
    beats: ['campus'],
    note: 'Local infrastructure reporting that tied a campus problem to a citywide one.',
  },
  {
    title: "Calgary's $24.45 living wage highlights challenges for students earning minimum pay",
    outlet: 'The Gauntlet',
    date: '2024-11-23',
    href: 'https://thegauntlet.ca/calgarys-24-45-living-wage-highlights-challenges-for-students-earning-minimum-pay-2/',
    kind: 'leadership',
    beats: ['economy', 'campus'],
    note: 'Cost of living, and the first clear turn toward the business beat.',
  },
  {
    title: "Understanding the high demand for University of Calgary's on-campus housing",
    outlet: 'The Gauntlet',
    date: '2025-01-20',
    href: 'https://thegauntlet.ca/understanding-the-high-demand-for-university-of-calgarys-on-campus-housing-2/',
    kind: 'leadership',
    beats: ['housing', 'campus'],
  },
  {
    title: 'Schulich engineers aim for the stars with innovative rocket-building projects',
    outlet: 'The Gauntlet',
    date: '2024-11-11',
    href: 'https://thegauntlet.ca/schulich-engineers-aim-for-the-stars-with-innovative-rocket-building-projects-2/',
    kind: 'leadership',
    beats: ['science', 'campus'],
  },
  {
    title: 'Parting shots from outgoing editor-in-chief Nazeefa Ahmed',
    outlet: 'The Gauntlet',
    date: '2025-04-30',
    href: 'https://thegauntlet.ca/parting-shots-from-outgoing-eic-nazeefa-ahmed-2/',
    kind: 'leadership',
    beats: ['campus'],
    note: 'Three years and what the newsroom taught me.',
  },
  {
    title: 'January 2025 print edition',
    outlet: 'The Gauntlet',
    date: '2025-01-15',
    href: '/gauntlet-jan-2025.pdf',
    kind: 'leadership',
    beats: ['campus'],
    format: 'Print, full issue',
    note: 'A monthly print edition, edited and shipped alongside daily online and a weekly newsletter.',
  },
];

// The reel that used to open the page has been replaced by a short strip of
// actual pieces, embedded so they play where they sit. Listed by href rather
// than duplicated, so the title, outlet and date still come from the single
// catalogue record below and cannot drift from it.
export const SHOWCASE_HREFS = [
  // The first entry is the lead and gets a row of its own. The rest sit in a
  // row beneath it: Instagram either side, the Science TikTok in the middle.
  'https://www.instagram.com/p/DgwbrMUv6xI/',
  'https://www.instagram.com/p/DYP2xGqvi2c/',
  'https://www.tiktok.com/@sciencemagazine/video/7537326976789400862',
  'https://www.instagram.com/p/DQmqLeIDlrr/',
];

export const SHOWCASE = SHOWCASE_HREFS.map((href) =>
  WORK.find((item) => item.href === href)
).filter(Boolean);

// Outlets named in the hero strip. Recruiters recognise mastheads faster than
// they read prose, so this is the cheapest credibility on the page.
export const OUTLETS = [
  // Spelled out here, unlike the per-piece outlet labels. On its own in a
  // crawl of mastheads, "Science" reads as a subject rather than a title.
  'Science Magazine',
  'National Mortgage News',
  'The Chief',
  'NYC News Service',
  'International House',
  'Brooklyn Org',
  'The Gauntlet',
];


// Identity for a piece of media, used to spot the same clip appearing in two
// places. The gallery stores Instagram embeds as .../p/<code>/embed and TikToks
// as /embed/<id>, while the catalogue stores the canonical watch URLs, so a
// plain string comparison misses the overlap entirely.
export function mediaKey(url) {
  if (!url) return null;

  const instagram = url.match(/instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)/i);
  if (instagram) return `ig:${instagram[1]}`;

  const tiktok = url.match(/tiktok\.com\/(?:embed\/|.*\/video\/)(\d+)/i);
  if (tiktok) return `tt:${tiktok[1]}`;

  return url.replace(/\/+$/, '').toLowerCase();
}

// Watch URL to embeddable URL. The catalogue stores the link a human should
// follow; an iframe needs the platform's embed endpoint, and both Instagram
// and TikTok refuse to be framed at their public URL, so passing the stored
// href straight to an iframe renders an empty box.
export function embedUrlFor(url) {
  if (!url) return null;

  const instagram = url.match(/instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)/i);
  if (instagram) return `https://www.instagram.com/p/${instagram[1]}/embed`;

  const tiktok = url.match(/tiktok\.com\/(?:embed\/|.*\/video\/)(\d+)/i);
  if (tiktok) return `https://www.tiktok.com/embed/${tiktok[1]}`;

  return null;
}

// Everything the catalogue already shows, so the gallery can skip it.
export const CATALOGUE_MEDIA_KEYS = new Set(
  WORK.map((item) => mediaKey(item.href)).filter(Boolean)
);

// Beat flag colours, resolved to the CSS variables defined in globals.css so
// light and dark stay in one place. A row's kicker takes the colour of its
// first beat, which lets someone scanning the page separate a housing story
// from a science story before reading either headline.
export const BEAT_FLAG = {
  housing: 'var(--beat-housing)',
  economy: 'var(--beat-economy)',
  science: 'var(--beat-science)',
  politics: 'var(--beat-politics)',
  campus: 'var(--beat-campus)',
};

export function flagFor(item) {
  const first = item.beats && item.beats[0];
  return first ? BEAT_FLAG[first] : undefined;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// Dates are stored ISO so they sort, and formatted for display here. Parsed by
// hand rather than through Date() so a YYYY-MM-DD string cannot be shifted
// into the previous day by the viewer's timezone.
export function formatDate(iso) {
  const [year, month, day] = iso.split('-');
  if (!day) return `${MONTHS[Number(month) - 1]} ${year}`;
  return `${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}`;
}

export function byKind(kind, beat = 'all') {
  return WORK.filter((item) => item.kind === kind)
    .filter((item) => beat === 'all' || item.beats.includes(beat))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const FEATURED = WORK.filter((item) => item.featured);

// Each axis only offers a value that something actually answers to.
export function mediaInUse() {
  const used = new Set(WORK.map(mediumFor));
  return MEDIA.filter((m) => m.id === 'all' || used.has(m.id));
}

// A beat is only worth offering in the filter if something answers to it.
export function beatsInUse() {
  const used = new Set(WORK.flatMap((item) => item.beats));
  return BEATS.filter((beat) => beat.id === 'all' || used.has(beat.id));
}

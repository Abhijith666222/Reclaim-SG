// Post-event impact reports (demo data)

export const REPORT_STATUS = { all: 'All', completed: 'Completed', pending: 'Pending Collection', draft: 'Draft' }

export const REPORTS_LIST = [
  { eventId: 'ndp-2025', name: 'NDP 2025 National Day Parade', date: '9 Aug 2025', rate: 76.2, status: 'finalised', tonnesDiverted: 52.1, meals: 8200, co2: 38.9 },
  { eventId: 'f1-2025', name: 'F1 Singapore GP 2025', date: '3 Oct 2025', rate: 60.0, status: 'finalised', tonnesDiverted: 58.9, meals: 12000, co2: 42.1 },
  { eventId: 'afa-2025', name: 'Anime Festival Asia 2025', date: '28 Nov 2025', rate: 75.5, status: 'finalised', tonnesDiverted: 31.8, meals: 6500, co2: 22.8 },
  { eventId: 'mbc-2025', name: 'Marina Bay Countdown 2025', date: '31 Dec 2025', rate: 70.4, status: 'finalised', tonnesDiverted: 22.1, meals: 4100, co2: 15.2 },
  { eventId: 'coldplay-2025', name: 'Coldplay Concert SG', date: '12 Sep 2025', rate: 54.7, status: 'finalised', tonnesDiverted: 21.1, meals: 3200, co2: 14.1 },
]

const NDP_REPORT = {
  eventId: 'ndp-2025',
  reportId: 'RCL-2025-NDP-001',
  name: 'NDP 2025 National Day Parade',
  venue: 'Singapore National Stadium',
  date: '9 August 2025',
  attendance: 27000,
  generatedDate: '18 Aug 2025',
  executiveSummary: 'The NDP 2025 National Day Parade generated an estimated 68.4 tonnes of waste across four streams. Through the ReClaim SG platform, 52.1 tonnes (76.2%) were diverted from incineration via redistribution to charities, recycling partners, and upcycling organisations. This resulted in an estimated 38.9 tonnes of CO₂e emissions avoided and SGD $4,585 in disposal cost savings. A total of 8,200 meals were redistributed to beneficiaries across 6 partner organisations.',
  diversionPct: 76.2,
  diverted: 52.1,
  incinerated: 16.3,
  totalGenerated: 68.4,
  streamBreakdown: [
    { stream: 'A — Food', generated: 12.3, diverted: 9.8, incinerated: 2.5, rate: 79.7, recipient: 'Food Bank SG, Food from the Heart' },
    { stream: 'B — Goodies', generated: 8.1, diverted: 7.6, incinerated: 0.5, rate: 93.8, recipient: 'Big at Heart, Willing Hearts, Chen Su Lan Home' },
    { stream: 'C — Materials', generated: 6.2, diverted: 4.1, incinerated: 2.1, rate: 66.1, recipient: 'Temasek Polytechnic, ITE College East' },
    { stream: 'D — Packaging', generated: 41.8, diverted: 30.6, incinerated: 11.2, rate: 73.2, recipient: 'Asia Recycling Resources' },
  ],
  co2Avoided: 38.9,
  landfillSaved: 52.1,
  carsEquivalent: 8.5,
  co2ByStream: [{ stream: 'A', value: 4.2 }, { stream: 'B', value: 1.8 }, { stream: 'C', value: 2.3 }, { stream: 'D', value: 30.6 }],
  disposalSavings: 4584.8,
  materialRecovery: 3672,
  totalEconomic: 8256.8,
  mealsRedistributed: 8200,
  goodsDonated: 4170,
  volunteerHours: 186,
  volunteersCount: 28,
  beneficiaries: [
    { name: 'Migrant worker dormitories', meals: 3200, goods: '2,000 funpacks' },
    { name: 'Elderly care (Willing Hearts)', meals: 2100, goods: '1,400 items' },
    { name: "Children's home (Chen Su Lan)", meals: 1400, goods: '750 funpacks' },
    { name: 'Family service centres (Food Bank SG network)', meals: 1500, goods: '' },
  ],
  compliance: [
    'Waste Management Plan filed with NEA',
    'RSA mandatory reporting: auto-submitted',
    'Good Samaritan Act compliance: all food donations met 4 conditions',
    'SFA food safety guidelines followed',
    'All vendors complied with single-material packaging standard',
  ],
  recommendations: [
    'Stream C had the lowest diversion rate (66.1%). Recommend engaging 2–3 additional upcycling partners for vinyl banners in future events.',
    'Tier 2 food collection timing was tight. Recommend positioning charity vehicles at loading bay pre-event for faster turnaround.',
    'Volunteer recruitment reached 70% of target. Consider partnering with university CCA groups for larger volunteer pool.',
  ],
}

export function getReportByEventId(eventId) {
  if (eventId === 'ndp-2025') return NDP_REPORT
  return null
}

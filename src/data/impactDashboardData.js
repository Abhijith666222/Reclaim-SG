export const DATE_RANGES = [
  { id: '6m', label: 'Last 6 Months' },
  { id: '12m', label: 'Last 12 Months' },
  { id: 'ytd', label: 'Year to Date' },
  { id: 'all', label: 'All Time' },
  { id: 'custom', label: 'Custom' },
]

export const REPORTING_PERIOD = { label: 'July 2025 – June 2026', eventCount: 47 }

export const HERO_METRICS = [
  { title: 'Total Waste Diverted', value: '312.4', unit: 'tonnes', trend: '+34%', subText: 'Out of 487.6 tonnes generated across 47 events', sparkline: [7.9, 14.1, 30.5, 41.2, 23.7, 33.4, 17.6, 9.5, 24.8, 30.1, 25.0, 24.6] },
  { title: 'Overall Diversion Rate', value: '64.1', unit: '%', trend: '↑ from 48.3%', subText: 'Target: 70% by 2030 (Zero Waste Masterplan)', sparkline: [42.9, 45.2, 48.6, 52.6, 56.3, 60.1, 60.9, 62.1, 64.1, 66.6, 68.7, 71.1] },
  { title: 'CO₂ Emissions Avoided', value: '228.7', unit: 'tonnes CO₂e', trend: '+41%', subText: 'Equivalent to taking 49 cars off the road for a year', sparkline: [5.8, 10.2, 22.1, 29.8, 17.2, 24.2, 12.8, 6.9, 18.0, 21.8, 18.1, 17.8] },
  { title: 'Disposal Cost Savings', value: 'SGD $27,491', unit: '', trend: '+29%', subText: 'At $88/tonne incinerable rate', sparkline: [696, 1241, 2684, 3626, 2086, 2939, 1549, 836, 2182, 2649, 2200, 2163] },
]

export const ENVIRONMENTAL_BREAKDOWN = [
  { label: 'Food waste diverted', tonnes: 89.2, pct: 28.6 },
  { label: 'Goods redistributed', tonnes: 42.8, pct: 13.7 },
  { label: 'Materials upcycled', tonnes: 28.1, pct: 9.0 },
  { label: 'Packaging recycled', tonnes: 152.3, pct: 48.7 },
]

export const ECONOMIC_BREAKDOWN = [
  { label: 'Disposal savings', value: 59 },
  { label: 'Material recovery value', value: 39 },
  { label: 'Tax benefits', value: 2 },
]

export const MONTHLY_TRENDS = [
  { month: "Jul '25", events: 2, generated: 18.4, diverted: 7.9, rate: 42.9 },
  { month: "Aug '25", events: 3, generated: 31.2, diverted: 14.1, rate: 45.2 },
  { month: "Sep '25", events: 5, generated: 62.8, diverted: 30.5, rate: 48.6 },
  { month: "Oct '25", events: 6, generated: 78.4, diverted: 41.2, rate: 52.6 },
  { month: "Nov '25", events: 4, generated: 42.1, diverted: 23.7, rate: 56.3 },
  { month: "Dec '25", events: 5, generated: 55.6, diverted: 33.4, rate: 60.1 },
  { month: "Jan '26", events: 3, generated: 28.9, diverted: 17.6, rate: 60.9 },
  { month: "Feb '26", events: 2, generated: 15.3, diverted: 9.5, rate: 62.1 },
  { month: "Mar '26", events: 4, generated: 38.7, diverted: 24.8, rate: 64.1 },
  { month: "Apr '26", events: 5, generated: 45.2, diverted: 30.1, rate: 66.6 },
  { month: "May '26", events: 4, generated: 36.4, diverted: 25.0, rate: 68.7 },
  { month: "Jun '26", events: 4, generated: 34.6, diverted: 24.6, rate: 71.1 },
]

export const STREAM_PERFORMANCE = [
  { id: 'A', name: 'A — Food', volume: '89.2 t diverted / 118.4 t generated', rate: 75.3, topRecipient: 'Food Bank SG (62%)', trend: '↑ Improving', color: '#22C55E' },
  { id: 'B', name: 'B — Goodies', volume: '42.8 t / 51.2 t', rate: 83.6, topRecipient: 'Big at Heart (38%)', trend: '↑ Stable-high', color: '#3B82F6' },
  { id: 'C', name: 'C — Materials', volume: '28.1 t / 46.8 t', rate: 60.0, topRecipient: 'Temasek Poly (29%)', trend: '↑ Growing', color: '#F59E0B' },
  { id: 'D', name: 'D — Packaging', volume: '152.3 t / 271.2 t', rate: 56.2, topRecipient: 'Asia Recycling (71%)', trend: '↑ Improving', color: '#14B8A6' },
]

export const TOP_EVENTS = [
  { rank: 1, name: 'SG Tech Week 2026', date: '5 Aug 25', attendance: 12000, generated: 24.6, diverted: 23.4, rate: 95.1, streamsMatched: '4/4', allMatched: true },
  { rank: 2, name: 'NDP 2025', date: '9 Aug 25', attendance: 27000, generated: 68.4, diverted: 52.1, rate: 76.2, streamsMatched: '4/4', allMatched: true },
  { rank: 3, name: 'Anime Festival Asia', date: '28 Nov 25', attendance: 85000, generated: 42.1, diverted: 31.8, rate: 75.5, streamsMatched: '4/4', allMatched: true },
  { rank: 4, name: 'SWITCH 2025', date: '14 Oct 25', attendance: 15000, generated: 18.9, diverted: 13.8, rate: 73.0, streamsMatched: '3/4', allMatched: false },
  { rank: 5, name: 'Marina Bay Countdown', date: '31 Dec 25', attendance: 40000, generated: 31.4, diverted: 22.1, rate: 70.4, streamsMatched: '4/4', allMatched: true },
  { rank: 6, name: 'Zouk Music Festival', date: '22 Mar 26', attendance: 18000, generated: 15.2, diverted: 10.4, rate: 68.4, streamsMatched: '3/4', allMatched: false },
  { rank: 7, name: 'HSBC SVNS Singapore', date: '5 Apr 26', attendance: 30000, generated: 28.8, diverted: 19.1, rate: 66.3, streamsMatched: '3/4', allMatched: false },
  { rank: 8, name: 'Artbox Singapore', date: '19 May 26', attendance: 60000, generated: 35.4, diverted: 22.7, rate: 64.1, streamsMatched: '3/4', allMatched: false },
  { rank: 9, name: 'F1 Singapore GP 2025', date: '3 Oct 25', attendance: 268000, generated: 98.2, diverted: 58.9, rate: 60.0, streamsMatched: '3/4', allMatched: false },
  { rank: 10, name: 'Coldplay Concert SG', date: '12 Sep 25', attendance: 45000, generated: 38.6, diverted: 21.1, rate: 54.7, streamsMatched: '2/4', allMatched: false },
]

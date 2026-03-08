// Event detail data for /event/:id. getEventDetail(id) returns full event or null.

const NDP_STREAM_A = {
  intro: 'Pre-packaged food surplus from this event is available for collection by registered charities. All donations are protected under the Good Samaritan Food Donation Act 2024.',
  tier1: {
    title: 'Tier 1 — Shelf-Stable Items',
    items: [
      { item: 'Sealed snack packs', qtyOrdered: 5000, estSurplus: '~1,500', status: 'Claimed — Food Bank SG' },
      { item: 'Packaged drinks (canned)', qtyOrdered: 3000, estSurplus: '~900', status: 'Claimed — Food Bank SG' },
      { item: 'Biscuit tins', qtyOrdered: 2000, estSurplus: '~600', status: '200 still available' },
    ],
    collection: { window: '22 Jun 2026, 08:00–18:00 (next day)', location: 'Loading Bay B, Gate 5', note: 'Items have 4+ weeks shelf life remaining' },
    collectors: [{ name: 'Food Bank Singapore', confirmed: '2,800 items', remaining: '200 items available for additional collectors' }],
  },
  tier2: {
    title: 'Tier 2 — Same-Day Perishables',
    items: [
      { item: 'Sealed bento boxes', qtyOrdered: 8000, estSurplus: '~2,400 (30%)', status: '800 unmatched' },
    ],
    collection: { timeSensitive: true, window: 'Real-time alert when event ends. Collector within 2 hours.', location: 'Catering staging area, Level 1', note: 'Bento boxes individually sealed, date-stamped, allergen-labelled. SFA: room temp consumed within 4 hours.' },
    collectors: [{ name: 'Food from the Heart', confirmed: '1,600 boxes', remaining: '800 boxes need a collector' }],
    compliance: ['Good Samaritan Act Protected', 'SFA Guidelines Compliant', 'Halal Certified (where applicable)'],
  },
}

const NDP_STREAM_B = {
  intro: 'Uncollected funpacks, branded merchandise, and promotional items available for redistribution to community organisations.',
  items: [
    { item: 'NDP Funpacks', description: 'Flag, tattoo stickers, LED wristband, snack, drink', total: 25000, uncollected: '~3,750 (15%)', status: 'Fully claimed' },
    { item: 'Branded T-shirts', description: 'Event commemorative tees, assorted sizes', total: 5000, uncollected: '~800', status: '300 available' },
    { item: 'Reusable water bottles', description: 'Branded aluminium, 500ml', total: 2000, uncollected: '~400', status: 'Claimed' },
  ],
  recipients: [
    { org: 'Big at Heart', items: '2,000 funpacks', beneficiaries: 'Migrant worker dormitories', date: '22 Jun, 10:00–14:00' },
    { org: 'Willing Hearts', items: '1,000 funpacks + 400 bottles', beneficiaries: 'Elderly care residents', date: '22 Jun, 10:00–14:00' },
    { org: "Chen Su Lan Methodist Children's Home", items: '750 funpacks + 500 tees', beneficiaries: 'Orphanage', date: '23 Jun, 09:00–12:00' },
    { org: '*Unmatched*', items: '300 t-shirts', beneficiaries: '—', date: 'Available for claim' },
  ],
  logistics: { location: 'Funpack Distribution Centre, Hall 3', window: 'Within 48 hours (22–23 Jun 2026)', note: 'Items boxed and palletised. Collectors arrange own transport.' },
}

const NDP_STREAM_C = {
  intro: 'Custom-printed banners, backdrops, and branded fixtures from this event are available for upcycling and creative reuse. Materials are durable PVC vinyl or fabric — ideal for bags, furniture, art projects, and educational use.',
  materials: [
    { material: 'Vinyl street banners', specs: 'PVC, 1.2m × 3m, full-colour', qty: 48, condition: 'Used once, good', status: 'Available' },
    { material: 'Fabric stage backdrops', specs: 'Polyester, 6m × 3m, custom printed', qty: 12, condition: 'Used once, minor creasing', status: 'Claimed — Temasek Poly' },
    { material: 'Printed hoarding panels', specs: 'Coroplast, 1.2m × 2.4m', qty: 30, condition: 'Used once', status: 'Available' },
    { material: 'Branded entrance arch fabric', specs: 'Polyester stretch, 4m span', qty: 2, condition: 'Good', status: 'Available' },
  ],
  note: 'Truss, staging, and lighting equipment are rented and returned. Only custom-printed materials that would otherwise be discarded are listed.',
  partners: [{ name: 'Temasek Polytechnic (School of Design)', items: '12 fabric backdrops', use: 'Student upcycling: tote bags and pencil cases' }],
  unmatched: '48 vinyl banners, 30 hoarding panels, and 2 arch fabrics still need partners',
  suggestedUses: 'Vinyl banners can be upcycled into: tote bags, backpacks, laptop sleeves, outdoor furniture covers, floor mats, art installations.',
  logistics: { window: '3–5 days post-event (24–26 Jun 2026)', location: 'Loading Dock C, Basement Level', note: 'Materials rolled/folded and labelled. Collector arranges transport.' },
}

const NDP_STREAM_D = {
  intro: 'This event enforces single-material packaging across all food vendors. Post-event packaging waste is a clean, single-resin stream suitable for industrial recycling.',
  materialSpec: {
    approved: 'PET (Polyethylene Terephthalate)',
    resinCode: '#1 PET',
    colour: 'Clear / Transparent preferred',
    minThickness: '0.3mm',
    notPermitted: 'PP, PS, PVC, Styrofoam, mixed plastics, non-recyclable laminates, aluminium-lined packaging',
  },
  vendors: [
    { name: 'Catering Co. A', status: 'PET containers + lids', confirmed: true },
    { name: 'Drinks Vendor B', status: 'PET cups', confirmed: true },
    { name: 'Snack Booth C', status: 'PET clamshells', confirmed: true },
    { name: 'Ice Cream Vendor D', status: 'PET cups', confirmed: true },
    { name: 'Food Stall E', status: 'PET containers', confirmed: true },
    { name: 'Beverage F', status: 'PET bottles', confirmed: true },
    { name: 'Snack G', status: 'PET clamshells', confirmed: true },
    { name: 'Dessert H', status: 'PET cups', confirmed: true },
    { name: 'Main Caterer I', status: 'PET trays + lids', confirmed: true },
    { name: 'Drinks J', status: 'PET cups', confirmed: true },
    { name: 'Snack K', status: 'PET packs', confirmed: true },
    { name: 'Beverage L', status: 'PET bottles', confirmed: true },
  ],
  recycler: { name: 'Asia Recycling Resources Pte Ltd', neaLicense: 'Class A General Waste Collector', volume: '3,200 kg', minThreshold: '500 kg', rebate: '~$0.12/kg clean PET', collection: 'Post-event, 22 Jun 2026', note: 'Bins collected from vendor zones. No sorting by attendees required.' },
  whyMatters: "Singapore's plastic recycling rate is just 5%. By standardising to single resin, this event's packaging becomes industrially recyclable — diverted from Semakau Landfill.",
}

const NDP_PERSONNEL = {
  intro: 'Trained volunteers are essential to ensure waste streams are properly separated and collected. All volunteers receive a briefing and event-day meal.',
  roles: [
    { role: 'Exit Collection Volunteer', desc: 'Stand at stadium exits after event. Collect unwanted funpacks and surplus from attendees. Direct to Stream B collection point.', timing: 'Event end → +1.5 hours (22:00–23:30)', slots: '8 of 12 filled', status: '4 slots open' },
    { role: 'Food Redistribution Runner', desc: "Transport Tier 2 bento boxes from catering staging to charity vehicles. Time-critical — SFA's 4-hour window.", timing: 'Event end → +2 hours (22:00–00:00)', slots: '6 of 8 filled', status: '2 slots open' },
    { role: 'Bin Zone Monitor', desc: 'Monitor recycling bin zones during event. Guide attendees to correct bins. Ensure no PET contamination.', timing: 'During event (17:00–22:00)', slots: '10 of 10 filled', status: 'Full' },
    { role: 'Materials Packing Crew', desc: 'Next-day. Roll, fold, label, palletise vinyl banners and backdrops for upcycling partner collection.', timing: '22 Jun, 09:00–13:00', slots: '2 of 6 filled', status: '4 slots open' },
    { role: 'Loading Bay Coordinator', desc: 'Direct collection vehicles at loading bays. Check off items against manifest. Confirm collections on app.', timing: '22 Jun, 08:00–18:00', slots: '2 of 4 filled', status: '2 slots open' },
  ],
  benefits: ['Event-day meal provided', 'Volunteer certificate issued', 'CCA / VIA hours credited (students)', 'Free event entry for pre-event volunteers (where applicable)'],
}

export const EVENT_DETAILS = {
  1: {
    id: 1,
    name: 'NDP 2026 Preview Show',
    venue: 'Singapore National Stadium',
    date: '21 June 2026',
    time: '18:00 – 22:00',
    attendance: 25000,
    imageUrl: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80',
    matchingPct: 62,
    streamsMatched: '3 of 4',
    stats: { waste: 48.2, diversion: 29.9, co2: 22.1, savings: 2631 },
    neaCompliance: ['Waste Management Plan: Submitted', 'RSA Reporting: Auto-filed'],
    contact: { organiser: 'NDP Committee', lead: 'Sarah Tan', contact: 'waste@ndp2026.sg / +65 9XXX XXXX' },
    streamA: { ...NDP_STREAM_A, status: 'partial', statusLabel: 'Partially matched' },
    streamB: { ...NDP_STREAM_B, status: 'matched', statusLabel: 'Fully matched' },
    streamC: { ...NDP_STREAM_C, status: 'partial', statusLabel: 'Partially matched' },
    streamD: { ...NDP_STREAM_D, status: 'matched', statusLabel: 'Fully matched' },
    personnel: { ...NDP_PERSONNEL, slotsFilled: 28, slotsTotal: 40 },
  },
  2: {
    id: 2,
    name: 'Coldplay: Music of the Spheres Tour SG',
    venue: 'National Stadium',
    date: '15 July 2026',
    time: '19:00 – 23:00',
    attendance: 45000,
    imageUrl: 'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=800&q=80',
    matchingPct: 28,
    streamsMatched: '1 of 4',
    stats: { waste: 72, diversion: 18, co2: 12, savings: 1584 },
    neaCompliance: ['Waste Management Plan: Submitted', 'RSA Reporting: Pending post-event'],
    contact: { organiser: 'Live Nation', lead: 'James Lim', contact: 'sustainability@livenation.sg' },
    streamA: {
      intro: 'Pre-packaged food surplus available for charity collection.',
      tier1: { title: 'Tier 1', items: [{ item: 'Sealed snacks', qtyOrdered: 2000, estSurplus: '~600', status: 'Unmatched' }, { item: 'Packaged drinks', qtyOrdered: 4000, estSurplus: '~1,200', status: 'Unmatched' }], collection: {}, collectors: [] },
      tier2: { title: 'Tier 2', items: [{ item: 'Bento boxes', qtyOrdered: 6000, estSurplus: '~1,800', status: 'Unmatched' }], collection: {}, collectors: [], compliance: [] },
      status: 'none',
      statusLabel: 'Needs partners',
    },
    streamB: {
      intro: 'Uncollected merchandise and goodies.',
      items: [
        { item: 'Branded tote bags', description: 'Event merchandise', total: 5000, uncollected: '~3,000', status: '2,000 claimed by Willing Hearts' },
        { item: 'Glow sticks', description: 'Not redistributable', total: 3000, uncollected: '3,000', status: 'Recycle only' },
      ],
      recipients: [],
      logistics: {},
      status: 'partial',
      statusLabel: 'Partially matched',
    },
    streamC: {
      intro: 'Band branding materials for upcycling.',
      materials: [
        { material: 'Vinyl banners', specs: 'Band branding', qty: 32, condition: 'Good', status: 'Available' },
        { material: 'Stage backdrops', specs: '6m × 12m', qty: 8, condition: 'Good', status: 'Available' },
      ],
      note: '',
      partners: [],
      unmatched: 'All materials need partners',
      suggestedUses: '',
      logistics: {},
      status: 'none',
      statusLabel: 'Needs partners',
    },
    streamD: {
      intro: 'Single-material packaging.',
      materialSpec: { approved: 'PET', resinCode: '#1', colour: 'Clear', minThickness: '0.3mm', notPermitted: 'Mixed plastics' },
      vendors: Array(8).fill(null).map((_, i) => ({ name: `Vendor ${i + 1}`, status: 'PET', confirmed: true })),
      recycler: { name: 'Gee Hoe Seng', neaLicense: 'Class A', volume: '5,100 kg', minThreshold: '500 kg', rebate: '', collection: 'Post-event', note: '' },
      whyMatters: '',
      status: 'matched',
      statusLabel: 'Contract confirmed',
    },
    personnel: {
      intro: 'Volunteers needed for bin monitoring and collection.',
      roles: [
        { role: 'Bin Zone Monitor', desc: 'Guide attendees to correct bins.', timing: 'During event', slots: '2 of 30 filled', status: '28 slots open' },
        { role: 'Exit Collector', desc: 'Collect items at exits.', timing: 'Event end', slots: '1 of 15 filled', status: '14 slots open' },
        { role: 'Food Runner', desc: 'Move surplus food to collection.', timing: 'Event end', slots: '2 of 10 filled', status: '8 slots open' },
        { role: 'Loading Crew', desc: 'Next-day packing.', timing: '16 Jul', slots: '3 of 5 filled', status: '2 slots open' },
      ],
      benefits: ['Event-day meal', 'Certificate', 'VIA hours'],
      slotsFilled: 8,
      slotsTotal: 60,
    },
  },
  3: {
    id: 3,
    name: 'Singapore Tech Week 2026',
    venue: 'Marina Bay Sands Expo & Convention Centre',
    date: '5 August 2026',
    time: '09:00 – 18:00',
    attendance: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    matchingPct: 100,
    streamsMatched: '4 of 4',
    stats: { waste: 38, diversion: 32, co2: 18, savings: 2816 },
    neaCompliance: ['Waste Management Plan: Submitted', 'RSA Reporting: Auto-filed'],
    contact: { organiser: 'Tech Week Committee', lead: 'Michelle Wong', contact: 'sustainability@techweek.sg' },
    streamA: { ...NDP_STREAM_A, status: 'matched', statusLabel: 'Fully matched' },
    streamB: { intro: 'Goodie bags fully claimed.', items: [], recipients: [{ org: '4 organisations', items: '10,000 goodie bags', beneficiaries: 'Various', date: '6–7 Aug' }], logistics: {}, status: 'matched', statusLabel: 'Fully matched' },
    streamC: { intro: 'Materials claimed by ITE and NP.', materials: [], partners: [{ name: 'ITE College East', items: 'Booth panels', use: 'Design department' }, { name: 'Nanyang Polytechnic', items: '60 banners', use: 'Student projects' }], status: 'matched', statusLabel: 'Fully matched' },
    streamD: { intro: 'Compostable bioplastic. Composting partner: Eco-Wiz.', materialSpec: { approved: 'Compostable bioplastic' }, vendors: [], recycler: { name: 'Eco-Wiz', neaLicense: 'Composting', volume: '2.5 tonnes', collection: 'Post-event' }, status: 'matched', statusLabel: 'Fully matched' },
    personnel: { intro: 'All roles filled.', roles: [], benefits: [], slotsFilled: 35, slotsTotal: 35 },
  },
  4: {
    id: 4,
    name: 'F1 Singapore Grand Prix 2026',
    venue: 'Marina Bay Street Circuit',
    date: '3–5 October 2026',
    time: '18:00 – 00:00 (3 days)',
    attendance: 268000,
    imageUrl: 'https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=800&q=80',
    matchingPct: 35,
    streamsMatched: '1 of 4',
    stats: { waste: 185, diversion: 52, co2: 28, savings: 4576 },
    neaCompliance: ['Waste Management Plan: Submitted', 'RSA Reporting: Pending'],
    contact: { organiser: 'Singapore GP', lead: 'David Koh', contact: 'waste@singaporegp.sg' },
    streamA: { intro: 'Large-scale food surplus across 3 days.', tier1: { items: [{ item: 'Various', qtyOrdered: 22000, estSurplus: '~7,000 matched', status: '7,000 matched, 15,000 need collectors' }], collection: {}, collectors: [] }, tier2: { items: [], collection: {}, collectors: [], compliance: [] }, status: 'partial', statusLabel: 'Partially matched' },
    streamB: { intro: 'Merchandise and goodies.', items: [{ item: 'Merch items', description: 'Various', total: 12000, uncollected: '8,000', status: '4,000 claimed by Big at Heart' }], recipients: [], logistics: {}, status: 'partial', statusLabel: 'Partially matched' },
    streamC: { intro: '200+ banners, 50 stage elements. One partner confirmed.', materials: [], partners: [{ name: 'Temasek Polytechnic', items: 'Fraction of inventory', use: 'Student projects' }], unmatched: 'Most materials need partners', status: 'partial', statusLabel: 'Partially matched' },
    streamD: { intro: 'PET approved. Contract under negotiation.', materialSpec: { approved: 'PET' }, vendors: [], recycler: { name: 'TBC', volume: 'Est. 8,000 kg', collection: 'TBC' }, status: 'partial', statusLabel: 'Under negotiation' },
    personnel: { intro: 'Massive volunteer need across 3 days and circuit zones.', roles: [{ role: 'Bin monitors', desc: 'Multiple zones', timing: '3 days', slots: '15 of 80 filled', status: '65 open' }, { role: 'Exit collectors', desc: 'Circuit exits', timing: 'Each night', slots: '10 of 40 filled', status: '30 open' }, { role: 'Food runners', desc: 'Catering zones', timing: 'Each night', slots: '8 of 25 filled', status: '17 open' }, { role: 'Loading crew', desc: 'Post-event', timing: '6–7 Oct', slots: '12 of 30 filled', status: '18 open' }], benefits: ['Meal', 'Certificate', 'VIA hours'], slotsFilled: 45, slotsTotal: 150 },
  },
}

export function getEventDetail(id) {
  const num = Number(id)
  return EVENT_DETAILS[num] || null
}

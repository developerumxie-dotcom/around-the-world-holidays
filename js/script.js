/* Around the World Holidays — Domestic & International Tour Packages from Raipur
 * Page logic: data lists (edit them to add or remove items), state and button actions.
 * The page markup is in index.html inside <script type="text/html" id="page-template">.
 */

/* ===== SITE SETTINGS — edit these ===== */
var SITE = {
  whatsapp: "919993231590",   // WhatsApp number with country code, digits only
};

/* ===== DATA & LOGIC ===== */
var DESTS = [
  { id: 'Bali', name: 'Bali', region: 'Asia', tag: 'Indonesia', img: 'img/atw_d1.webp', desc: 'Temples, rice terraces, cliff-top sunsets and easy beach days.', best: 'April – October', ideal: 'Honeymoon · Nature' },
  { id: 'Dubai', name: 'Dubai', region: 'Middle East', tag: 'UAE', img: 'img/atw_d2.webp', desc: 'Skyline views, desert safaris, theme parks and shopping.', best: 'November – March', ideal: 'Family · Luxury' },
  { id: 'Thailand', name: 'Thailand', region: 'Asia', tag: 'Southeast Asia', img: 'img/atw_d3.webp', desc: 'Island hopping, street food, temples and lively nights.', best: 'November – February', ideal: 'Beaches · Friends' },
  { id: 'Europe', name: 'Europe', region: 'Europe', tag: 'Multi-country', img: 'img/atw_d4.webp', desc: 'Alpine towns, art, history and scenic rail journeys.', best: 'April – June, Sept – Oct', ideal: 'Honeymoon · Culture' },
  { id: 'Singapore', name: 'Singapore', region: 'Asia', tag: 'Asia', img: 'img/atw_d5.webp', desc: 'Gardens, theme parks, food courts and a spotless city.', best: 'Year-round', ideal: 'Family · City' }
];
var PKGS = [
  { id: 'himachal', name: 'Himachal Escape', kind: 'Domestic', dur: '5N / 6D', style: 'Family friendly', dest: 'Himachal', img: 'img/atw_p1.webp', desc: 'Snow peaks, pine valleys and cosy mountain stays.' },
  { id: 'greece', name: 'Greece Exploration', kind: 'International', dur: '6N / 7D', style: 'Scenic & leisure', dest: 'Greece', img: 'img/atw_p2.webp', desc: 'White-washed villages, island sunsets and Aegean blues.' },
  { id: 'japan', name: 'Japan Discovery', kind: 'International', dur: '6N / 7D', style: 'Culture & nature', dest: 'Japan', img: 'img/atw_p3.webp', desc: 'Mt Fuji views, temples, bullet trains and blossoms.' }
];
var MONTHS = ['Flexible', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var EXPS = [
  { label: 'Nature & Adventure', icon: 'M3 20h18L14 8l-3 5-2-3zM14 8l2-4 2 4' },
  { label: 'Spiritual Journeys', icon: 'M12 20c-4 0-8-3-8-8 3 0 5 1 6 3 0-4 1-7 2-9 1 2 2 5 2 9 1-2 3-3 6-3 0 5-4 8-8 8z' },
  { label: 'Family Holidays', icon: 'M6 7h12v13H6zM9 7V4h6v3M6 12h12' },
  { label: 'Honeymoon Escapes', icon: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z' },
  { label: 'Cultural Tours', icon: 'M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10h20L12 3z' },
  { label: 'Cruise Holidays', icon: 'M2 20c2 1 4 1 6 0s4-1 6 0 4 1 6 0M4 17l-1-5h18l-2 5M6 12V7h12v5M12 7V3' }
];
var BUDGETS = ['Under ₹50,000', '₹50,000 – ₹1 lakh', '₹1 – 2 lakh', '₹2 lakh+'];
var STAYS = ['3★ Comfort', '4★ Premium', '5★ Luxury'];
var WDESTS = ['Bali', 'Dubai', 'Thailand', 'Europe', 'Singapore', 'Himachal', 'Greece', 'Japan'];
var FAQS = [
  { q: 'How do I start planning a trip?', a: 'Use the custom itinerary builder above or tap Enquire on any package — your details reach our travel expert on WhatsApp and we take it from there.' },
  { q: 'Can I change the package to suit my family?', a: 'Yes — every package can be adjusted for dates, hotels, activities and the number of travellers.' },
  { q: 'Where is your office?', a: 'Shop No. 506, 3rd Floor, SLT Water Front, Opp. Marine Drive, Telibandha, Raipur – 492001. Call 99932 31590 or 96852 53546.' }
];
var WSTEPS = ['Destination', 'Dates & duration', 'Travellers & style', 'Budget & stays', 'Review & send'];
var STATS = [
  { fixed: '2017', label: 'Planning trips since', icon: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4' },
  { fixed: 'Flights', label: 'Domestic & international', icon: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2 3.4 7.5 9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3z' },
  { fixed: 'Hotels', label: 'Handpicked stays', icon: 'M2 20V6M2 13h20v7M22 20v-4a3 3 0 0 0-3-3h-9v-4' },
  { fixed: 'Custom', label: 'Itineraries for every traveller', icon: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' }
];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      menu: false, tab: 'pkg', sDest: 'Anywhere', sMonth: 'Flexible', trav: 2, fFrom: 'Raipur (RPR)', fTo: '', fDate: '', hCity: '', hIn: '', hOut: '',
      region: 'All', wish: [], pkgTab: 'All', matched: null, exps: [],
      step: 0, wDest: null, wOther: '', wMonth: 'Flexible', wNights: 5, wAdults: 2, wKids: 0, budget: null, stay: '4★ Premium',
      modal: null, eMonth: 'Flexible', c: 0, faq: 0
    };
  }
  componentDidMount() {
    var t0 = Date.now();
    this.iv = setInterval(() => { var c = Math.min(1, (Date.now() - t0) / 1600); this.setState({ c: 1 - Math.pow(1 - c, 3) }); if (c >= 1) clearInterval(this.iv); }, 40);
  }
  componentWillUnmount() { clearInterval(this.iv); }
  wa(text) {
    var n = String(this.props.whatsapp ?? '91XXXXXXXXXX').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  }
  renderVals() {
    var s = this.state;
    var set = (k) => (e) => this.setState({ [k]: e.target.value });
    var fmt = (d) => d ? new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'flexible';
    var travLabel = s.trav + (s.trav === 1 ? ' Adult' : ' Adults');
    var destOptions = ['Anywhere'].concat(WDESTS);
    // search
    var searchHref = '#packages', searchTarget = '_self', searchLabel = 'Explore', runSearch = () => {};
    if (s.tab === 'pkg') {
      var hit = PKGS.find((p) => p.dest === s.sDest);
      if (s.sDest === 'Anywhere' || hit) { searchHref = '#packages'; runSearch = () => this.setState({ matched: hit ? hit.id : null, pkgTab: 'All' }); }
      else { searchHref = '#custom'; runSearch = () => this.setState({ wDest: s.sDest, wMonth: s.sMonth, wAdults: s.trav, step: 1 }); }
      searchLabel = 'Explore Packages';
    } else if (s.tab === 'flight') {
      searchTarget = '_blank'; searchLabel = 'Get Fares';
      searchHref = this.wa('Hi Around the World Holidays! Please share flight fares:\n• From: ' + (s.fFrom || '-') + '\n• To: ' + (s.fTo || '-') + '\n• Date: ' + fmt(s.fDate) + '\n• Travellers: ' + s.trav);
    } else {
      searchTarget = '_blank'; searchLabel = 'Find Stays';
      searchHref = this.wa('Hi Around the World Holidays! Please suggest hotels:\n• Where: ' + (s.hCity || '-') + '\n• Check-in: ' + fmt(s.hIn) + '\n• Check-out: ' + fmt(s.hOut) + '\n• Guests: ' + s.trav);
    }
    var TABS = [
      { id: 'pkg', label: 'Packages', icon: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2 3.4 7.5 9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3z' },
      { id: 'flight', label: 'Flights', icon: 'M2 22h20M6.4 17.5 2.5 13.6l2-1 3 1.5 3-3-6-4 2-1.5 8 2 3.5-3.5a2 2 0 0 1 3 3L17 11l2 8-1.5 2-4-6-3 3 1.5 3-1 2z' },
      { id: 'hotel', label: 'Hotels', icon: 'M2 20V6M2 13h20v7M22 20v-4a3 3 0 0 0-3-3h-9v-4' }
    ];
    var regions = ['All', 'Asia', 'Middle East', 'Europe'];
    var dShown = s.region === 'All' ? DESTS : DESTS.filter((d) => d.region === s.region);
    var togWish = (id) => () => this.setState((st) => ({ wish: st.wish.indexOf(id) > -1 ? st.wish.filter((x) => x !== id) : st.wish.concat([id]) }));
    var pShown = s.pkgTab === 'All' ? PKGS : PKGS.filter((p) => p.kind === s.pkgTab);
    var togExp = (l) => () => this.setState((st) => ({ exps: st.exps.indexOf(l) > -1 ? st.exps.filter((x) => x !== l) : st.exps.concat([l]) }));
    var exps = EXPS.map((e) => { var on = s.exps.indexOf(e.label) > -1; return { ...e, on: on, cls: on ? 'on' : '', pick: togExp(e.label) }; });
    // wizard
    var destName = s.wOther.trim() || s.wDest || 'Open to ideas';
    var summary = [
      { k: 'Destination', v: destName },
      { k: 'When', v: s.wMonth + ' · ' + s.wNights + ' nights' },
      { k: 'Travellers', v: s.wAdults + ' adult' + (s.wAdults > 1 ? 's' : '') + (s.wKids ? ', ' + s.wKids + ' child' + (s.wKids > 1 ? 'ren' : '') : '') },
      { k: 'Style', v: s.exps.length ? s.exps.join(', ') : 'Open' },
      { k: 'Budget / person', v: s.budget || 'Flexible' },
      { k: 'Stays', v: s.stay }
    ];
    var itinMsg = 'Hi Around the World Holidays! Please plan a custom trip for me:\n' + summary.map((r) => '• ' + r.k + ': ' + r.v).join('\n');
    var stepTo = (i) => () => this.setState({ step: i });
    // modal
    var m = null;
    if (s.modal) {
      if (s.modal.type === 'dest') {
        var d = DESTS.find((x) => x.id === s.modal.id);
        m = { eyebrow: d.region + ' · ' + d.tag, title: d.name, img: d.img, desc: d.desc, k1: 'Best time', v1: d.best, k2: 'Ideal for', v2: d.ideal, ref: d.name };
      } else {
        var p = PKGS.find((x) => x.id === s.modal.id);
        m = { eyebrow: p.kind + ' package', title: p.name, img: p.img, desc: p.desc, k1: 'Duration', v1: p.dur, k2: 'Best for', v2: p.style, ref: p.name + ' (' + p.dur + ')', dest: p.dest };
      }
    }
    var wishNames = s.wish.join(', ');
    var cnt = (st) => st.dec ? (st.target * s.c).toFixed(st.dec) : Math.round(st.target * s.c).toLocaleString('en-IN');
    return {
      menuOpen: s.menu, toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      waGeneral: this.wa('Hi Around the World Holidays! I would like help planning a trip.'),
      wishCount: s.wish.length, heartFill: s.wish.length ? '#1A6FD1' : 'none', hasWish: s.wish.length > 0, wishList: wishNames,
      waWishlist: this.wa(s.wish.length ? 'Hi Around the World Holidays! I am interested in: ' + wishNames + '. Please share package ideas.' : 'Hi Around the World Holidays! I would like holiday ideas.'),
      tabs: TABS.map((t) => ({ ...t, on: s.tab === t.id, cls: s.tab === t.id ? 'on' : '', pick: () => this.setState({ tab: t.id }) })),
      tabPkg: s.tab === 'pkg', tabFlight: s.tab === 'flight', tabHotel: s.tab === 'hotel',
      destOptions: destOptions, months: MONTHS,
      sDest: s.sDest, sMonth: s.sMonth, setSDest: set('sDest'), setSMonth: set('sMonth'),
      fFrom: s.fFrom, fTo: s.fTo, fDate: s.fDate, setFFrom: set('fFrom'), setFTo: set('fTo'), setFDate: set('fDate'),
      hCity: s.hCity, hIn: s.hIn, hOut: s.hOut, setHCity: set('hCity'), setHIn: set('hIn'), setHOut: set('hOut'),
      trav: s.trav, travLabel: travLabel,
      incT: () => this.setState({ trav: Math.min(30, s.trav + 1) }), decT: () => this.setState({ trav: Math.max(1, s.trav - 1) }),
      searchHref: searchHref, searchTarget: searchTarget, searchLabel: searchLabel, runSearch: runSearch,
      regions: regions.map((r) => ({ label: r, on: s.region === r, cls: s.region === r ? 'on' : '', pick: () => this.setState({ region: r }) })),
      dests: dShown.map((d) => { var saved = s.wish.indexOf(d.id) > -1; return { ...d, saved: saved, hcls: saved ? 'on' : '', fill: saved ? '#0B2E5E' : 'none', toggle: togWish(d.id), open: () => this.setState({ modal: { type: 'dest', id: d.id }, eMonth: 'Flexible' }) }; }),
      pkgTabs: ['All', 'Domestic', 'International'].map((t) => ({ label: t, on: s.pkgTab === t, bg: s.pkgTab === t ? '#F8C21B' : 'transparent', fg: s.pkgTab === t ? '#0B2E5E' : '#fff', pick: () => this.setState({ pkgTab: t }) })),
      pkgs: pShown.map((p) => ({ ...p, match: s.matched === p.id, cls: s.matched === p.id ? 'match' : '', enquire: () => this.setState({ modal: { type: 'pkg', id: p.id }, eMonth: s.sMonth }) })),
      exps: exps,
      wsteps: WSTEPS.map((l, i) => ({ n: i + 1, label: l, cls: s.step === i ? 'on' : (i < s.step ? 'done' : ''), current: s.step === i ? 'step' : 'false', go: stepTo(i) })),
      wPct: Math.round((s.step + 1) / WSTEPS.length * 100) + '%',
      w0: s.step === 0, w1: s.step === 1, w2: s.step === 2, w3: s.step === 3, w4: s.step === 4,
      wDests: WDESTS.map((d) => ({ label: d, on: s.wDest === d, cls: s.wDest === d ? 'on' : '', pick: () => this.setState({ wDest: s.wDest === d ? null : d, wOther: '' }) })),
      wOther: s.wOther, setWOther: (e) => this.setState({ wOther: e.target.value }),
      wMonth: s.wMonth, setWMonth: set('wMonth'),
      wNights: s.wNights, incN: () => this.setState({ wNights: Math.min(30, s.wNights + 1) }), decN: () => this.setState({ wNights: Math.max(1, s.wNights - 1) }),
      wAdults: s.wAdults, incA: () => this.setState({ wAdults: Math.min(30, s.wAdults + 1) }), decA: () => this.setState({ wAdults: Math.max(1, s.wAdults - 1) }),
      wKids: s.wKids, incC: () => this.setState({ wKids: Math.min(10, s.wKids + 1) }), decC: () => this.setState({ wKids: Math.max(0, s.wKids - 1) }),
      budgets: BUDGETS.map((b) => ({ label: b, on: s.budget === b, cls: s.budget === b ? 'on' : '', pick: () => this.setState({ budget: s.budget === b ? null : b }) })),
      stays: STAYS.map((h) => ({ label: h, on: s.stay === h, cls: s.stay === h ? 'on' : '', pick: () => this.setState({ stay: h }) })),
      summary: summary, waItin: this.wa(itinMsg),
      back: () => this.setState({ step: Math.max(0, s.step - 1) }), atStart: s.step === 0, backOpacity: s.step === 0 ? '.4' : '1',
      next: () => this.setState({ step: Math.min(WSTEPS.length - 1, s.step + 1) }), notLast: s.step < WSTEPS.length - 1,
      nextLabel: s.step === WSTEPS.length - 2 ? 'Review trip' : 'Next',
      stats: STATS.map((st) => ({ ...st, val: st.fixed || (cnt(st) + st.suffix) })),
      modalOpen: !!m, m: m || { title: '', img: '', desc: '', eyebrow: '', k1: '', v1: '', k2: '', v2: '' },
      closeModal: () => this.setState({ modal: null }), stop: (e) => e.stopPropagation(),
      eMonth: s.eMonth, setEMonth: set('eMonth'),
      waModal: m ? this.wa('Hi Around the World Holidays! I am interested in ' + m.ref + '.\n• Month: ' + s.eMonth + '\n• Travellers: ' + s.trav) : '#',
      faqs: FAQS.map((f, i) => ({ ...f, open: s.faq === i, cls: s.faq === i ? 'on' : '', toggle: () => this.setState({ faq: s.faq === i ? -1 : i }) })),
      planHere: () => this.setState({ modal: null, wDest: m ? (m.dest || m.title) : s.wDest, wOther: '', wMonth: s.eMonth, wAdults: s.trav, step: 1 })
    };
  }
}

/* ===== START THE PAGE ===== */
DC.mount(Component, SITE);

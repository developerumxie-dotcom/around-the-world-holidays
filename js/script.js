/* Around the World Holidays — Raipur
 * Page logic: data lists (edit them to add or remove items), state and button actions.
 * The page markup is in index.html inside <script type="text/html" id="page-template">.
 */

/* ===== SITE SETTINGS — edit these ===== */
var SITE = {
  whatsapp: "919993231590",   // WhatsApp number with country code, digits only
  phone1: "99932 31590",
  phone2: "96852 53546",
  address: "Shop No. 506, 3rd Floor, SLT Water Front, Opp. Marine Drive, Telibandha, Raipur – 492001",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Around+the+World+Holidays+SLT+Water+Front+Telibandha+Raipur"
};

/* ===== DATA (edit freely) ===== */
// Hero background slides
var SLIDES = [
  { img: 'img/hero_solo.webp', eyebrow: 'Explore · Discover · Experience', title: 'The world is yours to', accent: 'discover.' },
  { img: 'img/intl_dubai.webp', eyebrow: 'International holidays', title: 'Europe, Bali, Dubai', accent: '& beyond.' },
  { img: 'img/hero_fuji_solo.webp', eyebrow: 'Solo & scenic journeys', title: 'Japan, cherry blossoms', accent: '& beyond.' },
  { img: 'img/dom_himachal.webp', eyebrow: 'Domestic holidays', title: 'Himalayan escapes,', accent: 'closer than you think.' },
  { img: 'img/hero_couple.webp', eyebrow: 'Honeymoons & getaways', title: 'Trips made for', accent: 'two.' },
  { img: 'img/hero_world.webp', eyebrow: 'Islands & coastlines', title: 'Sun-kissed shores', accent: '& clear waters.' }
];
// Big menu tiles on the home screen
var TILES = [
  { label: 'About Us', href: '#about', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8' },
  { label: 'Domestic Tour', href: '#domestic', icon: 'M3 21h18M5 21V11l7-6 7 6v10M9 21v-5h6v5M12 5V2M10 3h4' },
  { label: 'International Tour', href: '#international', icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20' },
  { label: 'Group Tour', href: '#group', icon: 'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20v-1a5 5 0 0 1 10 0v1M12 20v-1a5 5 0 0 1 10 0v1' },
  { label: 'Seasonal Specials', href: '#specials', icon: 'M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2zM5 3v4M3 5h4M19 17v4M17 19h4' },
  { label: 'Services', href: '#services', icon: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2 3.4 7.5 9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3z' },
  { label: 'Awards', href: '#awards', icon: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3' },
  { label: 'Contact Us', href: '#contact', icon: 'M4 4h16v16H4zM4 7l8 6 8-6' }
];
var DOMESTIC = [
  { id: 'himachal', name: 'Himachal Pradesh', tag: 'Snow peaks & pine valleys', img: 'img/dom_himachal-sm.webp', best: 'March – June, Dec – Feb for snow', ideal: 'Family · Honeymoon' },
  { id: 'kashmir', name: 'Kashmir', tag: 'Lakes, meadows & shikaras', img: 'img/dom_kashmir-sm.webp', best: 'March – October', ideal: 'Honeymoon · Family' },
  { id: 'kerala', name: 'Kerala', tag: 'Backwaters & tea hills', img: 'img/dom_kerala.webp', best: 'September – March', ideal: 'Family · Honeymoon' },
  { id: 'goa', name: 'Goa', tag: 'Beaches & sunsets', img: 'img/dom_goa.webp', best: 'November – February', ideal: 'Friends · Couples' },
  { id: 'rajasthan', name: 'Rajasthan', tag: 'Forts, palaces & dunes', img: 'img/dom_rajasthan.webp', best: 'October – March', ideal: 'Culture · Family' },
  { id: 'andaman', name: 'Andaman', tag: 'Islands & clear water', img: 'img/dom_andaman.webp', best: 'October – May', ideal: 'Honeymoon · Beaches' }
];
var INTERNATIONAL = [
  { id: 'bali', name: 'Bali', region: 'Asia', tag: 'Temples & rice terraces', img: 'img/intl_bali-sm.webp', best: 'April – October', ideal: 'Honeymoon · Nature' },
  { id: 'dubai', name: 'Dubai', region: 'Middle East', tag: 'Skylines & desert safaris', img: 'img/intl_dubai-sm.webp', best: 'November – March', ideal: 'Family · Luxury' },
  { id: 'thailand', name: 'Thailand', region: 'Asia', tag: 'Islands & street food', img: 'img/intl_thailand.webp', best: 'November – February', ideal: 'Beaches · Friends' },
  { id: 'europe', name: 'Europe', region: 'Europe', tag: 'Alpine towns & old cities', img: 'img/intl_europe-sm.webp', best: 'April – June, Sept – Oct', ideal: 'Honeymoon · Culture' },
  { id: 'singapore', name: 'Singapore', region: 'Asia', tag: 'Gardens & theme parks', img: 'img/intl_singapore.webp', best: 'Year-round', ideal: 'Family · City' },
  { id: 'greece', name: 'Greece', region: 'Europe', tag: 'Islands & Aegean blues', img: 'img/intl_greece.webp', best: 'May – October', ideal: 'Couples · Scenic' },
  { id: 'japan', name: 'Japan', region: 'Asia', tag: 'Mt Fuji, temples & blossoms', img: 'img/intl_japan.webp', best: 'March – May, Oct – Nov', ideal: 'Culture · Nature' }
];
var SPECIALS = [
  { id: 'summer', name: 'Summer Hill Escapes', tag: 'Beat the heat in the mountains', img: 'img/spl_summer.webp', months: 'April – June' },
  { id: 'diwali', name: 'Diwali Holidays', tag: 'Festive breaks with family', img: 'img/spl_diwali.webp', months: 'October – November' },
  { id: 'winter', name: 'Winter & New Year', tag: 'Snow, stars and celebrations', img: 'img/spl_winter.webp', months: 'December – January' },
  { id: 'honeymoon', name: 'Honeymoon Season', tag: 'Beaches, islands & hills for two', img: 'img/spl_honeymoon.webp', months: 'November – March' }
];
var REASONS = [
  { title: 'Packages built around you', sub: 'Every tour is customised for your dates, hotels, budget and pace.', icon: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' },
  { title: 'One team, start to finish', sub: 'Flights, stays, transfers and sightseeing handled by one team you can call.', icon: 'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3' },
  { title: 'Trusted by groups', sub: 'Dealer, corporate and family group trips, with trophies and mementos to show.', icon: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3' }
];
var SERVICES = [
  { title: 'Holiday Packages', sub: 'Domestic & international tours', icon: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' },
  { title: 'Flight Bookings', sub: 'Domestic & international fares', icon: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2 3.4 7.5 9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3z' },
  { title: 'Hotel Bookings', sub: 'Handpicked stays', icon: 'M2 20V6M2 13h20v7M22 20v-4a3 3 0 0 0-3-3h-9v-4' },
  { title: 'Group & Corporate Tours', sub: 'Dealer, incentive & family groups', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8' },
  { title: 'Custom Itineraries', sub: 'Day-by-day plans for you', icon: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4' }
];
var AWARDS = [
  { img: 'img/award_mauritius.webp', title: 'Magical Mauritius 2018–19', from: 'Magic Paints', note: 'Trophy presented to Around the World Holidays, Raipur' },
  { img: 'img/award_uttarakhand.webp', title: 'Uttarakhand Dealers Trip 2019', from: 'Magic Paints · Magic Colour Planet', note: 'Thank-you plaque' },
  { img: 'img/award_bandhavgarh.webp', title: 'Bandhavgarh Family Tour', from: 'KAPCO · Chhattisgarh Paints & Colours Mfg. Assn.', note: 'Memento, December 2017' },
  { img: 'img/award_tourism_fair.webp', title: 'Travel & Tourism Fair 2022', from: 'Ambuja Mall, Raipur', note: 'Participant, 10–11 September 2022' },
  { img: 'img/award_mats.webp', title: 'IT Uddhyamita 2018', from: 'MATS University · Tech MATS', note: '28 April 2018' },
  { img: 'img/award_aju.webp', title: 'From Prospects to Pioneers', from: 'Arka Jain University, Jharkhand', note: 'Memento' }
];
var TEAM = [
  { img: 'img/team_group1.webp', cap: 'Team Around the World Holidays' },
  { img: 'img/team_desk1.webp', cap: 'Holiday planning desk' },
  { img: 'img/team_desk2.webp', cap: 'Bookings desk' },
  { img: 'img/team_group2.webp', cap: 'At our Telibandha office' }
];
var MONTHS = ['Flexible', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var EXPS = ['Nature & Adventure', 'Spiritual Journeys', 'Family Holidays', 'Honeymoon', 'Cultural Tours', 'Cruise'];
var BUDGETS = ['Under ₹50,000', '₹50,000 – ₹1 lakh', '₹1 – 2 lakh', '₹2 lakh+'];
var STAYS = ['3★ Comfort', '4★ Premium', '5★ Luxury'];
var WSTEPS = ['Destination', 'Dates & duration', 'Travellers & style', 'Budget & stays', 'Review & send'];
var FAQS = [
  { q: 'How do I start planning a trip?', a: 'Send a quick enquiry, tap Enquire on any tour, or build a custom itinerary. Your details reach our team on WhatsApp and we take it from there.' },
  { q: 'Do you organise group and corporate tours?', a: 'Yes. We plan dealer and incentive trips, association tours and family groups, with travel, stays and sightseeing coordinated for the whole group.' },
  { q: 'Can a package be changed to suit my family?', a: 'Yes. Every tour can be adjusted for dates, hotels, activities and the number of travellers.' },
  { q: 'Where is your office?', a: 'Shop No. 506, 3rd Floor, SLT Water Front, Opp. Marine Drive, Telibandha, Raipur – 492001. Call 99932 31590 or 96852 53546.' }
];

/* ===== LOGIC ===== */
var ALL_DESTS = DOMESTIC.map(function (d) { return d.name; }).concat(INTERNATIONAL.map(function (d) { return d.name; }));

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      menu: false, slide: 0,
      qName: '', qPhone: '', qDest: 'Not decided', qMonth: 'Flexible', trav: 2,
      fName: '', fPhone: '', fMsg: '',
      region: 'All', modal: null, eMonth: 'Flexible', lb: -1, faq: 0,
      step: 0, wDest: null, wOther: '', wMonth: 'Flexible', wNights: 5, wAdults: 2, wKids: 0, exps: [], budget: null, stay: '4★ Premium'
    };
  }
  componentDidMount() { this.startTimer(); }
  componentWillUnmount() { clearInterval(this.timer); }
  startTimer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.setState((s) => ({ slide: (s.slide + 1) % SLIDES.length })), 5500);
  }
  goSlide(i) { this.setState({ slide: (i + SLIDES.length) % SLIDES.length }); this.startTimer(); }
  wa(text) {
    var n = String(this.props.whatsapp || '').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  }
  renderVals() {
    var s = this.state, P = this.props;
    var set = (k) => (e) => this.setState({ [k]: e.target.value });
    var hi = 'Hi Around the World Holidays! ';
    var enquiry = hi + 'I would like a holiday quote.\n• Name: ' + (s.qName || '-') + '\n• Phone: ' + (s.qPhone || '-') + '\n• Destination: ' + s.qDest + '\n• Month: ' + s.qMonth + '\n• Travellers: ' + s.trav;
    var reach = hi + (s.fMsg || 'I would like a quote.') + '\n• Name: ' + (s.fName || '-') + '\n• Phone: ' + (s.fPhone || '-');
    var openDest = (kind, d) => () => this.setState({ modal: { kind: kind, id: d.id }, eMonth: 'Flexible', menu: false });
    var m = null;
    if (s.modal) {
      var list = s.modal.kind === 'dom' ? DOMESTIC : s.modal.kind === 'int' ? INTERNATIONAL : SPECIALS;
      var d = list.find((x) => x.id === s.modal.id);
      if (s.modal.kind === 'spl') m = { eyebrow: 'Seasonal special', title: d.name, img: d.img, desc: d.tag + '. Planned around your dates and budget.', k1: 'Season', v1: d.months, k2: 'Planned for', v2: 'Families, couples & groups', ref: d.name };
      else m = { eyebrow: s.modal.kind === 'dom' ? 'Domestic tour' : 'International tour · ' + d.region, title: d.name, img: d.img, desc: d.tag + '. Fully customisable for your dates, hotels and budget.', k1: 'Best time', v1: d.best, k2: 'Ideal for', v2: d.ideal, ref: d.name };
    }
    var summary = [
      { k: 'Destination', v: s.wOther.trim() || s.wDest || 'Open to ideas' },
      { k: 'When', v: s.wMonth + ' · ' + s.wNights + ' nights' },
      { k: 'Travellers', v: s.wAdults + ' adult' + (s.wAdults > 1 ? 's' : '') + (s.wKids ? ', ' + s.wKids + ' child' + (s.wKids > 1 ? 'ren' : '') : '') },
      { k: 'Style', v: s.exps.length ? s.exps.join(', ') : 'Open' },
      { k: 'Budget / person', v: s.budget || 'Flexible' },
      { k: 'Stays', v: s.stay }
    ];
    var togExp = (l) => () => this.setState((st) => ({ exps: st.exps.indexOf(l) > -1 ? st.exps.filter((x) => x !== l) : st.exps.concat([l]) }));
    var regions = ['All', 'Asia', 'Middle East', 'Europe'];
    var ints = s.region === 'All' ? INTERNATIONAL : INTERNATIONAL.filter((d) => d.region === s.region);
    var lbOpen = s.lb > -1;
    var cur = SLIDES[s.slide];
    return {
      phone1: P.phone1, phone2: P.phone2, address: P.address, mapUrl: P.mapUrl,
      tel1: 'tel:+91' + String(P.phone1).replace(/\D/g, ''), tel2: 'tel:+91' + String(P.phone2).replace(/\D/g, ''),
      menuOpen: s.menu, toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      waGeneral: this.wa(hi + 'I would like help planning a trip.'),
      waGroup: this.wa(hi + 'I would like to plan a group / corporate tour.\n• Group size: \n• Destination: \n• Dates: '),
      slides: SLIDES.map((sl, i) => ({ ...sl, sm: sl.img.replace('.webp', '-sm.webp'), cls: s.slide === i ? 'on' : '', n: i + 1, go: () => this.goSlide(i) })),
      cur: cur, prevSlide: () => this.goSlide(s.slide - 1), nextSlide: () => this.goSlide(s.slide + 1),
      tiles: TILES,
      qName: s.qName, qPhone: s.qPhone, qDest: s.qDest, qMonth: s.qMonth, trav: s.trav,
      setQName: set('qName'), setQPhone: set('qPhone'), setQDest: set('qDest'), setQMonth: set('qMonth'),
      destOptions: ['Not decided'].concat(ALL_DESTS).concat(['Somewhere else']), months: MONTHS,
      incT: () => this.setState({ trav: Math.min(60, s.trav + 1) }), decT: () => this.setState({ trav: Math.max(1, s.trav - 1) }),
      waEnquiry: this.wa(enquiry),
      fName: s.fName, fPhone: s.fPhone, fMsg: s.fMsg, setFName: set('fName'), setFPhone: set('fPhone'), setFMsg: set('fMsg'),
      waReach: this.wa(reach),
      domestic: DOMESTIC.map((d) => ({ ...d, open: openDest('dom', d), wa: this.wa(hi + 'I am interested in a ' + d.name + ' tour.') })),
      regions: regions.map((r) => ({ label: r, cls: s.region === r ? 'on' : '', on: s.region === r, pick: () => this.setState({ region: r }) })),
      international: ints.map((d) => ({ ...d, open: openDest('int', d), wa: this.wa(hi + 'I am interested in a ' + d.name + ' tour.') })),
      allInternational: INTERNATIONAL.map((d) => ({ ...d, open: openDest('int', d) })),
      specials: SPECIALS.map((d) => ({ ...d, open: openDest('spl', d) })),
      reasons: REASONS,
      services: SERVICES.map((sv) => ({ ...sv, wa: this.wa(hi + 'I would like to know about ' + sv.title + '.') })),
      awards: AWARDS.map((a, i) => ({ ...a, open: () => this.setState({ lb: i }) })),
      lbOpen: lbOpen, lbItem: lbOpen ? AWARDS[s.lb] : AWARDS[0], lbCount: (s.lb + 1) + ' / ' + AWARDS.length,
      lbPrev: () => this.setState({ lb: (s.lb + AWARDS.length - 1) % AWARDS.length }), lbNext: () => this.setState({ lb: (s.lb + 1) % AWARDS.length }),
      closeLb: () => this.setState({ lb: -1 }),
      teamMain: TEAM[0], teamRest: TEAM.slice(1),
      modalOpen: !!m, m: m || { title: '', img: '', desc: '', eyebrow: '', k1: '', v1: '', k2: '', v2: '' },
      closeModal: () => this.setState({ modal: null }), stop: (e) => e.stopPropagation(),
      eMonth: s.eMonth, setEMonth: set('eMonth'),
      waModal: m ? this.wa(hi + 'I am interested in ' + m.ref + '.\n• Month: ' + s.eMonth + '\n• Travellers: ' + s.trav) : '#',
      planHere: () => this.setState({ modal: null, wDest: m ? m.title : s.wDest, wOther: '', wMonth: s.eMonth, wAdults: s.trav, step: 1 }),
      wsteps: WSTEPS.map((l, i) => ({ n: i + 1, label: l, cls: s.step === i ? 'on' : (i < s.step ? 'done' : ''), current: s.step === i ? 'step' : 'false', go: () => this.setState({ step: i }) })),
      barCls: 's' + (s.step + 1),
      w0: s.step === 0, w1: s.step === 1, w2: s.step === 2, w3: s.step === 3, w4: s.step === 4,
      wDests: ALL_DESTS.map((d) => ({ label: d, cls: s.wDest === d ? 'on' : '', on: s.wDest === d, pick: () => this.setState({ wDest: s.wDest === d ? null : d, wOther: '' }) })),
      wOther: s.wOther, setWOther: set('wOther'), wMonth: s.wMonth, setWMonth: set('wMonth'),
      wNights: s.wNights, incN: () => this.setState({ wNights: Math.min(30, s.wNights + 1) }), decN: () => this.setState({ wNights: Math.max(1, s.wNights - 1) }),
      wAdults: s.wAdults, incA: () => this.setState({ wAdults: Math.min(60, s.wAdults + 1) }), decA: () => this.setState({ wAdults: Math.max(1, s.wAdults - 1) }),
      wKids: s.wKids, incC: () => this.setState({ wKids: Math.min(20, s.wKids + 1) }), decC: () => this.setState({ wKids: Math.max(0, s.wKids - 1) }),
      exps: EXPS.map((l) => ({ label: l, cls: s.exps.indexOf(l) > -1 ? 'on' : '', on: s.exps.indexOf(l) > -1, pick: togExp(l) })),
      budgets: BUDGETS.map((b) => ({ label: b, cls: s.budget === b ? 'on' : '', on: s.budget === b, pick: () => this.setState({ budget: s.budget === b ? null : b }) })),
      stays: STAYS.map((h) => ({ label: h, cls: s.stay === h ? 'on' : '', on: s.stay === h, pick: () => this.setState({ stay: h }) })),
      summary: summary, waItin: this.wa(hi + 'Please plan a custom trip for me:\n' + summary.map((r) => '• ' + r.k + ': ' + r.v).join('\n')),
      back: () => this.setState({ step: Math.max(0, s.step - 1) }), atStart: s.step === 0,
      next: () => this.setState({ step: Math.min(WSTEPS.length - 1, s.step + 1) }), notLast: s.step < WSTEPS.length - 1,
      nextLabel: s.step === WSTEPS.length - 2 ? 'Review trip' : 'Next',
      faqs: FAQS.map((f, i) => ({ ...f, open: s.faq === i, cls: s.faq === i ? 'on' : '', toggle: () => this.setState({ faq: s.faq === i ? -1 : i }) }))
    };
  }
}

/* ===== START THE PAGE ===== */
DC.mount(Component, SITE);

import { useState, useEffect, useRef } from "react";

// ── DESIGN TOKENS ────────────────────────────────────────────────
const C = {
  bg: "#050A14",
  surface: "#0C1526",
  surface2: "#111E35",
  surface3: "#172440",
  green: "#00C853",
  greenDim: "rgba(0,200,83,0.12)",
  greenMid: "rgba(0,200,83,0.3)",
  gold: "#FFB300",
  goldDim: "rgba(255,179,0,0.12)",
  red: "#FF3D57",
  blue: "#2979FF",
  text: "#E8EDF5",
  muted: "#6B7FA3",
  border: "rgba(255,255,255,0.07)",
  border2: "rgba(255,255,255,0.12)",
  momo: "#FFCC00",
  airtel: "#E02020",
  card: "#0C1526",
};

// ── GLOBAL CSS ────────────────────────────────────────────────────
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Cabinet+Grotesk:wght@400;500;700;800&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;}
  body{font-family:'DM Sans',sans-serif;background:${C.bg};color:${C.text};-webkit-font-smoothing:antialiased;overflow-x:hidden;}

  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:${C.bg};}
  ::-webkit-scrollbar-thumb{background:${C.green};border-radius:2px;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:none;}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  @keyframes shimmer{0%{background-position:-400% center;}100%{background-position:400% center;}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.4;}}
  @keyframes spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
  @keyframes slideUp{from{transform:translateY(100%);opacity:0;}to{transform:translateY(0);opacity:1;}}
  @keyframes slideDrawer{from{transform:translateX(100%);}to{transform:translateX(0);}}
  @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(0,200,83,0.3);}50%{box-shadow:0 0 40px rgba(0,200,83,0.6);}}
  @keyframes countUp{from{opacity:0;transform:scale(0.8);}to{opacity:1;transform:scale(1);}}
  @keyframes marquee{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}

  .fade-up{animation:fadeUp 0.5s ease forwards;}
  .fade-in{animation:fadeIn 0.3s ease forwards;}

  /* BUTTONS */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:600;border-radius:8px;transition:all 0.2s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation;text-decoration:none;}
  .btn-green{background:${C.green};color:#000;padding:13px 28px;font-size:14px;letter-spacing:0.3px;}
  .btn-green:active,.btn-green:hover{filter:brightness(1.1);transform:translateY(-1px);}
  .btn-gold{background:${C.gold};color:#000;padding:13px 28px;font-size:14px;font-weight:700;}
  .btn-gold:active,.btn-gold:hover{filter:brightness(1.1);transform:translateY(-1px);}
  .btn-ghost{background:transparent;color:${C.text};border:1px solid ${C.border2};padding:12px 24px;font-size:14px;}
  .btn-ghost:hover{border-color:${C.green};color:${C.green};}
  .btn-red{background:${C.red};color:#fff;padding:13px 28px;font-size:14px;}
  .btn-red:hover{filter:brightness(1.1);}
  .btn-sm{padding:9px 18px;font-size:12px;border-radius:6px;}
  .btn-lg{padding:16px 36px;font-size:15px;border-radius:10px;}
  .btn-full{width:100%;}

  /* CARDS */
  .card{background:${C.surface};border:1px solid ${C.border};border-radius:14px;transition:all 0.25s ease;}
  .card-hover:hover{border-color:${C.greenMid};transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,0,0,0.4);}

  /* FORMS */
  input,textarea,select{width:100%;padding:12px 16px;background:${C.surface2};border:1px solid ${C.border};border-radius:8px;font-family:'DM Sans',sans-serif;font-size:15px;color:${C.text};outline:none;transition:border-color 0.2s;-webkit-appearance:none;}
  input:focus,textarea:focus,select:focus{border-color:${C.green};}
  input::placeholder,textarea::placeholder{color:${C.muted};}
  label{font-size:12px;font-weight:600;color:${C.muted};margin-bottom:6px;display:block;text-transform:uppercase;letter-spacing:0.8px;}
  select option{background:${C.surface2};}

  /* BADGES */
  .badge{display:inline-flex;align-items:center;padding:4px 10px;border-radius:100px;font-size:11px;font-weight:700;letter-spacing:0.5px;}
  .badge-green{background:${C.greenDim};color:${C.green};border:1px solid ${C.greenMid};}
  .badge-gold{background:${C.goldDim};color:${C.gold};border:1px solid rgba(255,179,0,0.3);}
  .badge-red{background:rgba(255,61,87,0.12);color:${C.red};border:1px solid rgba(255,61,87,0.3);}
  .badge-blue{background:rgba(41,121,255,0.12);color:${C.blue};border:1px solid rgba(41,121,255,0.3);}

  /* NAV */
  .nav-link{background:none;border:none;color:${C.muted};font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;cursor:pointer;padding:6px 0;transition:color 0.2s;-webkit-tap-highlight-color:transparent;}
  .nav-link:hover,.nav-link.active{color:${C.text};}

  /* BOTTOM NAV */
  .bottom-nav{display:none;position:fixed;bottom:0;left:0;right:0;z-index:800;background:${C.surface};border-top:1px solid ${C.border};height:64px;}
  .bottom-nav-inner{display:flex;height:100%;}
  .bnav-btn{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:none;background:none;color:${C.muted};font-family:'DM Sans',sans-serif;font-size:10px;font-weight:500;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color 0.2s;}
  .bnav-btn.active{color:${C.green};}
  .bnav-btn svg{width:20px;height:20px;}

  /* DRAWER */
  .drawer-overlay{display:none;position:fixed;inset:0;z-index:700;background:rgba(0,0,0,0.7);animation:fadeIn 0.2s ease;}
  .drawer{position:fixed;top:0;right:0;bottom:0;z-index:710;width:min(320px,88vw);background:${C.surface};padding:72px 24px 40px;display:flex;flex-direction:column;gap:6px;box-shadow:-12px 0 60px rgba(0,0,0,0.5);animation:slideDrawer 0.3s ease;overflow-y:auto;border-left:1px solid ${C.border};}
  .drawer-link{padding:13px 14px;border-radius:10px;font-size:15px;font-weight:500;color:${C.muted};cursor:pointer;border:none;background:none;text-align:left;font-family:'DM Sans',sans-serif;-webkit-tap-highlight-color:transparent;transition:all 0.15s;width:100%;}
  .drawer-link.active,.drawer-link:hover{background:${C.surface2};color:${C.text};}

  /* TOAST */
  .toast{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:${C.surface2};color:${C.text};border:1px solid ${C.border2};padding:12px 22px;border-radius:10px;font-size:14px;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,0.4);z-index:9999;animation:slideUp 0.3s ease;white-space:nowrap;}

  /* SECTION */
  .section-label{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.green};margin-bottom:10px;}
  .section-title{font-family:'Syne',sans-serif;font-size:clamp(24px,4vw,42px);font-weight:800;line-height:1.1;letter-spacing:-0.02em;}

  /* SHIMMER */
  .shimmer{background:linear-gradient(90deg,${C.green},${C.gold},${C.green});background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 4s linear infinite;}

  /* LIVE DOT */
  .live-dot{width:8px;height:8px;border-radius:50%;background:${C.red};animation:pulse 1.5s infinite;}

  /* SCROLLBAR HIDE */
  .scroll-x{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;}
  .scroll-x::-webkit-scrollbar{display:none;}

  /* RESPONSIVE */
  @media(max-width:768px){
    .bottom-nav{display:flex;}
    .desktop-nav{display:none!important;}
    .hamburger{display:flex!important;}
    .page-body{padding-bottom:72px;}
    .hide-mobile{display:none!important;}
    .section-pad{padding:56px 20px!important;}
    .dash-sidebar{display:none!important;}
    .dash-tabs{display:flex!important;}
    .dash-content{padding:72px 16px 16px!important;}
    .ticket-layout{grid-template-columns:1fr!important;}
    .ticket-summary{position:static!important;}
    .hero-btns{flex-direction:column!important;}
    .hero-btns .btn{width:100%!important;}
    .stats-row{grid-template-columns:1fr 1fr!important;}
    .venue-detail-grid{grid-template-columns:1fr!important;}
  }
  @media(max-width:480px){
    .pricing-grid{grid-template-columns:1fr!important;}
    .step-labels{display:none!important;}
  }
`;

// ── DATA ─────────────────────────────────────────────────────────
const EVENTS = [
  { id:1,  title:"Kigali Tech Summit 2026",        cat:"Conference",   date:"Apr 15, 2026", time:"09:00 AM", venue:"Kigali Convention Centre", city:"Kigali", price:25000, image:"🏛️", color:"#00C853", tickets:450,  cap:500,  hot:true,  desc:"East Africa's biggest tech gathering. Speakers from Google, MTN, and 50+ leading startups across the continent.", tags:["Technology","Business","Networking"] },
  { id:2,  title:"Giants of Africa Basketball",    cat:"Sports",       date:"May 3, 2026",  time:"07:00 PM", venue:"BK Arena",                  city:"Kigali", price:15000, image:"🏀", color:"#2979FF", tickets:1200, cap:2000, hot:true,  desc:"Witness the next generation of African basketball stars. A Masai Ujiri event bringing the best talent together.", tags:["Sports","Basketball","Live"] },
  { id:3,  title:"Rwanda Fashion Week 2026",       cat:"Fashion",      date:"May 20, 2026", time:"06:00 PM", venue:"Radisson Blu Hotel",         city:"Kigali", price:35000, image:"✨", color:"#E040FB", tickets:180,  cap:200,  hot:true,  desc:"Celebrating African fashion with acclaimed designers from Lagos, Nairobi, and Kigali on one iconic runway.", tags:["Fashion","Culture","Arts"] },
  { id:4,  title:"CHOGM Side Events 2026",         cat:"Government",   date:"Jun 10, 2026", time:"10:00 AM", venue:"Kigali Serena Hotel",        city:"Kigali", price:0,     image:"🌍", color:"#FF6D00", tickets:800,  cap:1000, hot:false, desc:"Official side events for the Commonwealth Heads of Government Meeting 2026. Open to accredited participants.", tags:["Government","Diplomacy","Free"] },
  { id:5,  title:"Amahoro Wedding Expo",            cat:"Wedding",      date:"Jun 28, 2026", time:"10:00 AM", venue:"Amahoro Stadium",            city:"Kigali", price:5000,  image:"💍", color:"#FF4081", tickets:650,  cap:800,  hot:false, desc:"Rwanda's biggest wedding planning expo. 100+ vendors, live demos, and exclusive deals for couples.", tags:["Wedding","Lifestyle","Expo"] },
  { id:6,  title:"Kigali Jazz Festival",           cat:"Music",        date:"Jul 5, 2026",  time:"05:00 PM", venue:"Nyandungu Eco Park",         city:"Kigali", price:20000, image:"🎷", color:"#00BCD4", tickets:350,  cap:600,  hot:true,  desc:"Three nights of world-class jazz under the stars. Headliners from across Africa and the diaspora.", tags:["Music","Jazz","Outdoor"] },
  { id:7,  title:"East Africa Gaming Expo",        cat:"Gaming",       date:"Jul 12, 2026", time:"11:00 AM", venue:"Kigali Convention Centre",   city:"Kigali", price:10000, image:"🎮", color:"#7C4DFF", tickets:200,  cap:800,  hot:false, desc:"The region's premier gaming expo. Esports tournaments, developer panels, and exclusive game previews.", tags:["Gaming","Tech","Youth"] },
  { id:8,  title:"Rwanda Marathone 2026",          cat:"Sports",       date:"Aug 2, 2026",  time:"06:00 AM", venue:"Amahoro Stadium",            city:"Kigali", price:8000,  image:"🏃", color:"#FF6D00", tickets:3000, cap:5000, hot:true,  desc:"Run through the heart of Kigali. Full marathon, half marathon, and 10K options for all levels.", tags:["Sports","Running","Community"] },
  { id:9,  title:"Afro Beats Night",               cat:"Music",        date:"Aug 15, 2026", time:"08:00 PM", venue:"BK Arena",                   city:"Kigali", price:30000, image:"🎵", color:"#FF4081", tickets:2800, cap:4000, hot:true,  desc:"The biggest Afrobeats night in East Africa. Multiple headlining acts, VIP tables and an unforgettable night.", tags:["Music","Afrobeats","Nightlife"] },
  { id:10, title:"StartHub Rwanda Summit",         cat:"Business",     date:"Sep 5, 2026",  time:"08:00 AM", venue:"Kigali Innovation City",     city:"Kigali", price:15000, image:"🚀", color:"#00C853", tickets:400,  cap:600,  hot:false, desc:"Rwanda's top startup and investment summit. Pitches, panels, investor matchmaking and networking.", tags:["Business","Startup","Investment"] },
  { id:11, title:"Comedy Night Kigali",            cat:"Comedy",       date:"Sep 19, 2026", time:"07:30 PM", venue:"Kigali Serena Hotel",        city:"Kigali", price:12000, image:"😂", color:"#FFB300", tickets:180,  cap:250,  hot:false, desc:"A night of non-stop laughs from East Africa's most beloved comedians. Dinner & show package available.", tags:["Comedy","Entertainment","Dining"] },
  { id:12, title:"Kigali Food & Wine Festival",   cat:"Food",         date:"Oct 3, 2026",  time:"12:00 PM", venue:"Nyandungu Eco Park",         city:"Kigali", price:18000, image:"🍷", color:"#D32F2F", tickets:500,  cap:1200, hot:false, desc:"Three days of the finest food and wine. 80+ vendors, cooking demos, wine tastings, and live music.", tags:["Food","Wine","Lifestyle"] },
];

const VENUES = [
  { id:1, name:"Kigali Convention Centre",   loc:"KG 2 Roundabout",   cap:2600,  price:5000000, rating:4.9, reviews:124, img:"🏛️", tags:["Conferences","Galas","Exhibitions"], amenities:["Full AV","4G Wi-Fi","Catering","Parking","AC","Breakout Rooms"], desc:"Kigali's premier convention facility. State-of-the-art AV, multiple halls, and world-class hospitality." },
  { id:2, name:"BK Arena",                   loc:"Gacuriro",           cap:10000, price:8000000, rating:4.8, reviews:87,  img:"🏟️", tags:["Sports","Concerts","Mega Events"],  amenities:["Jumbotron","VIP Lounges","Food Court","Full Security","Media Center"], desc:"The crown jewel of Rwandan sports and entertainment. Host to BAL, concerts, and major international events." },
  { id:3, name:"Radisson Blu Hotel",         loc:"KG 2 Ave",           cap:800,   price:3500000, rating:4.7, reviews:203, img:"🏨", tags:["Corporate","Weddings","Dinners"],   amenities:["AV System","Wi-Fi","Full Catering","Valet","Pool","Business Center"], desc:"Five-star elegance in the heart of Kigali. Perfect for corporate dinners, weddings, and executive events." },
  { id:4, name:"Kigali Serena Hotel",        loc:"KN 3 Ave",           cap:600,   price:3000000, rating:4.8, reviews:176, img:"🌟", tags:["Conferences","Weddings","Retreats"], amenities:["Conference Tech","Wi-Fi","Catering","Spa","Gym","Gardens"], desc:"Iconic luxury property with lush gardens and award-winning event spaces." },
  { id:5, name:"Nyandungu Eco Park",         loc:"Gasabo District",    cap:3000,  price:1500000, rating:4.6, reviews:52,  img:"🌿", tags:["Festivals","Outdoor","Cultural"],   amenities:["Outdoor Stage","Ample Parking","Security","Green Space","Natural Ambiance"], desc:"Kigali's breathtaking eco-park. The perfect backdrop for festivals, outdoor concerts, and cultural events." },
  { id:6, name:"Amahoro National Stadium",   loc:"Remera",             cap:26000, price:10000000,rating:4.5, reviews:68,  img:"⚽", tags:["Sports","Concerts","Mega Events"],  amenities:["Full AV","Security","Large Parking","Media Center","VIP Suites"], desc:"Rwanda's iconic national stadium. Hosting everything from AFCON qualifiers to record-breaking concerts." },
];

const CATS = ["All","Conference","Music","Sports","Fashion","Business","Food","Comedy","Gaming","Wedding","Government"];
const VTAGS = ["All","Conferences","Sports","Weddings","Concerts","Outdoor","Corporate"];
const fmt = n => n?.toLocaleString() ?? "0";
const fmtRWF = n => n === 0 ? "FREE" : `RWF ${fmt(n)}`;
const pct = (t,c) => Math.round((t/c)*100);
const stars = r => "★".repeat(Math.floor(r))+(r%1?"½":"");

// ── FEE ENGINE ────────────────────────────────────────────────────
const EH_FEE_RATE = 0.025; // 2.5% default

const calcFeesWithRate = (gross, rate) => {
  const ehFee = Math.round(gross * rate);
  return { gross, ehFee, net: gross - ehFee };
};
const calcFees = (gross) => calcFeesWithRate(gross, EH_FEE_RATE);

// ── SHARED NEGOTIATION STORE ──────────────────────────────────────
// In production this would be a backend. Here we use a module-level
// object so both organiser and admin dashboards share the same state.
const NEG_STORE = {
  listeners: [],
  data: [
    {
      id: 1,
      orgName:     "Ireme Cloud Ltd.",
      orgEmail:    "contact@iremecloud.com",
      eventName:   "Kigali Tech Summit 2026",
      eventGross:  11250000,
      currentRate: 2.5,
      requestedRate: 1.5,
      reason:      "Large-scale government-adjacent conference with 500+ attendees. We expect repeat business across 3 events this year.",
      status:      "pending",   // pending | accepted | rejected | countered | organiser-review
      counterRate: null,
      counterNote: null,
      messages: [
        { from:"organiser", text:"We'd like to request a reduced platform fee for our annual Tech Summit. Given the event scale and our long-term partnership, 1.5% would be more appropriate.", time:"Apr 14, 09:22" },
      ],
      createdAt: "Apr 14, 2026",
    },
    {
      id: 2,
      orgName:     "Kigali Events Co.",
      orgEmail:    "info@kigalievents.rw",
      eventName:   "Giants of Africa Basketball",
      eventGross:  7500000,
      currentRate: 2.5,
      requestedRate: 2.0,
      reason:      "High-profile international sports event. Media coverage will drive significant new users to the EventHub platform.",
      status:      "countered",
      counterRate: 2.2,
      counterNote: "We can offer 2.2% given the marketing value. This is our best rate for sports events.",
      messages: [
        { from:"organiser", text:"Requesting 2.0% fee for the Giants of Africa event. This event brings major international visibility.", time:"Apr 10, 14:05" },
        { from:"admin",     text:"We appreciate the proposal. We can offer 2.2% — this reflects the marketing benefit while covering our operational costs. Please review.", time:"Apr 11, 09:30" },
      ],
      createdAt: "Apr 10, 2026",
    },
  ],
  get() { return this.data; },
  add(item) { this.data = [item, ...this.data]; this._notify(); },
  update(id, changes) { this.data = this.data.map(n => n.id===id ? {...n,...changes} : n); this._notify(); },
  subscribe(fn) { this.listeners.push(fn); return () => { this.listeners = this.listeners.filter(l=>l!==fn); }; },
  _notify() { this.listeners.forEach(fn => fn()); },
};

// ── ORGANISER ACCOUNT STORE ───────────────────────────────────────
// Stores registered organiser accounts (in production: a real database)
const ORG_STORE = {
  listeners: [],
  accounts: [
    { name:"Ireme Cloud Ltd.", email:"organiser@ireme.rw", password:"ireme2026", org:"Ireme Cloud Ltd.", plan:"Professional", joined:"Jan 2026" },
  ],
  get()            { return this.accounts; },
  find(email)      { return this.accounts.find(a => a.email.toLowerCase()===email.toLowerCase()); },
  add(account)     { this.accounts.push(account); this._notify(); },
  exists(email)    { return !!this.find(email); },
  subscribe(fn)    { this.listeners.push(fn); return () => { this.listeners = this.listeners.filter(l=>l!==fn); }; },
  _notify()        { this.listeners.forEach(fn => fn()); },
};

// ── STORE HOOKS ───────────────────────────────────────────────────
function useNegotiations() {
  const [negs, setNegs] = useState(() => NEG_STORE.get());
  useEffect(() => {
    const unsub = NEG_STORE.subscribe(() => setNegs([...NEG_STORE.get()]));
    return unsub;
  }, []);
  return negs;
}

function useOrgAccounts() {
  const [accounts, setAccounts] = useState(() => ORG_STORE.get());
  useEffect(() => {
    const unsub = ORG_STORE.subscribe(() => setAccounts([...ORG_STORE.get()]));
    return unsub;
  }, []);
  return accounts;
}

// Sample financial data
const FIN = {
  thisMonth:  calcFees(8615000),
  lastMonth:  calcFees(7100000),
  ytd:        calcFees(24600000),
  pending:    calcFees(1230000),
  byEvent: [
    { name:"Kigali Tech Summit 2026",     gross:11250000, tickets:450 },
    { name:"Giants of Africa Basketball", gross:7500000,  tickets:1200 },
    { name:"Kigali Jazz Festival",        gross:4200000,  tickets:350 },
    { name:"Amahoro Wedding Expo",        gross:1650000,  tickets:650 },
  ].map(e => ({ ...e, ...calcFees(e.gross) })),
  payouts: [
    { date:"Apr 1, 2026",  gross:4200000, method:"MTN MoMo",     status:"Paid" },
    { date:"Apr 15, 2026", gross:3900000, method:"Bank Transfer", status:"Paid" },
    { date:"May 1, 2026",  gross:1230000, method:"MTN MoMo",     status:"Pending" },
  ].map(p => ({ ...p, ...calcFees(p.gross) })),
};

// ── ICONS ────────────────────────────────────────────────────────
const I = {
  home:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  search:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  events:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  venues:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  ticket:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/></svg>,
  dash:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  star:    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  heart:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  share:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  chevron: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  map:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  clock:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  users:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  trending:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  check:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  plus:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  filter:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  qr:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="3" y="3" width="2" height="2" fill="currentColor"/><rect x="14" y="3" width="2" height="2" fill="currentColor"/><rect x="3" y="14" width="2" height="2" fill="currentColor"/><line x1="14" y1="14" x2="21" y2="21"/><line x1="14" y1="21" x2="14" y2="14"/><line x1="21" y1="14" x2="21" y2="14"/></svg>,
  download:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  logout:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
};

// ── NAV ──────────────────────────────────────────────────────────
function Nav({ page, setPage, searchOpen, setSearchOpen, portalMode, onSwitchPortal }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive:true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = id => { setPage(id); setDrawer(false); };
  const links = [
    { id:"home", label:"Home" }, { id:"events", label:"Events" },
    { id:"venues", label:"Venues" }, { id:"dashboard", label:"My Dashboard" },
  ];
  return (
    <>
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:700, background: scrolled ? "rgba(5,10,20,0.96)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${C.border}` : "none", transition:"all 0.3s ease", padding:"0 clamp(20px,5vw,60px)" }}>
        <div style={{ maxWidth:1400, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
          {/* Logo */}
          <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", flexShrink:0 }} onClick={() => go("home")}>
            <div style={{ width:36, height:36, background:`linear-gradient(135deg,${C.green},#00E676)`, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontFamily:"Syne, sans-serif", fontWeight:800, color:"#000" }}>E</div>
            <div>
              <div style={{ fontFamily:"Syne, sans-serif", fontWeight:800, fontSize:16, color:C.text, lineHeight:1 }}>EventHub</div>
              <div style={{ fontSize:9, color:C.green, fontWeight:700, letterSpacing:2, textTransform:"uppercase" }}>Rwanda</div>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="desktop-nav" style={{ display:"flex", gap:32, alignItems:"center" }}>
            {links.map(l => <button key={l.id} className={`nav-link${page===l.id?" active":""}`} onClick={() => go(l.id)} style={{ color: page===l.id ? C.text : C.muted }}>{l.label}</button>)}
          </div>

          {/* Right actions */}
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            {portalMode === "organiser" && (
              <span style={{ background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:100, padding:"4px 10px", fontSize:11, color:C.green, fontWeight:700 }}>🎪 Organiser</span>
            )}
            <button className="btn btn-ghost btn-sm" style={{ display:"flex", alignItems:"center", gap:6 }} onClick={() => setSearchOpen(true)}>
              <span style={{ width:14, height:14 }}>{I.search}</span>
              <span className="hide-mobile">Search events</span>
            </button>
            <button className="btn btn-green btn-sm hide-mobile" onClick={() => go("dashboard")}>My Dashboard</button>
            <button className="btn btn-ghost btn-sm hide-mobile" style={{ fontSize:11, borderColor:C.border }} onClick={onSwitchPortal}>⇄ Switch</button>
            <button className="hamburger" style={{ display:"none", background:"none", border:"none", cursor:"pointer", padding:8, color:C.text, WebkitTapHighlightColor:"transparent" }} onClick={() => setDrawer(true)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer */}
      {drawer && <>
        <div className="drawer-overlay" style={{ display:"block" }} onClick={() => setDrawer(false)} />
        <div className="drawer">
          <button onClick={() => setDrawer(false)} style={{ position:"absolute", top:18, right:18, background:C.surface2, border:"none", borderRadius:8, padding:"7px 8px", cursor:"pointer", color:C.text }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:18, marginBottom:20 }}>EventHub <span style={{ color:C.green }}>Rwanda</span></div>
          {links.map(l => <button key={l.id} className={`drawer-link${page===l.id?" active":""}`} onClick={() => go(l.id)}>{l.label}</button>)}
          <button className="btn btn-green btn-full" style={{ marginTop:16 }} onClick={() => go("dashboard")}>Organise Event</button>
        </div>
      </>}

      {/* Bottom nav */}
      <nav className="bottom-nav">
        <div className="bottom-nav-inner">
          {[
            { id:"home",      label:"Home",    icon:I.home },
            { id:"events",    label:"Discover",icon:I.events },
            { id:"venues",    label:"Venues",  icon:I.venues },
            { id:"dashboard", label:"Manage",  icon:I.dash },
            { id:"tickets",   label:"Tickets", icon:I.ticket },
          ].map(item => <button key={item.id} className={`bnav-btn${page===item.id?" active":""}`} onClick={() => go(item.id)}>{item.icon}<span>{item.label}</span></button>)}
        </div>
      </nav>
    </>
  );
}

// ── SEARCH MODAL ─────────────────────────────────────────────────
function SearchModal({ onClose, setPage, setSelectedEvent }) {
  const [q, setQ] = useState("");
  const ref = useRef();
  useEffect(() => { ref.current?.focus(); }, []);
  const results = q.length > 1 ? EVENTS.filter(e =>
    e.title.toLowerCase().includes(q.toLowerCase()) ||
    e.cat.toLowerCase().includes(q.toLowerCase()) ||
    e.venue.toLowerCase().includes(q.toLowerCase())
  ) : [];
  return (
    <div style={{ position:"fixed", inset:0, zIndex:900, background:"rgba(5,10,20,0.95)", backdropFilter:"blur(20px)", animation:"fadeIn 0.2s ease", display:"flex", flexDirection:"column", padding:"0 clamp(20px,5vw,60px)" }}>
      <div style={{ maxWidth:720, margin:"0 auto", width:"100%", paddingTop:80 }}>
        <div style={{ display:"flex", gap:12, marginBottom:24 }}>
          <div style={{ flex:1, position:"relative" }}>
            <span style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", color:C.muted, width:18, height:18 }}>{I.search}</span>
            <input ref={ref} placeholder="Search events, artists, venues..." value={q} onChange={e => setQ(e.target.value)}
              style={{ paddingLeft:48, fontSize:18, height:56, borderRadius:12 }} />
          </div>
          <button className="btn btn-ghost" onClick={onClose} style={{ fontSize:14 }}>Cancel</button>
        </div>
        {q.length > 1 && (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {results.length === 0 ? (
              <div style={{ textAlign:"center", padding:"40px 0", color:C.muted }}>No events found for "{q}"</div>
            ) : results.map(ev => (
              <div key={ev.id} className="card card-hover" style={{ padding:"16px 20px", display:"flex", gap:16, alignItems:"center", cursor:"pointer" }}
                onClick={() => { setSelectedEvent(ev); setPage("event-detail"); onClose(); }}>
                <div style={{ fontSize:32, flexShrink:0 }}>{ev.image}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, fontSize:15, marginBottom:3 }}>{ev.title}</div>
                  <div style={{ color:C.muted, fontSize:13 }}>📅 {ev.date} · 📍 {ev.venue}</div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontWeight:700, color:C.green, fontSize:14 }}>{fmtRWF(ev.price)}</div>
                  <span className={`badge ${pct(ev.tickets,ev.cap)>80?"badge-red":"badge-green"}`}>{pct(ev.tickets,ev.cap)}% sold</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {q.length === 0 && (
          <div>
            <div style={{ color:C.muted, fontSize:12, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:16 }}>Trending Searches</div>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              {["Giants of Africa","Kigali Jazz","Tech Summit","Rwanda Marathon","Afro Beats"].map(t => (
                <button key={t} className="btn btn-ghost btn-sm" onClick={() => setQ(t)} style={{ fontSize:13 }}>{t}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── HERO MARQUEE ─────────────────────────────────────────────────
function HeroMarquee() {
  const items = ["🏀 Giants of Africa", "🎷 Kigali Jazz Fest", "🏛️ Tech Summit", "💍 Wedding Expo", "🎵 Afro Beats Night", "🏃 Rwanda Marathon", "✨ Fashion Week", "🎮 Gaming Expo"];
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow:"hidden", borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}`, padding:"12px 0", marginBottom:0 }}>
      <div style={{ display:"flex", gap:48, animation:"marquee 30s linear infinite", width:"max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ color:C.muted, fontSize:13, fontWeight:500, whiteSpace:"nowrap", flexShrink:0 }}>{item}</span>
        ))}
      </div>
    </div>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────
// ── HOME PAGE ─────────────────────────────────────────────────────
function Home({ setPage, setSelectedEvent }) {
  const [dateFilter, setDateFilter] = useState("all");
  const [catFilter,  setCatFilter]  = useState("All");
  const hotEvents = EVENTS.filter(e => e.hot);
  const CATS = ["All","Conference","Sports","Music","Fashion","Culture","Food"];
  const filterEvents = () => {
    let evs = EVENTS;
    if (catFilter !== "All") evs = evs.filter(e => e.cat === catFilter);
    return evs.slice(0, 8);
  };
  const upcoming = filterEvents();

  return (
    <div className="page-body">
      {/* HERO */}
      <section style={{ minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center", position:"relative", overflow:"hidden", padding:"120px clamp(20px,5vw,60px) 80px" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${C.border} 1px, transparent 1px), linear-gradient(90deg, ${C.border} 1px, transparent 1px)`, backgroundSize:"60px 60px", opacity:0.4, pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:"20%", left:"60%", width:600, height:600, background:`radial-gradient(circle, ${C.greenDim} 0%, transparent 70%)`, pointerEvents:"none", borderRadius:"50%" }} />
        <div style={{ position:"absolute", top:"50%", left:"10%", width:400, height:400, background:`radial-gradient(circle, rgba(255,179,0,0.06) 0%, transparent 70%)`, pointerEvents:"none", borderRadius:"50%" }} />
        <div style={{ maxWidth:1400, margin:"0 auto", width:"100%", position:"relative", zIndex:1 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:C.surface, border:`1px solid ${C.border2}`, borderRadius:100, padding:"6px 14px", marginBottom:28 }}>
            <div className="live-dot" />
            <span style={{ fontSize:12, fontWeight:600, color:C.muted }}>12 events happening this week in Kigali</span>
          </div>
          <h1 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(40px,7vw,90px)", lineHeight:1.02, letterSpacing:"-0.03em", marginBottom:28, maxWidth:900 }}>
            Rwanda's Home<br />for Live <span className="shimmer">Experiences.</span>
          </h1>
          <p style={{ fontSize:"clamp(15px,2vw,18px)", color:C.muted, maxWidth:560, lineHeight:1.7, marginBottom:40 }}>
            Discover, book, and experience the best events across Rwanda. From the BAL to jazz festivals, weddings to tech summits — all in one place.
          </p>
          <div style={{ display:"flex", gap:12, maxWidth:640, marginBottom:48, flexWrap:"wrap" }}>
            <div style={{ flex:1, position:"relative", minWidth:200 }}>
              <span style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", color:C.muted, width:18, height:18 }}>{I.search}</span>
              <input placeholder="Search events, artists, venues..." style={{ paddingLeft:48, height:52, cursor:"pointer", fontSize:14 }} readOnly onClick={() => {}} />
            </div>
            <button className="btn btn-green" style={{ height:52, padding:"0 28px", fontSize:15 }} onClick={() => setPage("events")}>Find Events</button>
          </div>
          <div className="scroll-x" style={{ display:"flex", gap:10, paddingBottom:4 }}>
            {["🎵 Music","🏀 Sports","💼 Business","🎭 Arts","🍷 Food & Wine","👗 Fashion","🎮 Gaming","💍 Wedding"].map(c => (
              <button key={c} className="btn btn-ghost btn-sm" style={{ whiteSpace:"nowrap", flexShrink:0, fontSize:13 }} onClick={() => setPage("events")}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <HeroMarquee />

      {/* ── LIVE STATS TICKER ── */}
      <section style={{ padding:"32px clamp(20px,5vw,60px)", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:0 }}>
            {[
              { val:"24,000+", label:"Tickets Sold",       icon:"🎟️" },
              { val:"180+",    label:"Events Hosted",      icon:"🎪" },
              { val:"48",      label:"Partner Organisers", icon:"🤝" },
              { val:"12",      label:"Venues Listed",      icon:"🏟️" },
              { val:"RWF 0",   label:"Booking Fees",       icon:"💚" },
            ].map((s, i, arr) => (
              <div key={s.label} style={{ textAlign:"center", padding:"16px 12px", borderRight: i < arr.length-1 ? `1px solid ${C.border}` : "none" }}>
                <div style={{ fontSize:22, marginBottom:4 }}>{s.icon}</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(18px,2vw,26px)", color:C.green, lineHeight:1 }}>{s.val}</div>
                <div style={{ fontSize:11, color:C.muted, marginTop:4, fontWeight:600, textTransform:"uppercase", letterSpacing:0.8 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED EVENTS ── */}
      <section style={{ padding:"80px clamp(20px,5vw,60px)" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:24, flexWrap:"wrap", gap:12 }}>
            <div>
              <div className="section-label">🔥 FEATURED</div>
              <h2 className="section-title">Hot Right Now</h2>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setPage("events")}>Browse all →</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,260px),1fr))", gap:20, marginBottom:60 }}>
            {hotEvents.map(ev => {
              const sold = pct(ev.tickets, ev.cap);
              return (
                <div key={ev.id} className="card card-hover" style={{ overflow:"hidden", cursor:"pointer" }}
                  onClick={() => { setSelectedEvent(ev); setPage("event-detail"); }}>
                  <div style={{ height:160, background:`linear-gradient(135deg,${ev.color}33,${C.surface2})`, display:"flex", alignItems:"center", justifyContent:"center", borderBottom:`1px solid ${C.border}`, position:"relative" }}>
                    <div style={{ fontSize:72, opacity:0.7 }}>{ev.image}</div>
                    <div style={{ position:"absolute", top:10, left:10, display:"flex", gap:6 }}>
                      <span className="badge badge-red">🔥 Hot</span>
                      <span className="badge" style={{ background:`${ev.color}33`, color:ev.color, border:`1px solid ${ev.color}55`, fontSize:10 }}>{ev.cat}</span>
                    </div>
                    {sold > 80 && <div style={{ position:"absolute", top:10, right:10 }}><span className="badge badge-red">Almost Full</span></div>}
                  </div>
                  <div style={{ padding:"16px 18px" }}>
                    <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:6, lineHeight:1.3 }}>{ev.title}</h3>
                    <div style={{ color:C.muted, fontSize:12, marginBottom:4 }}>📅 {ev.date} · {ev.time}</div>
                    <div style={{ color:C.muted, fontSize:12, marginBottom:12 }}>📍 {ev.venue}</div>
                    <div style={{ height:3, background:C.surface3, borderRadius:2, marginBottom:10 }}>
                      <div style={{ height:"100%", width:`${sold}%`, background:sold>80?C.red:C.green, borderRadius:2 }} />
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, color:ev.price===0?C.green:C.text }}>{fmtRWF(ev.price)}</div>
                      <button className="btn btn-green btn-sm" onClick={e=>{e.stopPropagation();setSelectedEvent(ev);setPage("event-detail");}}>Get Tickets</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── DATE FILTER + UPCOMING ── */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:20, flexWrap:"wrap", gap:12 }}>
            <div>
              <div className="section-label">📅 COMING UP</div>
              <h2 className="section-title">Upcoming Events</h2>
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {[["all","All"],["now","Happening Now"],["today","Today"],["weekend","This Weekend"]].map(([val,label]) => (
                <button key={val} onClick={() => setDateFilter(val)}
                  style={{ padding:"8px 16px", borderRadius:100, border:"1px solid", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans,sans-serif", transition:"all 0.2s",
                    borderColor: dateFilter===val ? C.green : C.border,
                    background:  dateFilter===val ? C.green : "transparent",
                    color:       dateFilter===val ? "#000" : C.muted }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category pills */}
          <div className="scroll-x" style={{ display:"flex", gap:8, marginBottom:20, paddingBottom:4 }}>
            {CATS.map(cat => (
              <button key={cat} onClick={() => setCatFilter(cat)}
                style={{ padding:"7px 16px", borderRadius:100, border:"1px solid", whiteSpace:"nowrap", flexShrink:0, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans,sans-serif", transition:"all 0.2s",
                  borderColor: catFilter===cat ? C.blue : C.border,
                  background:  catFilter===cat ? `${C.blue}22` : "transparent",
                  color:       catFilter===cat ? C.blue : C.muted }}>
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {upcoming.map(ev => {
              const sold = pct(ev.tickets, ev.cap);
              const dateParts = ev.date.split(" ");
              return (
                <div key={ev.id} style={{ display:"flex", alignItems:"center", gap:16, padding:"16px 20px", background:C.surface, borderRadius:14, cursor:"pointer", border:`1px solid ${C.border}`, transition:"all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor=C.greenMid}
                  onMouseLeave={e => e.currentTarget.style.borderColor=C.border}
                  onClick={() => { setSelectedEvent(ev); setPage("event-detail"); }}>
                  {/* Date badge */}
                  <div style={{ width:52, height:52, background:C.surface2, border:`1px solid ${C.border}`, borderRadius:12, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <div style={{ fontSize:9, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 }}>{dateParts[1]||""}</div>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:18, lineHeight:1, color:C.text }}>{dateParts[0]||""}</div>
                  </div>
                  <div style={{ fontSize:28, flexShrink:0 }}>{ev.image}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4, flexWrap:"wrap" }}>
                      <span style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15 }}>{ev.title}</span>
                      <span className="badge" style={{ background:`${ev.color}22`, color:ev.color, border:`1px solid ${ev.color}44`, fontSize:10 }}>{ev.cat}</span>
                      {ev.hot && <span className="badge badge-red" style={{ fontSize:10 }}>🔥</span>}
                    </div>
                    <div style={{ color:C.muted, fontSize:12, display:"flex", gap:12, flexWrap:"wrap" }}>
                      <span>⏰ {ev.time}</span>
                      <span>📍 {ev.venue}</span>
                      <span style={{ color:sold>80?C.red:C.muted }}>{fmt(ev.cap-ev.tickets)} tickets left</span>
                    </div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, color:ev.price===0?C.green:C.text }}>{fmtRWF(ev.price)}</div>
                    <button className="btn btn-ghost btn-sm" style={{ marginTop:6, fontSize:11 }}>View →</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED ORGANISERS ── */}
      <section style={{ padding:"80px clamp(20px,5vw,60px)", background:C.surface, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:40 }}>
            <div className="section-label">🎪 TRUSTED ORGANISERS</div>
            <h2 className="section-title">Rwanda's Top Event Organisers</h2>
            <p style={{ color:C.muted, fontSize:14, marginTop:8 }}>Follow your favourites and never miss an event</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,220px),1fr))", gap:16 }}>
            {[
              { name:"Ireme Cloud Ltd.",  events:12, followers:"2.4K", cat:"Tech & Business",  emoji:"💻", color:C.blue },
              { name:"Kigali Events Co.", events:28, followers:"8.1K", cat:"Music & Nightlife", emoji:"🎵", color:"#E040FB" },
              { name:"Rwanda Sports Hub", events:9,  followers:"5.3K", cat:"Sports & Fitness",  emoji:"🏀", color:C.green },
              { name:"Cultural Arts RW",  events:6,  followers:"1.8K", cat:"Arts & Culture",    emoji:"🎭", color:C.gold },
            ].map(org => (
              <div key={org.name} className="card card-hover" style={{ padding:"20px", cursor:"pointer", textAlign:"center" }}>
                <div style={{ width:56, height:56, background:`${org.color}22`, border:`1px solid ${org.color}44`, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 12px" }}>{org.emoji}</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:14, marginBottom:4 }}>{org.name}</div>
                <div style={{ fontSize:11, color:C.muted, marginBottom:10 }}>{org.cat}</div>
                <div style={{ display:"flex", justifyContent:"center", gap:16, marginBottom:14 }}>
                  <div><div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:org.color }}>{org.events}</div><div style={{ fontSize:10, color:C.muted }}>Events</div></div>
                  <div><div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:org.color }}>{org.followers}</div><div style={{ fontSize:10, color:C.muted }}>Followers</div></div>
                </div>
                <button className="btn btn-ghost btn-sm btn-full" style={{ fontSize:11, borderColor:org.color, color:org.color }}>+ Follow</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding:"80px clamp(20px,5vw,60px)", borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <div className="section-label">HOW IT WORKS</div>
            <h2 className="section-title">The simplest way to<br />experience Rwanda live</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:32 }}>
            {[
              { n:"01", icon:"🔍", title:"Discover",           desc:"Browse events across Rwanda. Filter by category, date, or location." },
              { n:"02", icon:"🎟️", title:"Book Instantly",     desc:"Pick your ticket type and pay via MTN MoMo, Airtel Money, Visa, or cash." },
              { n:"03", icon:"📱", title:"Get Your Ticket",    desc:"Your QR-coded ticket arrives instantly. Show it at the gate — no printing needed." },
              { n:"04", icon:"🎉", title:"Enjoy the Experience",desc:"Scan in seamlessly, find your seat, and make memories." },
            ].map(s => (
              <div key={s.n} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"Syne,sans-serif", fontSize:72, fontWeight:800, color:C.border, lineHeight:1, marginBottom:-16 }}>{s.n}</div>
                <div style={{ width:60, height:60, background:C.surface2, border:`1px solid ${C.border2}`, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px", fontSize:28 }}>{s.icon}</div>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:18, marginBottom:10 }}>{s.title}</h3>
                <p style={{ color:C.muted, fontSize:14, lineHeight:1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR ORGANISERS */}
      <section style={{ padding:"80px clamp(20px,5vw,60px)", background:C.surface, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
            <div>
              <div className="section-label">FOR ORGANISERS</div>
              <h2 className="section-title" style={{ marginBottom:20 }}>Everything you need to run world-class events</h2>
              <p style={{ color:C.muted, fontSize:15, lineHeight:1.7, marginBottom:36 }}>From creating your event page to analysing post-event data, EventHub gives organisers the tools of a Ticketmaster with the local knowledge of Rwanda.</p>
              <div style={{ display:"flex", flexDirection:"column", gap:16, marginBottom:36 }}>
                {[
                  { icon:"🎟️", title:"Smart Ticketing + MoMo",            desc:"Multiple ticket tiers, group discounts, and all local payment methods." },
                  { icon:"📊", title:"Real-time Analytics Dashboard",      desc:"Live sales data, attendee demographics, and revenue tracking." },
                  { icon:"👥", title:"Attendee Management + QR Check-in", desc:"Digital guest lists, QR scan check-in, and live attendance tracking." },
                  { icon:"🤝", title:"Flexible Fee Negotiation",           desc:"Negotiate your platform fee directly with EventHub — no fixed limits." },
                  { icon:"🏟️", title:"Venue Marketplace",                 desc:"Access Rwanda's best venues with instant enquiry and booking." },
                ].map(f => (
                  <div key={f.title} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                    <div style={{ width:40, height:40, background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{f.icon}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:14, marginBottom:3 }}>{f.title}</div>
                      <div style={{ color:C.muted, fontSize:13, lineHeight:1.6 }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                <button className="btn btn-green btn-lg" onClick={() => setPage("dashboard")}>Start Organising — Free</button>
                <button className="btn btn-ghost btn-lg" onClick={() => setPage("venues")}>Browse Venues →</button>
              </div>
            </div>
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:20, padding:28, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, background:`radial-gradient(circle,${C.greenDim},transparent)`, borderRadius:"50%" }} />
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16 }}>Your Dashboard</div>
                <span className="badge badge-green">● Live</span>
              </div>
              {[
                { label:"Tickets Sold Today",   val:"247",      change:"+12%",      color:C.green },
                { label:"Revenue (This Month)", val:"RWF 8.4M", change:"+18%",      color:C.gold },
                { label:"Active Events",        val:"3",        change:"2 upcoming", color:C.blue },
              ].map(s => (
                <div key={s.label} style={{ background:C.surface2, border:`1px solid ${C.border}`, borderRadius:12, padding:"16px 18px", marginBottom:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>{s.label}</div>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, color:s.color }}>{s.val}</div>
                  </div>
                  <span className="badge badge-green" style={{ fontSize:10 }}>↑ {s.change}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES US DIFFERENT ── */}
      <section style={{ padding:"80px clamp(20px,5vw,60px)" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div className="section-label">WHY EVENTHUB RWANDA</div>
            <h2 className="section-title">Built different.<br />Built for Rwanda.</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,280px),1fr))", gap:20 }}>
            {[
              { icon:"🤝", title:"Negotiable Platform Fees",  desc:"Unlike fixed-rate platforms, EventHub lets organisers negotiate their fee directly. Big event? Better deal.", color:"#7C4DFF" },
              { icon:"📱", title:"MoMo-First Payments",       desc:"MTN MoMo and Airtel Money are first-class citizens here — not an afterthought. Rwanda-native from day one.", color:C.momo },
              { icon:"🎟️", title:"Beautiful Digital Tickets", desc:"QR-coded tickets with seat numbers, sections, and gate info — no printing, no hassle, no fakes.", color:C.green },
              { icon:"🏟️", title:"Venue Marketplace",         desc:"Find, enquire, and book Rwanda's best venues all in one place — from conference halls to outdoor stages.", color:C.blue },
              { icon:"📊", title:"Transparent Fee Tracking",  desc:"See exactly what EventHub earns and what you keep. No surprises, no hidden charges — full clarity.", color:C.gold },
              { icon:"🛡️", title:"Secure & Local",            desc:"Built by Ireme Cloud Ltd. in Kigali. Your data stays in Rwanda. Support is real, not a chatbot.", color:C.red },
            ].map(f => (
              <div key={f.title} className="card" style={{ padding:"24px", borderTop:`2px solid ${f.color}` }}>
                <div style={{ width:44, height:44, background:`${f.color}18`, border:`1px solid ${f.color}33`, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:14 }}>{f.icon}</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:8 }}>{f.title}</div>
                <div style={{ color:C.muted, fontSize:13, lineHeight:1.65 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP DOWNLOAD CTA ── */}
      <section style={{ padding:"80px clamp(20px,5vw,60px)", background:`linear-gradient(135deg, ${C.surface} 0%, ${C.surface2} 100%)`, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"center" }}>
            <div>
              <div className="section-label">📲 MOBILE APP</div>
              <h2 className="section-title" style={{ marginBottom:16 }}>Your ticket to every event<br />in your pocket</h2>
              <p style={{ color:C.muted, fontSize:15, lineHeight:1.7, marginBottom:32 }}>Browse events, buy tickets with MoMo, manage your bookings, and get your QR ticket — all from the EventHub Rwanda app. Coming soon.</p>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                <button className="btn btn-ghost" style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 24px" }}>
                  <span style={{ fontSize:22 }}>▶</span>
                  <div style={{ textAlign:"left" }}>
                    <div style={{ fontSize:10, color:C.muted, lineHeight:1 }}>Coming Soon</div>
                    <div style={{ fontWeight:700, fontSize:14 }}>Google Play</div>
                  </div>
                </button>
                <button className="btn btn-ghost" style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 24px" }}>
                  <span style={{ fontSize:22 }}>🍎</span>
                  <div style={{ textAlign:"left" }}>
                    <div style={{ fontSize:10, color:C.muted, lineHeight:1 }}>Coming Soon</div>
                    <div style={{ fontWeight:700, fontSize:14 }}>App Store</div>
                  </div>
                </button>
              </div>
            </div>
            {/* Phone mockup */}
            <div style={{ display:"flex", justifyContent:"center" }}>
              <div style={{ width:220, background:C.bg, border:`2px solid ${C.border2}`, borderRadius:36, padding:16, boxShadow:`0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${C.border}` }}>
                <div style={{ background:C.surface, borderRadius:24, overflow:"hidden" }}>
                  <div style={{ background:`linear-gradient(135deg,${C.green}22,${C.surface2})`, padding:"20px 16px 16px" }}>
                    <div style={{ fontSize:10, color:C.green, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:4 }}>EventHub Rwanda</div>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:16 }}>Good evening 👋</div>
                    <div style={{ fontSize:12, color:C.muted }}>3 events near Kigali today</div>
                  </div>
                  {EVENTS.slice(0,3).map(ev => (
                    <div key={ev.id} style={{ padding:"10px 14px", borderBottom:`1px solid ${C.border}`, display:"flex", gap:10, alignItems:"center" }}>
                      <div style={{ fontSize:22 }}>{ev.image}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontWeight:600, fontSize:11, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{ev.title}</div>
                        <div style={{ fontSize:10, color:C.muted }}>{ev.date}</div>
                      </div>
                      <div style={{ fontSize:10, fontWeight:700, color:C.green }}>{fmtRWF(ev.price)}</div>
                    </div>
                  ))}
                  <div style={{ padding:"12px 14px", display:"flex", justifyContent:"space-around" }}>
                    {["🏠","🔍","🎟️","👤"].map(ic => (
                      <div key={ic} style={{ fontSize:18, opacity:0.5 }}>{ic}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT METHODS */}
      <section style={{ padding:"48px clamp(20px,5vw,60px)", background:C.surface, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto", textAlign:"center" }}>
          <div style={{ color:C.muted, fontSize:13, fontWeight:600, letterSpacing:2, textTransform:"uppercase", marginBottom:24 }}>Accepted Payment Methods</div>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            {[
              { label:"MTN MoMo",      color:"#FFCC00", icon:"📱" },
              { label:"Airtel Money",  color:"#E02020", icon:"📲" },
              { label:"Visa",          color:"#1A237E", icon:"💳" },
              { label:"Mastercard",    color:"#EB001B", icon:"💳" },
              { label:"Bank Transfer", color:"#2979FF", icon:"🏦" },
              { label:"Cash",          color:"#00C853", icon:"💵" },
            ].map(p => (
              <div key={p.label} style={{ display:"flex", alignItems:"center", gap:8, background:p.color+"22", border:`1px solid ${p.color}44`, borderRadius:10, padding:"10px 18px" }}>
                <span style={{ fontSize:18 }}>{p.icon}</span>
                <span style={{ fontWeight:700, fontSize:13, color:p.color }}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:C.surface2, borderTop:`1px solid ${C.border}`, padding:"60px clamp(20px,5vw,60px) 32px" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr repeat(3,1fr)", gap:40, marginBottom:48 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <div style={{ width:36, height:36, background:`linear-gradient(135deg,${C.green},#00E676)`, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:18, color:"#000" }}>E</div>
                <div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:16 }}>EventHub Rwanda</div>
                  <div style={{ fontSize:10, color:C.green, fontWeight:700, letterSpacing:2, textTransform:"uppercase" }}>By Ireme Cloud Ltd.</div>
                </div>
              </div>
              <p style={{ color:C.muted, fontSize:14, lineHeight:1.7, maxWidth:280, marginBottom:20 }}>Rwanda's premier event discovery, ticketing, and management platform. Powering unforgettable experiences since 2024.</p>
              <div style={{ color:C.muted, fontSize:13 }}>contact@iremecloud.com<br />Kigali, Rwanda 🇷🇼</div>
            </div>
            {[
              ["Discover", [["Browse Events","events"],["Venues","venues"],["Artists","events"],["Cities","events"]]],
              ["Organise", [["Create Event","dashboard"],["Sell Tickets","dashboard"],["Analytics","dashboard"],["Venue Booking","venues"]]],
              ["Company",  [["About Us","home"],["Blog","home"],["Careers","home"],["Press","home"],["Terms","home"],["Privacy","home"]]],
            ].map(([title, items]) => (
              <div key={title}>
                <div style={{ fontWeight:700, fontSize:13, color:C.text, marginBottom:16 }}>{title}</div>
                {items.map(([label, dest]) => (
                  <div key={label} style={{ fontSize:13, color:C.muted, marginBottom:10, cursor:"pointer" }}
                    onClick={() => setPage(dest)}
                    onMouseEnter={e => e.currentTarget.style.color=C.green}
                    onMouseLeave={e => e.currentTarget.style.color=C.muted}>
                    {label}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:24, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12, fontSize:12, color:C.muted }}>
            <div>© 2026 Ireme Cloud Ltd. All rights reserved.</div>
            <div>Built with ❤️ in Kigali, Rwanda 🇷🇼</div>
          </div>
        </div>
      </footer>
    </div>
  );
}


// ── EVENT DETAIL PAGE ─────────────────────────────────────────────
function EventDetail({ event, setPage, setSelectedEvent }) {
  const [liked, setLiked] = useState(false);
  const [shareMsg, setShareMsg] = useState("");
  const related = EVENTS.filter(e => e.id !== event.id && e.cat === event.cat).slice(0,3);
  const sold = pct(event.tickets, event.cap);

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#event-${event.id}`;
    if (navigator.share) {
      navigator.share({ title: event.title, text: `Check out ${event.title} on EventHub Rwanda!`, url });
    } else {
      navigator.clipboard.writeText(url).then(() => {
        setShareMsg("Link copied to clipboard!");
        setTimeout(() => setShareMsg(""), 2500);
      });
    }
  };
  return (
    <div className="page-body" style={{ paddingTop:64, minHeight:"100vh" }}>
      {/* Hero banner */}
      <div style={{ height:320, background:`linear-gradient(160deg, ${event.color}33 0%, ${C.bg} 100%)`, display:"flex", alignItems:"flex-end", padding:"0 clamp(20px,5vw,60px) 40px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, bottom:0, display:"flex", alignItems:"center", justifyContent:"center", opacity:0.08, fontSize:300, userSelect:"none" }}>{event.image}</div>
        <div style={{ maxWidth:1400, margin:"0 auto", width:"100%", position:"relative", zIndex:1 }}>
          <button className="btn btn-ghost btn-sm" style={{ marginBottom:20 }} onClick={() => setPage("events")}>← Back to Events</button>
          <div style={{ display:"flex", gap:10, marginBottom:14, flexWrap:"wrap" }}>
            <span className="badge" style={{ background:`${event.color}22`, color:event.color, border:`1px solid ${event.color}44` }}>{event.cat}</span>
            {event.hot && <span className="badge badge-red">🔥 Hot Event</span>}
            {sold > 80 && <span className="badge badge-red">⚡ Almost Sold Out</span>}
          </div>
          <h1 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(24px,4vw,52px)", letterSpacing:"-0.02em", lineHeight:1.1, maxWidth:800 }}>{event.title}</h1>
        </div>
      </div>

      <div style={{ maxWidth:1400, margin:"0 auto", padding:"40px clamp(20px,5vw,60px)" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:48, alignItems:"start" }}>
          {/* Left */}
          <div>
            {/* Info cards */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14, marginBottom:40 }}>
              {[
                { icon:I.clock, label:"Date & Time", val:`${event.date} · ${event.time}` },
                { icon:I.map,   label:"Venue",       val:event.venue },
                { icon:I.users, label:"Capacity",    val:`${fmt(event.cap)} attendees` },
              ].map(info => (
                <div key={info.label} className="card" style={{ padding:"18px 20px", display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div style={{ color:C.green, width:20, height:20, marginTop:2, flexShrink:0 }}>{info.icon}</div>
                  <div>
                    <div style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>{info.label}</div>
                    <div style={{ fontWeight:600, fontSize:14 }}>{info.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:22, marginBottom:16 }}>About This Event</h2>
            <p style={{ color:C.muted, lineHeight:1.75, fontSize:15, marginBottom:32 }}>{event.desc}</p>

            {/* Tags */}
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:40 }}>
              {event.tags.map(t => <span key={t} className="badge badge-blue" style={{ fontSize:12 }}>#{t}</span>)}
            </div>

            {/* Actions */}
            <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:48 }}>
              <button className={`btn ${liked?"btn-red":"btn-ghost"}`} style={{ display:"flex", alignItems:"center", gap:6 }} onClick={() => setLiked(l=>!l)}>
                <span style={{ width:16, height:16 }}>{I.heart}</span> {liked ? "Saved ✓" : "Save Event"}
              </button>
              <button className="btn btn-ghost" style={{ display:"flex", alignItems:"center", gap:6 }} onClick={handleShare}>
                <span style={{ width:16, height:16 }}>{I.share}</span> {shareMsg || "Share"}
              </button>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:20, marginBottom:16 }}>You Might Also Like</h2>
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {related.map(ev => (
                    <div key={ev.id} className="card card-hover" style={{ padding:"16px 20px", display:"flex", gap:14, alignItems:"center", cursor:"pointer" }}
                      onClick={() => { setSelectedEvent(ev); window.scrollTo({top:0,behavior:"smooth"}); }}>
                      <div style={{ fontSize:28, flexShrink:0 }}>{ev.image}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontWeight:700, fontSize:14, marginBottom:2 }}>{ev.title}</div>
                        <div style={{ color:C.muted, fontSize:12 }}>📅 {ev.date} · {ev.venue}</div>
                      </div>
                      <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:ev.price===0?C.green:C.text, flexShrink:0 }}>{fmtRWF(ev.price)}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right — ticket widget */}
          <div style={{ position:"sticky", top:80 }}>
            <div className="card" style={{ padding:28, border:`1px solid ${C.border2}` }}>
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>Tickets from</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:32, color:event.price===0?C.green:C.text }}>{fmtRWF(event.price)}</div>
              </div>

              {/* Availability bar */}
              <div style={{ marginBottom:20 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:13 }}>
                  <span style={{ color:C.muted }}>Availability</span>
                  <span style={{ fontWeight:600, color:sold>80?C.red:C.green }}>{100-sold}% remaining</span>
                </div>
                <div style={{ height:6, background:C.surface3, borderRadius:3 }}>
                  <div style={{ height:"100%", width:`${sold}%`, background:sold>80?C.red:C.green, borderRadius:3, transition:"width 0.5s" }} />
                </div>
                <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>{fmt(event.cap-event.tickets)} of {fmt(event.cap)} tickets remaining</div>
              </div>

              <button className="btn btn-green btn-full btn-lg" style={{ marginBottom:12 }} onClick={() => { setPage("checkout"); }}>
                Get Tickets →
              </button>
              <button className="btn btn-ghost btn-full" style={{ fontSize:13, padding:"11px" }} onClick={() => setLiked(l=>!l)}>
                <span style={{ display:"flex", alignItems:"center", gap:6, justifyContent:"center" }}>{I.heart} {liked ? "Saved to Wishlist ✓" : "Save for Later"}</span>
              </button>

              <div style={{ marginTop:20, padding:"14px 16px", background:C.surface2, borderRadius:10, fontSize:12, color:C.muted, lineHeight:1.7 }}>
                🔒 Secure checkout · 🎟️ Instant ticket delivery<br />
                ↩️ Refunds up to 48h before event<br />
                📱 Mobile tickets accepted at gate
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── EVENTS BROWSER ────────────────────────────────────────────────
function EventsBrowser({ setPage, setSelectedEvent }) {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date");
  const [priceFilter, setPriceFilter] = useState("all");

  let filtered = EVENTS.filter(e =>
    (cat === "All" || e.cat === cat) &&
    (e.title.toLowerCase().includes(search.toLowerCase()) || e.venue.toLowerCase().includes(search.toLowerCase())) &&
    (priceFilter === "all" || (priceFilter === "free" && e.price === 0) || (priceFilter === "paid" && e.price > 0))
  );
  if (sort === "price-asc") filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a,b) => b.price - a.price);

  return (
    <div className="page-body" style={{ paddingTop:64, minHeight:"100vh" }}>
      {/* Header */}
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"40px clamp(20px,5vw,60px) 28px" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div className="section-label">DISCOVER</div>
          <h1 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(26px,4vw,48px)", letterSpacing:"-0.02em", marginBottom:24 }}>All Events in Rwanda</h1>
          {/* Search + sort */}
          <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
            <div style={{ flex:1, position:"relative", minWidth:200 }}>
              <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:C.muted, width:16, height:16 }}>{I.search}</span>
              <input placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft:42, height:46 }} />
            </div>
            <select value={priceFilter} onChange={e => setPriceFilter(e.target.value)} style={{ width:"auto", minWidth:120, height:46 }}>
              <option value="all">Any Price</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ width:"auto", minWidth:140, height:46 }}>
              <option value="date">Sort by Date</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category pills */}
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto", padding:"0 clamp(20px,5vw,60px)" }}>
          <div className="scroll-x" style={{ display:"flex", gap:8, padding:"14px 0" }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{ padding:"8px 18px", borderRadius:100, border:`1px solid`, whiteSpace:"nowrap", flexShrink:0, borderColor:cat===c?C.green:C.border, background:cat===c?C.green:"transparent", color:cat===c?"#000":C.muted, fontWeight:600, fontSize:13, cursor:"pointer", transition:"all 0.2s", fontFamily:"DM Sans,sans-serif" }}>{c}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"32px clamp(20px,5vw,60px)" }}>
        <div style={{ color:C.muted, fontSize:13, marginBottom:20 }}>{filtered.length} events found</div>
        {filtered.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 0", color:C.muted }}>
            <div style={{ fontSize:48, marginBottom:16 }}>🔍</div>
            <div style={{ fontSize:18, fontWeight:600, marginBottom:8 }}>No events found</div>
            <div>Try adjusting your filters</div>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,300px),1fr))", gap:20 }}>
            {filtered.map(ev => {
              const sold = pct(ev.tickets, ev.cap);
              return (
                <div key={ev.id} className="card card-hover" style={{ overflow:"hidden", cursor:"pointer" }}
                  onClick={() => { setSelectedEvent(ev); setPage("event-detail"); }}>
                  <div style={{ height:150, background:`linear-gradient(135deg,${ev.color}33,${ev.color}11)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", borderBottom:`1px solid ${C.border}` }}>
                    <div style={{ fontSize:56 }}>{ev.image}</div>
                    <div style={{ position:"absolute", top:10, left:10, display:"flex", gap:6 }}>
                      <span className="badge" style={{ background:`${ev.color}33`, color:ev.color, border:`1px solid ${ev.color}55` }}>{ev.cat}</span>
                      {ev.hot && <span className="badge badge-red">🔥</span>}
                    </div>
                    {sold > 80 && <div style={{ position:"absolute", top:10, right:10 }}><span className="badge badge-red">Almost Full</span></div>}
                  </div>
                  <div style={{ padding:"18px 18px 14px" }}>
                    <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:8, lineHeight:1.3 }}>{ev.title}</h3>
                    <div style={{ color:C.muted, fontSize:12, marginBottom:4 }}>📅 {ev.date} · {ev.time}</div>
                    <div style={{ color:C.muted, fontSize:12, marginBottom:14 }}>📍 {ev.venue}</div>
                    <div style={{ height:3, background:C.surface3, borderRadius:2, marginBottom:6 }}>
                      <div style={{ height:"100%", width:`${sold}%`, background:sold>80?C.red:C.green, borderRadius:2 }} />
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:12 }}>
                      <div>
                        <div style={{ fontSize:10, color:C.muted }}>From</div>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, color:ev.price===0?C.green:C.text }}>{fmtRWF(ev.price)}</div>
                      </div>
                      <button className="btn btn-green btn-sm" onClick={e => { e.stopPropagation(); setSelectedEvent(ev); setPage("event-detail"); }}>Tickets</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function VenuesPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = VENUES.filter(v => filter === "All" || v.tags.some(t => t.includes(filter)));

  if (selected) return (
    <VenueDetail venue={selected} onBack={() => setSelected(null)} />
  );

  return (
    <div className="page-body" style={{ paddingTop:64, minHeight:"100vh" }}>
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"40px clamp(20px,5vw,60px) 28px" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div className="section-label">VENUE MARKETPLACE</div>
          <h1 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(26px,4vw,48px)", letterSpacing:"-0.02em" }}>Find the Perfect Venue</h1>
          <p style={{ color:C.muted, marginTop:8, fontSize:14 }}>{VENUES.length} verified venues in Kigali and beyond</p>
        </div>
      </div>
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1400, margin:"0 auto", padding:"0 clamp(20px,5vw,60px)" }}>
          <div className="scroll-x" style={{ display:"flex", gap:8, padding:"14px 0" }}>
            {VTAGS.map(t => (
              <button key={t} onClick={() => setFilter(t)} style={{ padding:"8px 18px", borderRadius:100, border:"1px solid", whiteSpace:"nowrap", flexShrink:0, borderColor:filter===t?C.green:C.border, background:filter===t?C.green:"transparent", color:filter===t?"#000":C.muted, fontWeight:600, fontSize:13, cursor:"pointer", transition:"all 0.2s", fontFamily:"DM Sans,sans-serif" }}>{t}</button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"32px clamp(20px,5vw,60px)" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,320px),1fr))", gap:20 }}>
          {filtered.map(v => (
            <div key={v.id} className="card card-hover" style={{ overflow:"hidden", cursor:"pointer" }} onClick={() => setSelected(v)}>
              <div style={{ height:160, background:"linear-gradient(135deg,#1565C022,#0D47A111)", display:"flex", alignItems:"center", justifyContent:"center", borderBottom:`1px solid ${C.border}`, position:"relative" }}>
                <div style={{ fontSize:52 }}>{v.img}</div>
                <div style={{ position:"absolute", top:12, right:12, background:C.goldDim, border:`1px solid rgba(255,179,0,0.3)`, borderRadius:8, padding:"4px 10px", fontSize:12, color:C.gold, fontWeight:700 }}>⭐ {v.rating}</div>
              </div>
              <div style={{ padding:"18px" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:17, marginBottom:4 }}>{v.name}</h3>
                <div style={{ color:C.muted, fontSize:13, marginBottom:10 }}>📍 {v.loc}</div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
                  {v.tags.map(t => <span key={t} className="badge badge-blue" style={{ fontSize:11 }}>{t}</span>)}
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderTop:`1px solid ${C.border}` }}>
                  <div>
                    <div style={{ fontSize:11, color:C.muted }}>👥 Up to {fmt(v.cap)}</div>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:C.text }}>{fmtRWF(v.price)}<span style={{ fontSize:11, color:C.muted, fontWeight:400 }}>/day</span></div>
                  </div>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:12 }} onClick={e => { e.stopPropagation(); setSelected(v); }}>Enquire →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VenueDetail({ venue, onBack }) {
  const [formData, setFormData] = useState({ name:"", org:"", date:"", type:"Conference", guests:"", msg:"" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!formData.name.trim())  e.name = "Required";
    if (!formData.date)         e.date = "Required";
    if (!formData.guests)       e.guests = "Required";
    return e;
  };

  const handleSend = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1400);
  };

  return (
    <div className="page-body" style={{ paddingTop:64, minHeight:"100vh" }}>
      <div style={{ height:280, background:`linear-gradient(135deg, #1565C033, ${C.bg})`, display:"flex", alignItems:"flex-end", padding:"0 clamp(20px,5vw,60px) 40px" }}>
        <div style={{ maxWidth:1400, margin:"0 auto", width:"100%" }}>
          <button className="btn btn-ghost btn-sm" style={{ marginBottom:20 }} onClick={onBack}>← All Venues</button>
          <div style={{ display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
            <div style={{ fontSize:64 }}>{venue.img}</div>
            <div>
              <h1 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(22px,4vw,44px)", marginBottom:6 }}>{venue.name}</h1>
              <div style={{ color:C.muted, fontSize:14 }}>📍 {venue.loc} · ⭐ {venue.rating} ({venue.reviews} reviews)</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"40px clamp(20px,5vw,60px)" }}>
        <div className="venue-detail-grid" style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:48 }}>
          <div>
            <p style={{ color:C.muted, fontSize:15, lineHeight:1.75, marginBottom:32 }}>{venue.desc}</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14, marginBottom:32 }}>
              {[["Capacity", `${fmt(venue.cap)} guests`], ["Day Rate", fmtRWF(venue.price)], ["Rating", `${stars(venue.rating)} (${venue.reviews})`]].map(([k,v]) => (
                <div key={k} className="card" style={{ padding:"16px 18px" }}>
                  <div style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>{k}</div>
                  <div style={{ fontWeight:700, fontSize:15 }}>{v}</div>
                </div>
              ))}
            </div>
            <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:18, marginBottom:14 }}>Amenities</h3>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
              {venue.amenities.map(a => (
                <div key={a} style={{ display:"flex", alignItems:"center", gap:6, background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, padding:"8px 14px", fontSize:13 }}>
                  <span style={{ color:C.green, width:14, height:14 }}>{I.check}</span>{a}
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding:28, position:"sticky", top:80 }}>
            {sent ? (
              <div style={{ textAlign:"center", padding:"20px 0" }}>
                <div style={{ fontSize:52, marginBottom:16 }}>✅</div>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:8 }}>Enquiry Sent!</h3>
                <p style={{ color:C.muted, fontSize:14, lineHeight:1.65, marginBottom:24 }}>The {venue.name} team will get back to you within 2 hours.</p>
                <button className="btn btn-ghost btn-full" onClick={() => setSent(false)}>Send Another Enquiry</button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:18, marginBottom:4 }}>Send Enquiry</h3>
                <p style={{ color:C.muted, fontSize:13, marginBottom:24 }}>Our team will respond within 2 hours.</p>
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div>
                    <label>Your Name *</label>
                    <input placeholder="Jean Paul Mutabazi" value={formData.name} onChange={e => setFormData(f=>({...f,name:e.target.value}))} style={{ borderColor:errors.name?C.red:undefined }} />
                    {errors.name && <div style={{ fontSize:11, color:C.red, marginTop:4 }}>{errors.name}</div>}
                  </div>
                  <div><label>Organisation</label><input placeholder="Company / Personal" value={formData.org} onChange={e => setFormData(f=>({...f,org:e.target.value}))} /></div>
                  <div>
                    <label>Event Date *</label>
                    <input type="date" value={formData.date} onChange={e => setFormData(f=>({...f,date:e.target.value}))} style={{ borderColor:errors.date?C.red:undefined }} />
                    {errors.date && <div style={{ fontSize:11, color:C.red, marginTop:4 }}>{errors.date}</div>}
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    <div>
                      <label>Event Type</label>
                      <select value={formData.type} onChange={e => setFormData(f=>({...f,type:e.target.value}))}>
                        {["Conference","Wedding","Concert","Corporate","Other"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div>
                      <label>Guests *</label>
                      <input type="number" placeholder="500" value={formData.guests} onChange={e => setFormData(f=>({...f,guests:e.target.value}))} style={{ borderColor:errors.guests?C.red:undefined }} />
                      {errors.guests && <div style={{ fontSize:11, color:C.red, marginTop:4 }}>{errors.guests}</div>}
                    </div>
                  </div>
                  <div><label>Message</label><textarea rows={3} placeholder="Tell us about your event..." value={formData.msg} onChange={e => setFormData(f=>({...f,msg:e.target.value}))} /></div>
                  <button className="btn btn-green btn-full" style={{ padding:"14px" }} onClick={handleSend} disabled={sending}>
                    {sending ? <span style={{ display:"flex",alignItems:"center",gap:8,justifyContent:"center" }}><span style={{ width:14,height:14,border:"2px solid rgba(0,0,0,0.25)",borderTopColor:"#000",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite" }} />Sending...</span> : "Send Enquiry →"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── CHECKOUT ──────────────────────────────────────────────────────
function Checkout({ event, setPage }) {
  const ev = event || EVENTS[0];
  const [step, setStep] = useState(1);
  const [qty, setQty] = useState(1);
  const [type, setType] = useState("General");
  const [method, setMethod] = useState("momo");
  const [phone, setPhone] = useState("");
  const [info, setInfo] = useState({ name:"", email:"", phone:"" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState("");

  const prices = { General: ev.price, VIP: Math.round(ev.price * 2.5), Group: Math.round(ev.price * 0.8 * 5) };
  const total = prices[type] * (type === "Group" ? 1 : qty);
  const ticketCount = type === "Group" ? qty * 5 : qty;
  const serviceFee = Math.round(total * 0.025);
  const grandTotal = total + (ev.price > 0 ? serviceFee : 0);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const handlePay = () => {
    if ((method === "momo" || method === "airtel") && !phone) { showToast("⚠️ Enter your mobile money number."); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 2800);
  };

  const STEPS = ["Tickets", "Details", "Payment", "Confirm"];

  if (done) {
    const ref = "EH-" + Math.random().toString(36).substring(2,8).toUpperCase();
    const seat = type === "VIP"
      ? { section:"VIP LOUNGE", row:"A", seat: Math.floor(Math.random()*20)+1, gate:"Gate 1 — VIP Entrance" }
      : type === "Group"
      ? { section:"GENERAL AREA", row:"G", seat:`${Math.floor(Math.random()*50)+1}–${Math.floor(Math.random()*50)+51}`, gate:"Gate 2 — Main Entrance" }
      : { section:"GENERAL STANDING", row:"B", seat: Math.floor(Math.random()*200)+1, gate:"Gate 2 — Main Entrance" };

    // Real QR-like SVG — deterministic pattern from ref string
    const qrCells = Array.from({length:81}, (_,i) => {
      const r = Math.floor(i/9), c = i%9;
      // Corner markers
      if ((r<3&&c<3)||(r<3&&c>5)||(r>5&&c<3)) return true;
      return (ref.charCodeAt(i%ref.length) + i*7 + r*3 + c*5) % 3 !== 0;
    });

    const handleDownload = () => {
      const content = [
        "┌─────────────────────────────────────┐",
        "│        EVENTHUB RWANDA TICKET        │",
        "├─────────────────────────────────────┤",
        `│  ${ev.title.padEnd(37)}│`,
        `│  📅 ${ev.date} · ${ev.time}`.padEnd(39)+"│",
        `│  📍 ${ev.venue}`.padEnd(39)+"│",
        "├─────────────────────────────────────┤",
        `│  TICKET TYPE : ${type.padEnd(22)}│`,
        `│  SECTION     : ${seat.section.padEnd(22)}│`,
        `│  ROW         : ${String(seat.row).padEnd(22)}│`,
        `│  SEAT        : ${String(seat.seat).padEnd(22)}│`,
        `│  GATE        : ${seat.gate.padEnd(22)}│`,
        "├─────────────────────────────────────┤",
        `│  QTY : ${ticketCount} ticket${ticketCount>1?"s":""}`.padEnd(39)+"│",
        `│  PAID: ${ev.price===0?"FREE":fmtRWF(grandTotal)}`.padEnd(39)+"│",
        "├─────────────────────────────────────┤",
        `│  REF: ${ref.padEnd(31)}│`,
        "│  Scan QR code at the gate            │",
        "└─────────────────────────────────────┘",
        "",
        "Powered by EventHub Rwanda · iremecloud.com",
      ].join("\n");
      const blob = new Blob([content], { type:"text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `EventHub-Ticket-${ref}.txt`; a.click();
      URL.revokeObjectURL(url);
    };

    const accentColor = type==="VIP" ? C.gold : C.green;
    const accentDim   = type==="VIP" ? C.goldDim : C.greenDim;
    const accentMid   = type==="VIP" ? "rgba(255,179,0,0.3)" : C.greenMid;

    return (
      <div className="page-body" style={{ paddingTop:64, minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"60px 20px", background:`radial-gradient(ellipse at 50% 0%, ${accentDim}, transparent 60%)` }}>
        <div style={{ maxWidth:520, width:"100%" }}>

          {/* Success header */}
          <div className="fade-up" style={{ textAlign:"center", marginBottom:28 }}>
            <div style={{ width:64, height:64, background:accentDim, border:`2px solid ${accentMid}`, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", fontSize:28 }}>🎉</div>
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:28, marginBottom:6 }}>You're going!</h2>
            <p style={{ color:C.muted, fontSize:14 }}>{ticketCount} ticket{ticketCount>1?"s":""} confirmed for <strong style={{ color:C.text }}>{ev.title}</strong></p>
          </div>

          {/* ── THE TICKET ── */}
          <div className="fade-up" style={{ position:"relative", filter:"drop-shadow(0 20px 60px rgba(0,0,0,0.6))" }}>

            {/* Top half */}
            <div style={{ background:`linear-gradient(135deg, ${C.surface2} 0%, ${C.surface3} 100%)`, border:`1px solid ${accentMid}`, borderRadius:"20px 20px 0 0", padding:"28px 28px 24px", position:"relative", overflow:"hidden" }}>

              {/* BG watermark */}
              <div style={{ position:"absolute", right:-20, top:-20, fontSize:160, opacity:0.04, userSelect:"none" }}>{ev.image}</div>
              {/* Accent top bar */}
              <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:`linear-gradient(90deg, ${accentColor}, ${accentColor}88)` }} />

              {/* Header row */}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
                <div>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                    <div style={{ width:28, height:28, background:`linear-gradient(135deg,${C.green},#00E676)`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:14, color:"#000" }}>E</div>
                    <span style={{ fontSize:11, color:C.green, fontWeight:700, letterSpacing:2, textTransform:"uppercase" }}>EventHub Rwanda</span>
                  </div>
                  <span className={`badge ${type==="VIP"?"badge-gold":"badge-green"}`} style={{ fontSize:10, letterSpacing:1 }}>
                    {type === "VIP" ? "⭐ VIP TICKET" : type === "Group" ? "👥 GROUP TICKET" : "🎟️ GENERAL TICKET"}
                  </span>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:1 }}>Total Paid</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, color:accentColor }}>{ev.price===0?"FREE":fmtRWF(grandTotal)}</div>
                </div>
              </div>

              {/* Event title */}
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(18px,3vw,24px)", lineHeight:1.2, marginBottom:16, color:C.text }}>{ev.title}</h3>

              {/* Event details grid */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
                {[
                  { icon:"📅", label:"Date", val:ev.date },
                  { icon:"⏰", label:"Time", val:ev.time },
                  { icon:"📍", label:"Venue", val:ev.venue },
                  { icon:"🚪", label:"Gate", val:seat.gate },
                ].map(d => (
                  <div key={d.label} style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${C.border}`, borderRadius:10, padding:"10px 12px" }}>
                    <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:0.8, marginBottom:3 }}>{d.icon} {d.label}</div>
                    <div style={{ fontWeight:600, fontSize:13, color:C.text }}>{d.val}</div>
                  </div>
                ))}
              </div>

              {/* Seat / section info */}
              <div style={{ background:`linear-gradient(135deg, ${accentDim}, transparent)`, border:`1px solid ${accentMid}`, borderRadius:12, padding:"14px 16px", display:"flex", gap:24, flexWrap:"wrap" }}>
                <div>
                  <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:3 }}>Section</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:accentColor }}>{seat.section}</div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:3 }}>Row</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:accentColor }}>{seat.row}</div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:3 }}>Seat{ticketCount>1?" Range":""}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:accentColor }}>{seat.seat}</div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:3 }}>Qty</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:accentColor }}>{ticketCount}</div>
                </div>
              </div>
            </div>

            {/* ── PERFORATION TEAR LINE ── */}
            <div style={{ position:"relative", height:24, background:`linear-gradient(${C.surface2}, ${C.surface2})`, borderLeft:`1px solid ${accentMid}`, borderRight:`1px solid ${accentMid}`, display:"flex", alignItems:"center" }}>
              {/* Left notch */}
              <div style={{ position:"absolute", left:-13, width:26, height:26, borderRadius:"50%", background:C.bg, border:`1px solid ${accentMid}`, zIndex:2 }} />
              {/* Right notch */}
              <div style={{ position:"absolute", right:-13, width:26, height:26, borderRadius:"50%", background:C.bg, border:`1px solid ${accentMid}`, zIndex:2 }} />
              {/* Dashed line */}
              <div style={{ flex:1, margin:"0 16px", borderTop:`2px dashed ${accentMid}` }} />
              <span style={{ position:"absolute", left:"50%", transform:"translateX(-50%)", fontSize:9, color:C.muted, fontWeight:700, letterSpacing:2, textTransform:"uppercase", background:C.surface2, padding:"0 8px" }}>Tear Here</span>
            </div>

            {/* Bottom half — QR stub */}
            <div style={{ background:`linear-gradient(135deg, ${C.surface3} 0%, ${C.surface2} 100%)`, border:`1px solid ${accentMid}`, borderTop:"none", borderRadius:"0 0 20px 20px", padding:"20px 28px 28px", display:"flex", gap:20, alignItems:"center" }}>

              {/* QR Code — SVG grid */}
              <div style={{ flexShrink:0 }}>
                <div style={{ background:"#fff", borderRadius:10, padding:10, width:110, height:110, display:"grid", gridTemplateColumns:"repeat(9,1fr)", gap:"1.5px" }}>
                  {qrCells.map((on, i) => (
                    <div key={i} style={{ background:on?"#050A14":"transparent", borderRadius:on?1:0 }} />
                  ))}
                </div>
                <div style={{ fontSize:9, color:C.muted, textAlign:"center", marginTop:6, letterSpacing:1 }}>SCAN AT GATE</div>
              </div>

              {/* Booking info */}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:1.5, marginBottom:6 }}>Booking Reference</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:22, letterSpacing:3, color:accentColor, marginBottom:12 }}>{ref}</div>
                <div style={{ fontSize:11, color:C.muted, lineHeight:1.7 }}>
                  🔒 Valid for 1 entry only<br/>
                  📱 Show QR or reference at the gate<br/>
                  ⏰ Doors open 1 hr before event
                </div>
                <div style={{ marginTop:10, display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:C.green, animation:"pulse 2s infinite" }} />
                  <span style={{ fontSize:10, color:C.green, fontWeight:700 }}>CONFIRMED & VALID</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:20 }}>
            <button className="btn btn-green" style={{ display:"flex", alignItems:"center", gap:6, justifyContent:"center" }} onClick={handleDownload}>
              {I.download} Download Ticket
            </button>
            <button className="btn btn-ghost" onClick={() => { setDone(false); setStep(1); setQty(1); setPhone(""); setInfo({name:"",email:"",phone:""}); }}>
              Buy More Tickets
            </button>
          </div>
          <button className="btn btn-ghost btn-full" style={{ marginTop:10 }} onClick={() => setPage("home")}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-body" style={{ paddingTop:64, minHeight:"100vh" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"32px clamp(20px,5vw,60px)" }}>
        <button className="btn btn-ghost btn-sm" style={{ marginBottom:24 }} onClick={() => setPage("event-detail")}>← Back to Event</button>

        {/* Progress */}
        <div style={{ display:"flex", alignItems:"center", marginBottom:36, maxWidth:500 }}>
          {STEPS.map((s,i) => (
            <div key={s} style={{ display:"flex", alignItems:"center", flex: i<STEPS.length-1?1:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:step>i+1?C.green:step===i+1?C.green:C.surface3, color:step>i+1?"#000":step===i+1?"#000":C.muted, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12, flexShrink:0, transition:"all 0.3s" }}>
                  {step>i+1?<span style={{width:12,height:12}}>{I.check}</span>:i+1}
                </div>
                <span className="step-labels" style={{ fontSize:12, fontWeight:600, color:step>=i+1?C.text:C.muted, whiteSpace:"nowrap" }}>{s}</span>
              </div>
              {i<STEPS.length-1 && <div style={{ flex:1, height:1, background:step>i+1?C.green:C.border, margin:"0 10px", minWidth:16 }} />}
            </div>
          ))}
        </div>

        <div className="ticket-layout" style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:28, alignItems:"start" }}>
          {/* Steps */}
          <div>
            {/* STEP 1 — Ticket selection */}
            {step === 1 && (
              <div className="card fade-in" style={{ padding:"28px 24px" }}>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:22, marginBottom:6 }}>Choose Your Tickets</h2>
                <div style={{ color:C.muted, fontSize:14, marginBottom:28 }}>📅 {ev.date} · 📍 {ev.venue}</div>
                {[
                  { t:"General", desc:"Standard event access", mult:1 },
                  { t:"VIP",     desc:"Premium seating, lounge access & welcome drink", mult:2.5 },
                  { t:"Group",   desc:"Group of 5 people — save 20%", mult:null },
                ].map(({ t, desc }) => (
                  <div key={t} onClick={() => setType(t)} style={{ border:`1px solid ${type===t?C.green:C.border}`, borderRadius:12, padding:"18px 20px", marginBottom:12, cursor:"pointer", background:type===t?C.greenDim:"transparent", transition:"all 0.2s" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:10 }}>
                      <div style={{ flex:1 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                          <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${type===t?C.green:C.muted}`, background:type===t?C.green:"transparent", flexShrink:0 }} />
                          <span style={{ fontWeight:700, fontSize:15 }}>{t} Ticket</span>
                        </div>
                        <div style={{ color:C.muted, fontSize:13, paddingLeft:26 }}>{desc}</div>
                      </div>
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, color:ev.price===0?C.green:C.text }}>{ev.price===0?"FREE":fmtRWF(prices[t])}</div>
                        {t==="Group" && <div style={{ fontSize:10, color:C.gold }}>per group</div>}
                      </div>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop:24 }}>
                  <label>Quantity</label>
                  <div style={{ display:"flex", alignItems:"center", gap:16, marginTop:10 }}>
                    <button onClick={() => setQty(q=>Math.max(1,q-1))} style={{ width:44, height:44, borderRadius:"50%", border:`1px solid ${C.border2}`, background:C.surface2, color:C.text, fontSize:22, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>−</button>
                    <span style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:28, minWidth:40, textAlign:"center" }}>{qty}</span>
                    <button onClick={() => setQty(q=>Math.min(10,q+1))} style={{ width:44, height:44, borderRadius:"50%", border:`1px solid ${C.green}`, background:C.green, color:"#000", fontSize:22, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>+</button>
                  </div>
                </div>
                <button className="btn btn-green btn-full" style={{ marginTop:28, padding:"14px" }} onClick={() => setStep(2)}>Continue →</button>
              </div>
            )}

            {/* STEP 2 — Attendee info */}
            {step === 2 && (
              <div className="card fade-in" style={{ padding:"28px 24px" }}>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:22, marginBottom:6 }}>Your Details</h2>
                <p style={{ color:C.muted, fontSize:14, marginBottom:28 }}>We'll send your tickets to the email address below.</p>
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div><label>Full Name</label><input placeholder="Jean Paul Mutabazi" value={info.name} onChange={e => setInfo(i=>({...i,name:e.target.value}))} /></div>
                  <div><label>Email Address</label><input type="email" placeholder="you@example.com" value={info.email} onChange={e => setInfo(i=>({...i,email:e.target.value}))} /></div>
                  <div><label>Phone Number</label><input type="tel" placeholder="078 XXX XXXX" value={info.phone} onChange={e => setInfo(i=>({...i,phone:e.target.value}))} /></div>
                </div>
                <div style={{ display:"flex", gap:12, marginTop:28 }}>
                  <button className="btn btn-ghost" style={{ flex:1 }} onClick={() => setStep(1)}>← Back</button>
                  <button className="btn btn-green" style={{ flex:2, padding:"14px" }} onClick={() => { if(!info.name||!info.email){showToast("⚠️ Please fill in your name and email."); return;} setStep(3); }}>Continue →</button>
                </div>
              </div>
            )}

            {/* STEP 3 — Payment */}
            {step === 3 && (
              <div className="card fade-in" style={{ padding:"28px 24px" }}>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:22, marginBottom:24 }}>Payment Method</h2>
                {[
                  { id:"momo",     icon:"📱", label:"MTN Mobile Money",  sub:"Pay instantly via MTN MoMo push notification", color:C.momo },
                  { id:"airtel",   icon:"📲", label:"Airtel Money",       sub:"Pay instantly via Airtel Money",               color:C.airtel },
                  { id:"card",     icon:"💳", label:"Visa / Mastercard",  sub:"Debit or credit card — secure checkout",       color:"#2979FF" },
                  { id:"bank",     icon:"🏦", label:"Bank Transfer",      sub:"Transfer directly from your bank account",     color:"#00BCD4" },
                  { id:"cash",     icon:"💵", label:"Cash at Venue",      sub:"Pay cash on the day at the event gate",        color:C.green },
                ].map(m => (
                  <div key={m.id} onClick={() => setMethod(m.id)} style={{ border:`1px solid ${method===m.id?m.color:C.border}`, borderRadius:12, padding:"14px 16px", marginBottom:10, cursor:"pointer", background:method===m.id?m.color+"16":"transparent", transition:"all 0.2s", display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:42, height:42, borderRadius:10, background:m.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{m.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:14, marginBottom:2 }}>{m.label}</div>
                      <div style={{ color:C.muted, fontSize:12 }}>{m.sub}</div>
                    </div>
                    <div style={{ width:20, height:20, borderRadius:"50%", border:`2px solid ${method===m.id?m.color:C.muted}`, background:method===m.id?m.color:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      {method===m.id && <div style={{ width:8, height:8, borderRadius:"50%", background:"white" }} />}
                    </div>
                  </div>
                ))}

                {/* Mobile money fields */}
                {(method==="momo"||method==="airtel") && (
                  <div style={{ marginTop:14 }}>
                    <label>{method==="momo"?"MTN MoMo Number":"Airtel Money Number"}</label>
                    <input placeholder={method==="momo"?"078 XXX XXXX":"073 XXX XXXX"} value={phone} onChange={e => setPhone(e.target.value)} />
                    <div style={{ fontSize:12, color:C.muted, marginTop:6 }}>You'll receive a push notification to confirm the payment.</div>
                  </div>
                )}
                {/* Card fields */}
                {method==="card" && (
                  <div style={{ marginTop:14, display:"flex", flexDirection:"column", gap:14 }}>
                    <div><label>Card Number</label><input placeholder="1234 5678 9012 3456" /></div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                      <div><label>Expiry Date</label><input placeholder="MM/YY" /></div>
                      <div><label>CVV</label><input placeholder="123" /></div>
                    </div>
                    <div><label>Cardholder Name</label><input placeholder={info.name || "Name on card"} /></div>
                  </div>
                )}
                {/* Bank transfer fields */}
                {method==="bank" && (
                  <div style={{ marginTop:14, padding:"14px 16px", background:C.surface2, border:`1px solid ${C.border}`, borderRadius:10, fontSize:13, color:C.muted, lineHeight:1.7 }}>
                    <div style={{ fontWeight:700, color:C.text, marginBottom:8 }}>Bank Transfer Details</div>
                    <div>Bank: <strong style={{ color:C.text }}>Bank of Kigali</strong></div>
                    <div>Account: <strong style={{ color:C.text }}>1234-5678-9012</strong></div>
                    <div>Name: <strong style={{ color:C.text }}>EventHub Rwanda Ltd.</strong></div>
                    <div style={{ marginTop:8, color:C.gold }}>⚠️ Use your booking reference as the payment description. Your ticket will be issued once payment is confirmed (1–2 business days).</div>
                  </div>
                )}
                {/* Cash notice */}
                {method==="cash" && (
                  <div style={{ marginTop:14, padding:"14px 16px", background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:10, fontSize:13, color:C.muted, lineHeight:1.7 }}>
                    <div style={{ fontWeight:700, color:C.green, marginBottom:6 }}>💵 Cash at Venue</div>
                    Your ticket will be reserved. Pay the exact amount at the event gate on the day. Please arrive early — reserved spots are held for 30 minutes after event start.
                  </div>
                )}

                <div style={{ display:"flex", gap:12, marginTop:28 }}>
                  <button className="btn btn-ghost" style={{ flex:1 }} onClick={() => setStep(2)}>← Back</button>
                  <button className="btn btn-gold" style={{ flex:2, padding:"14px" }} onClick={handlePay} disabled={loading}>
                    {loading
                      ? <span style={{ display:"flex", alignItems:"center", gap:8, justifyContent:"center" }}><span style={{ width:16,height:16,border:"2px solid rgba(0,0,0,0.3)",borderTopColor:"#000",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite" }} />Processing...</span>
                      : `Pay ${ev.price===0?"FREE":fmtRWF(grandTotal)} →`
                    }
                  </button>
                </div>
                <div style={{ marginTop:16, fontSize:12, color:C.muted, textAlign:"center" }}>🔒 256-bit SSL encryption · Your payment is secure</div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="ticket-summary" style={{ position:"sticky", top:80 }}>
            <div className="card" style={{ padding:"24px 20px" }}>
              <div style={{ fontSize:40, textAlign:"center", marginBottom:10 }}>{ev.image}</div>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, textAlign:"center", marginBottom:4, lineHeight:1.3 }}>{ev.title}</h3>
              <div style={{ textAlign:"center", color:C.muted, fontSize:12, marginBottom:20 }}>📅 {ev.date} · {ev.time}</div>
              <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:18 }}>
                {[
                  ["Ticket Type", `${type} × ${ticketCount}`],
                  ["Unit Price", ev.price===0?"FREE":fmtRWF(prices[type])],
                  ["Subtotal", ev.price===0?"FREE":fmtRWF(total)],
                  ["Service Fee (2.5%)", ev.price===0?"—":fmtRWF(serviceFee)],
                ].map(([k,v]) => (
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:10, fontSize:13 }}>
                    <span style={{ color:C.muted }}>{k}</span>
                    <span style={{ fontWeight:500 }}>{v}</span>
                  </div>
                ))}
                <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:14, display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontWeight:700 }}>Total</span>
                  <span style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:18, color:C.green }}>
                    {ev.price===0?"FREE":fmtRWF(grandTotal)}
                  </span>
                </div>
              </div>
              <div style={{ marginTop:16, background:C.surface2, borderRadius:10, padding:"12px 14px", fontSize:12, color:C.muted, lineHeight:1.7 }}>
                🔒 Secure payment<br />
                🎟️ Instant QR ticket delivery<br />
                ↩️ Free refund up to 48h before<br />
                📱 Accepted at gate on your phone
              </div>
            </div>
          </div>
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

// ── PRICING MODEL BADGE ──────────────────────────────────────────
const MODEL_META = {
  free:     { label:"Free Entry",        icon:"🎉", color:"#00C853", desc:"Anyone can attend at no cost" },
  paid:     { label:"Paid Tickets",      icon:"🎟️", color:"#FFB300", desc:"Attendees pay a set ticket price" },
  donation: { label:"Donation Based",    icon:"💝", color:"#E040FB", desc:"Attendees contribute what they can" },
  rsvp:     { label:"RSVP Only",         icon:"📋", color:"#2979FF", desc:"Free but requires registration" },
  tiered:   { label:"Tiered Tickets",    icon:"🏆", color:"#FF6D00", desc:"Multiple ticket types at different prices" },
  invite:   { label:"Invite Only",       icon:"🔒", color:"#FF3D57", desc:"Private event with invite code" },
};

// ── TOGGLE SWITCH ─────────────────────────────────────────────────
function Toggle({ on, onToggle, label, sublabel }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:`1px solid ${C.border}` }}>
      <div>
        <div style={{ fontWeight:600, fontSize:14 }}>{label}</div>
        {sublabel && <div style={{ fontSize:12, color:C.muted, marginTop:2 }}>{sublabel}</div>}
      </div>
      <div onClick={onToggle} style={{ width:44, height:24, borderRadius:12, background:on?C.green:C.surface3, cursor:"pointer", position:"relative", transition:"background 0.25s", flexShrink:0 }}>
        <div style={{ position:"absolute", top:3, left: on?22:3, width:18, height:18, borderRadius:"50%", background:"white", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.3)" }} />
      </div>
    </div>
  );
}

// ── CREATE EVENT FORM ─────────────────────────────────────────────
function CreateEventForm({ form, setForm, onPublish, onCancel }) {
  const f = form;
  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  const meta = MODEL_META[f.pricingModel];

  // Tier helpers
  const updateTier = (i, key, val) => {
    const t = [...f.tiers];
    t[i] = { ...t[i], [key]: val };
    set("tiers", t);
  };
  const addTier = () => set("tiers", [...f.tiers, { name:"", price:"", qty:"", desc:"" }]);
  const removeTier = i => set("tiers", f.tiers.filter((_,idx) => idx !== i));

  // Derive preview price string
  const previewPrice = () => {
    if (f.pricingModel==="free")     return "Free";
    if (f.pricingModel==="rsvp")     return "Free (RSVP)";
    if (f.pricingModel==="invite")   return "Invite Only";
    if (f.pricingModel==="paid")     return f.price ? `RWF ${parseInt(f.price).toLocaleString()}` : "—";
    if (f.pricingModel==="donation") return f.minDonation ? `From RWF ${parseInt(f.minDonation).toLocaleString()}` : "Donation";
    if (f.pricingModel==="tiered")   return f.tiers[0]?.price ? `From RWF ${parseInt(f.tiers[0].price).toLocaleString()}` : "Tiered";
    return "—";
  };

  const MODELS = Object.entries(MODEL_META);

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Create New Event</h2>
      <p style={{ color:C.muted, fontSize:14, marginBottom:28 }}>Your event goes live instantly once published.</p>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:24, alignItems:"start", maxWidth:1000 }}>
        {/* ── LEFT COLUMN ── */}
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

          {/* BASIC INFO */}
          <div className="card" style={{ padding:"24px" }}>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15, marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ width:28, height:28, background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>📝</span>
              Basic Information
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div><label>Event Title *</label><input placeholder="e.g. Kigali Tech Summit 2026" value={f.title} onChange={e=>set("title",e.target.value)} /></div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div><label>Category</label>
                  <select value={f.cat} onChange={e=>set("cat",e.target.value)}>
                    {["Conference","Music","Sports","Fashion","Business","Food","Comedy","Gaming","Wedding","Government"].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label>Total Capacity</label><input type="number" placeholder="500" value={f.cap} onChange={e=>set("cap",e.target.value)} /></div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div><label>Event Date *</label><input type="date" value={f.date} onChange={e=>set("date",e.target.value)} /></div>
                <div><label>Start Time</label><input type="time" value={f.time} onChange={e=>set("time",e.target.value)} /></div>
              </div>
              <div><label>Venue / Location *</label><input placeholder="e.g. Kigali Convention Centre" value={f.venue} onChange={e=>set("venue",e.target.value)} /></div>
              <div><label>Event Description</label><textarea rows={3} placeholder="Describe your event — what to expect, who should come, what's included..." value={f.desc} onChange={e=>set("desc",e.target.value)} /></div>
            </div>
          </div>

          {/* PRICING MODEL SELECTOR */}
          <div className="card" style={{ padding:"24px" }}>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15, marginBottom:6, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ width:28, height:28, background:C.goldDim, border:`1px solid rgba(255,179,0,0.3)`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>💰</span>
              Pricing Model
            </div>
            <p style={{ color:C.muted, fontSize:13, marginBottom:20 }}>Choose how attendees access your event. You can change this at any time before publishing.</p>

            {/* Model grid */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,160px),1fr))", gap:10, marginBottom:24 }}>
              {MODELS.map(([key, m]) => (
                <div key={key} onClick={() => set("pricingModel", key)}
                  style={{ border:`2px solid ${f.pricingModel===key ? m.color : C.border}`, borderRadius:12, padding:"14px 12px", cursor:"pointer", background:f.pricingModel===key ? m.color+"18" : "transparent", transition:"all 0.2s", textAlign:"center", position:"relative" }}>
                  {f.pricingModel===key && (
                    <div style={{ position:"absolute", top:8, right:8, width:16, height:16, borderRadius:"50%", background:m.color, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                  )}
                  <div style={{ fontSize:24, marginBottom:6 }}>{m.icon}</div>
                  <div style={{ fontWeight:700, fontSize:12, color:f.pricingModel===key ? m.color : C.text, marginBottom:3 }}>{m.label}</div>
                  <div style={{ fontSize:10, color:C.muted, lineHeight:1.4 }}>{m.desc}</div>
                </div>
              ))}
            </div>

            {/* Active model config */}
            <div style={{ background:C.surface2, border:`1px solid ${meta.color}33`, borderRadius:12, padding:"20px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
                <span style={{ fontSize:18 }}>{meta.icon}</span>
                <span style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:14, color:meta.color }}>{meta.label}</span>
                <span style={{ fontSize:12, color:C.muted }}>— {meta.desc}</span>
              </div>

              {/* FREE */}
              {f.pricingModel==="free" && (
                <div style={{ fontSize:13, color:C.muted, background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:8, padding:"12px 14px" }}>
                  ✅ This event is completely free. Attendees register at no cost. You can still collect contact details and track attendance.
                </div>
              )}

              {/* PAID */}
              {f.pricingModel==="paid" && (
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div><label>Ticket Price (RWF) *</label><input type="number" placeholder="e.g. 25000" value={f.price} onChange={e=>set("price",e.target.value)} /></div>
                  <div style={{ fontSize:12, color:C.muted }}>💡 EventHub charges a 2.5% service fee per ticket sold. You can absorb this or pass it to attendees.</div>
                </div>
              )}

              {/* DONATION */}
              {f.pricingModel==="donation" && (
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div><label>Minimum Donation (RWF)</label><input type="number" placeholder="e.g. 2000" value={f.minDonation} onChange={e=>set("minDonation",e.target.value)} /></div>
                    <div><label>Suggested Amount (RWF)</label><input type="number" placeholder="e.g. 10000" value={f.suggestedDonation} onChange={e=>set("suggestedDonation",e.target.value)} /></div>
                  </div>
                  <div style={{ fontSize:12, color:C.muted }}>💝 Attendees choose their own contribution. Set a minimum to ensure venue costs are covered. Leave blank for fully open donation.</div>
                </div>
              )}

              {/* RSVP */}
              {f.pricingModel==="rsvp" && (
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div><label>RSVP Deadline</label><input type="date" value={f.rsvpDeadline} onChange={e=>set("rsvpDeadline",e.target.value)} /></div>
                  <div style={{ fontSize:12, color:C.muted }}>📋 Free entry but attendees must register in advance. Great for capacity management and contact collection. RSVPs close on the deadline date.</div>
                </div>
              )}

              {/* TIERED */}
              {f.pricingModel==="tiered" && (
                <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                  <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>🏆 Create multiple ticket tiers (e.g. General, VIP, Student). Each tier has its own price and quantity limit.</div>
                  {f.tiers.map((tier, i) => (
                    <div key={i} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:10, padding:"14px 16px" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                        <span style={{ fontWeight:700, fontSize:13 }}>Tier {i+1}</span>
                        {f.tiers.length > 1 && (
                          <button onClick={() => removeTier(i)} style={{ background:"none", border:"none", color:C.red, cursor:"pointer", fontSize:12, fontFamily:"DM Sans,sans-serif" }}>Remove</button>
                        )}
                      </div>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
                        <div><label>Tier Name</label><input placeholder="e.g. General" value={tier.name} onChange={e=>updateTier(i,"name",e.target.value)} /></div>
                        <div><label>Price (RWF)</label><input type="number" placeholder="e.g. 15000" value={tier.price} onChange={e=>updateTier(i,"price",e.target.value)} /></div>
                      </div>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                        <div><label>Quantity Available</label><input type="number" placeholder="e.g. 200" value={tier.qty} onChange={e=>updateTier(i,"qty",e.target.value)} /></div>
                        <div><label>Short Description</label><input placeholder="e.g. Standard access" value={tier.desc} onChange={e=>updateTier(i,"desc",e.target.value)} /></div>
                      </div>
                    </div>
                  ))}
                  {f.tiers.length < 5 && (
                    <button onClick={addTier} className="btn btn-ghost btn-sm" style={{ alignSelf:"flex-start", display:"flex", alignItems:"center", gap:6 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                      Add Another Tier
                    </button>
                  )}
                </div>
              )}

              {/* INVITE ONLY */}
              {f.pricingModel==="invite" && (
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div><label>Invite Code *</label>
                    <div style={{ position:"relative" }}>
                      <input placeholder="e.g. KIGALI2026" value={f.inviteCode} onChange={e=>set("inviteCode",e.target.value.toUpperCase())} style={{ paddingRight:100 }} />
                      <button onClick={() => set("inviteCode", Math.random().toString(36).substring(2,8).toUpperCase())}
                        style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:C.surface3, border:`1px solid ${C.border2}`, borderRadius:6, padding:"5px 10px", color:C.muted, fontSize:11, cursor:"pointer", fontFamily:"DM Sans,sans-serif" }}>
                        Generate
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize:12, color:C.muted }}>🔒 Only attendees with this exact code can register. Share the code privately with your invited guests. Codes are case-insensitive.</div>
                </div>
              )}
            </div>
          </div>

          {/* EXTRA OPTIONS */}
          <div className="card" style={{ padding:"24px" }}>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15, marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ width:28, height:28, background:"rgba(41,121,255,0.12)", border:"1px solid rgba(41,121,255,0.3)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>⚙️</span>
              Additional Options
            </div>

            {/* Service fee toggle — only relevant for paid/tiered/donation */}
            {["paid","tiered","donation"].includes(f.pricingModel) && (
              <Toggle
                on={f.showServiceFee}
                onToggle={() => set("showServiceFee", !f.showServiceFee)}
                label="Pass service fee to attendees"
                sublabel={f.showServiceFee ? "Attendees pay 2.5% on top — you receive the full ticket price" : "You absorb the 2.5% — attendees see no extra fees"}
              />
            )}

            {/* Early bird — paid and tiered only */}
            {["paid","tiered"].includes(f.pricingModel) && (
              <>
                <Toggle
                  on={f.enableEarlyBird}
                  onToggle={() => set("enableEarlyBird", !f.enableEarlyBird)}
                  label="Early bird discount"
                  sublabel="Offer a discounted price for early registrations"
                />
                {f.enableEarlyBird && (
                  <div style={{ background:C.surface2, borderRadius:10, padding:"14px 16px", marginTop:10, display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div><label>Early Bird Price (RWF)</label><input type="number" placeholder="e.g. 18000" value={f.earlyBirdPrice} onChange={e=>set("earlyBirdPrice",e.target.value)} /></div>
                    <div><label>Offer Ends</label><input type="date" value={f.earlyBirdDeadline} onChange={e=>set("earlyBirdDeadline",e.target.value)} /></div>
                  </div>
                )}
              </>
            )}

            {/* Group discount — paid and tiered only */}
            {["paid","tiered"].includes(f.pricingModel) && (
              <>
                <Toggle
                  on={f.enableGroupDiscount}
                  onToggle={() => set("enableGroupDiscount", !f.enableGroupDiscount)}
                  label="Group discount"
                  sublabel="Reward groups who register together"
                />
                {f.enableGroupDiscount && (
                  <div style={{ background:C.surface2, borderRadius:10, padding:"14px 16px", marginTop:10, display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div><label>Min Group Size</label><input type="number" placeholder="5" value={f.groupSize} onChange={e=>set("groupSize",e.target.value)} /></div>
                    <div><label>Discount (%)</label><input type="number" placeholder="20" value={f.groupDiscount} onChange={e=>set("groupDiscount",e.target.value)} /></div>
                  </div>
                )}
              </>
            )}

            {/* If no extra options shown */}
            {!["paid","tiered","donation"].includes(f.pricingModel) && !["paid","tiered"].includes(f.pricingModel) && (
              <div style={{ fontSize:13, color:C.muted, padding:"8px 0" }}>No additional options available for this pricing model.</div>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div style={{ display:"flex", gap:12 }}>
            <button className="btn btn-ghost" style={{ flex:1 }} onClick={onCancel}>Cancel</button>
            <button className="btn btn-green" style={{ flex:2, padding:"15px" }} onClick={onPublish}>Publish Event →</button>
          </div>
        </div>

        {/* ── RIGHT COLUMN: LIVE PREVIEW ── */}
        <div style={{ position:"sticky", top:80 }}>
          <div className="card" style={{ padding:"22px", border:`1px solid ${C.border2}` }}>
            <div style={{ fontSize:11, color:C.muted, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:14 }}>Live Preview</div>

            {/* Mini event card */}
            <div style={{ background:C.surface2, borderRadius:12, overflow:"hidden", marginBottom:18 }}>
              <div style={{ height:90, background:`linear-gradient(135deg,${meta.color}33,${meta.color}11)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:40 }}>🎉</div>
              <div style={{ padding:"14px 16px" }}>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:14, marginBottom:4, color:C.text }}>
                  {f.title || "Your Event Title"}
                </div>
                <div style={{ fontSize:12, color:C.muted, marginBottom:8 }}>
                  {f.date ? `📅 ${f.date}` : "📅 Date TBD"} · {f.venue || "📍 Venue TBD"}
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:10, color:C.muted }}>Price</div>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:16, color:["free","rsvp"].includes(f.pricingModel)?C.green:f.pricingModel==="invite"?C.red:C.gold }}>
                      {previewPrice()}
                    </div>
                  </div>
                  <span style={{ padding:"6px 12px", borderRadius:6, background:meta.color, color:"#000", fontSize:11, fontWeight:700 }}>
                    {f.pricingModel==="free"?"Register Free":f.pricingModel==="rsvp"?"RSVP Now":f.pricingModel==="invite"?"Enter Code":f.pricingModel==="donation"?"Donate & Attend":"Get Tickets"}
                  </span>
                </div>
              </div>
            </div>

            {/* Pricing summary */}
            <div style={{ fontSize:12, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Pricing Summary</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                <span style={{ color:C.muted }}>Model</span>
                <span style={{ display:"flex", alignItems:"center", gap:5, fontWeight:600, color:meta.color }}>{meta.icon} {meta.label}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                <span style={{ color:C.muted }}>Attendee pays</span>
                <span style={{ fontWeight:600 }}>{previewPrice()}</span>
              </div>
              {["paid","tiered","donation"].includes(f.pricingModel) && (
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                  <span style={{ color:C.muted }}>Service fee</span>
                  <span style={{ fontWeight:600, color:f.showServiceFee?C.text:C.green }}>{f.showServiceFee?"Added to price":"You absorb (2.5%)"}</span>
                </div>
              )}
              {f.enableEarlyBird && f.earlyBirdPrice && (
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                  <span style={{ color:C.muted }}>Early bird</span>
                  <span style={{ fontWeight:600, color:C.green }}>RWF {parseInt(f.earlyBirdPrice).toLocaleString()}</span>
                </div>
              )}
              {f.enableGroupDiscount && (
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                  <span style={{ color:C.muted }}>Group ({f.groupSize}+ people)</span>
                  <span style={{ fontWeight:600, color:C.green }}>{f.groupDiscount}% off</span>
                </div>
              )}
              {f.pricingModel==="tiered" && f.tiers.filter(t=>t.name&&t.price).length > 0 && (
                <>
                  <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:8, marginTop:4 }}>
                    <div style={{ fontSize:11, color:C.muted, marginBottom:6 }}>TICKET TIERS</div>
                    {f.tiers.filter(t=>t.name&&t.price).map((t,i)=>(
                      <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                        <span style={{ color:C.muted }}>{t.name}</span>
                        <span style={{ fontWeight:600 }}>RWF {parseInt(t.price).toLocaleString()}{t.qty?` · ${t.qty} avail.`:""}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div style={{ marginTop:16, padding:"12px 14px", background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:8, fontSize:12, color:C.muted, lineHeight:1.6 }}>
              🔒 All payments processed securely via MTN MoMo, Airtel Money, or card.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── STATUS HELPERS ────────────────────────────────────────────────
const NEG_STATUS = {
  pending:           { label:"Pending Review",    color:"#FFB300", bg:"rgba(255,179,0,0.12)",   border:"rgba(255,179,0,0.3)" },
  accepted:          { label:"Accepted ✓",         color:"#00C853", bg:"rgba(0,200,83,0.12)",    border:"rgba(0,200,83,0.3)" },
  rejected:          { label:"Declined",           color:"#FF3D57", bg:"rgba(255,61,87,0.12)",   border:"rgba(255,61,87,0.3)" },
  countered:         { label:"Counter-offer",      color:"#7C4DFF", bg:"rgba(124,77,255,0.12)",  border:"rgba(124,77,255,0.3)" },
  "organiser-review":{ label:"Awaiting Your Reply",color:"#2979FF", bg:"rgba(41,121,255,0.12)",  border:"rgba(41,121,255,0.3)" },
};

const StatusBadge = ({ status }) => {
  const s = NEG_STATUS[status] || NEG_STATUS.pending;
  return <span style={{ display:"inline-block", padding:"4px 10px", borderRadius:100, fontSize:11, fontWeight:700, letterSpacing:0.5, background:s.bg, color:s.color, border:`1px solid ${s.border}` }}>{s.label}</span>;
};

// ── FEE NEGOTIATION — ORGANISER VIEW ─────────────────────────────
function FeeNegotiationOrganiser({ showToast }) {
  const negotiations = useNegotiations();
  const [showNew, setShowNew] = useState(false);
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [form, setForm] = useState({ eventName:"", eventGross:"", requestedRate:"", reason:"" });

  const submitRequest = () => {
    if (!form.eventName || !form.requestedRate || !form.reason) { showToast("⚠️ Fill in all required fields."); return; }
    const rate = parseFloat(form.requestedRate);
    if (isNaN(rate) || rate <= 0) { showToast("⚠️ Enter a valid fee rate greater than 0%."); return; }
    NEG_STORE.add({
      id: Date.now(),
      orgName:       "Ireme Cloud Ltd.",
      orgEmail:      "contact@iremecloud.com",
      eventName:     form.eventName,
      eventGross:    parseInt(form.eventGross) || 0,
      currentRate:   2.5,
      requestedRate: rate,
      reason:        form.reason,
      status:        "pending",
      counterRate:   null,
      counterNote:   null,
      messages: [{ from:"organiser", text:form.reason, time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
      createdAt:     new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),
    });
    setForm({ eventName:"", eventGross:"", requestedRate:"", reason:"" });
    setShowNew(false);
    showToast("📨 Negotiation request submitted — EventHub will respond within 24 hours.");
  };

  const sendReply = (neg) => {
    if (!replyText.trim()) return;
    NEG_STORE.update(neg.id, {
      messages: [...neg.messages, { from:"organiser", text:replyText.trim(), time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
      status: "pending",
    });
    setReplyText(""); showToast("💬 Reply sent to EventHub.");
  };

  const acceptCounter = (neg) => {
    NEG_STORE.update(neg.id, {
      status: "accepted",
      currentRate: neg.counterRate,
      messages: [...neg.messages, { from:"organiser", text:`✅ Counter-offer of ${neg.counterRate}% accepted.`, time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
    });
    showToast(`✅ Counter-offer of ${neg.counterRate}% accepted! Your new rate is active.`);
    setSelected(null);
  };

  const declineCounter = (neg) => {
    NEG_STORE.update(neg.id, {
      status: "rejected",
      messages: [...neg.messages, { from:"organiser", text:"❌ Counter-offer declined.", time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
    });
    showToast("Counter-offer declined. Your rate stays at 2.5%.");
    setSelected(null);
  };

  // When an item is selected, pull fresh data from the store
  const selectedNeg = selected ? negotiations.find(n => n.id === selected) : null;

  const myNegs = negotiations.filter(n => n.orgEmail === "contact@iremecloud.com");
  const pendingCount = myNegs.filter(n => n.status === "countered" || n.status === "organiser-review").length;

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28, flexWrap:"wrap", gap:12 }}>
        <div>
          <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Fee Negotiation</h2>
          <p style={{ color:C.muted, fontSize:14 }}>Request a custom platform fee rate for specific events. EventHub will review and respond within 24 hours.</p>
        </div>
        <button className="btn btn-green btn-sm" onClick={() => setShowNew(true)}>+ New Request</button>
      </div>

      {/* Info banner */}
      <div style={{ background:C.goldDim, border:`1px solid rgba(255,179,0,0.3)`, borderRadius:12, padding:"16px 20px", marginBottom:28, display:"flex", gap:14, alignItems:"flex-start" }}>
        <span style={{ fontSize:22, flexShrink:0 }}>🤝</span>
        <div style={{ fontSize:13, color:C.muted, lineHeight:1.65 }}>
          <strong style={{ color:C.gold }}>How it works:</strong> The standard EventHub fee is <strong style={{ color:C.text }}>2.5%</strong>. There are <strong style={{ color:C.text }}>no limits</strong> — propose any rate you think is fair. EventHub can accept, decline, or send a counter-offer. Whatever both parties agree on is the final rate for that event.
        </div>
      </div>

      {pendingCount > 0 && (
        <div style={{ background:"rgba(41,121,255,0.1)", border:"1px solid rgba(41,121,255,0.3)", borderRadius:10, padding:"12px 18px", marginBottom:20, fontSize:13, color:C.blue }}>
          🔔 You have {pendingCount} negotiation{pendingCount>1?"s":""} awaiting your response.
        </div>
      )}

      {/* New Request Modal */}
      {showNew && (
        <div style={{ position:"fixed", inset:0, zIndex:900, background:"rgba(0,0,0,0.75)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div className="card" style={{ width:"100%", maxWidth:520, padding:"32px 28px", border:`1px solid ${C.border2}` }}>
            <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:4 }}>Request Custom Fee Rate</h3>
            <p style={{ color:C.muted, fontSize:13, marginBottom:24 }}>Be specific about your event and reason — a detailed request is more likely to be approved.</p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div><label>Event Name *</label><input placeholder="e.g. Kigali Tech Summit 2026" value={form.eventName} onChange={e=>setForm(f=>({...f,eventName:e.target.value}))} /></div>
              <div><label>Expected Gross Revenue (RWF)</label><input type="number" placeholder="e.g. 11250000" value={form.eventGross} onChange={e=>setForm(f=>({...f,eventGross:e.target.value}))} /></div>

              {/* Rate input — no limits, both parties agree freely */}
              <div>
                <label>Proposed Fee Rate (%) *
                  <span style={{ color:C.muted, fontWeight:400, textTransform:"none", letterSpacing:0, fontSize:11, marginLeft:6 }}>
                    Standard is 2.5% — enter any rate you and EventHub agree on
                  </span>
                </label>
                <div style={{ position:"relative" }}>
                  <input type="number" min="0.01" step="0.01" placeholder="e.g. 1.5"
                    value={form.requestedRate}
                    onChange={e=>setForm(f=>({...f,requestedRate:e.target.value}))}
                    style={{ paddingRight:36 }} />
                  <span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", color:C.muted, fontSize:14, fontWeight:700 }}>%</span>
                </div>
                {form.requestedRate && !isNaN(parseFloat(form.requestedRate)) && parseFloat(form.requestedRate) > 0 && (
                  <div style={{ marginTop:10, padding:"12px 14px", background: parseFloat(form.requestedRate) < 2.5 ? C.greenDim : parseFloat(form.requestedRate) > 2.5 ? "rgba(124,77,255,0.1)" : C.surface2, border:`1px solid ${parseFloat(form.requestedRate) < 2.5 ? C.greenMid : parseFloat(form.requestedRate) > 2.5 ? "rgba(124,77,255,0.3)" : C.border}`, borderRadius:8, fontSize:12, color:C.muted, lineHeight:1.65 }}>
                    {parseFloat(form.requestedRate) < 2.5 && <>
                      📉 <strong style={{ color:C.green }}>{form.requestedRate}%</strong> is below standard — you'd save <strong style={{ color:C.green }}>RWF {Math.round((parseInt(form.eventGross)||0)*(0.025-parseFloat(form.requestedRate)/100)).toLocaleString()}</strong> on this event.
                    </>}
                    {parseFloat(form.requestedRate) > 2.5 && <>
                      📈 <strong style={{ color:"#B39DDB" }}>{form.requestedRate}%</strong> is above standard — EventHub earns <strong style={{ color:"#B39DDB" }}>RWF {Math.round((parseInt(form.eventGross)||0)*(parseFloat(form.requestedRate)/100)).toLocaleString()}</strong>. Use for pre-agreed premium arrangements.
                    </>}
                    {parseFloat(form.requestedRate) === 2.5 && <>Standard rate of 2.5% — no change from default.</>}
                  </div>
                )}
              </div>

              <div><label>Reason for Request *</label><textarea rows={3} placeholder="Explain why a reduced fee is appropriate — event size, partnership history, marketing value, non-profit status, etc." value={form.reason} onChange={e=>setForm(f=>({...f,reason:e.target.value}))} /></div>
              <div style={{ display:"flex", gap:12 }}>
                <button className="btn btn-ghost" style={{ flex:1 }} onClick={() => setShowNew(false)}>Cancel</button>
                <button className="btn btn-green" style={{ flex:2, padding:"13px" }} onClick={submitRequest}>Submit Request →</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Negotiation Detail Modal */}
      {selectedNeg && (
        <div style={{ position:"fixed", inset:0, zIndex:900, background:"rgba(0,0,0,0.75)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div className="card" style={{ width:"100%", maxWidth:580, padding:"28px", border:`1px solid ${C.border2}`, maxHeight:"90vh", overflowY:"auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
              <div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, marginBottom:4 }}>{selectedNeg.eventName}</div>
                <StatusBadge status={selectedNeg.status} />
              </div>
              <button style={{ background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:18, padding:"0 4px" }} onClick={() => { setSelected(null); setReplyText(""); }}>✕</button>
            </div>

            {/* Fee comparison */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:20 }}>
              {[
                { label:"Standard Rate", val:"2.5%",                                  color:C.muted },
                { label:"Your Request",  val:`${selectedNeg.requestedRate}%`,          color:C.green },
                { label: selectedNeg.counterRate?"Counter-offer":"Potential Saving",
                  val:   selectedNeg.counterRate ? `${selectedNeg.counterRate}%`
                       : `RWF ${Math.round((selectedNeg.eventGross||0)*(0.025-selectedNeg.requestedRate/100)).toLocaleString()}`,
                  color:selectedNeg.counterRate?"#7C4DFF":C.gold },
              ].map(s => (
                <div key={s.label} style={{ background:C.surface2, borderRadius:10, padding:"12px 14px", textAlign:"center" }}>
                  <div style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:0.8, marginBottom:4 }}>{s.label}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:18, color:s.color }}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Counter-offer action */}
            {selectedNeg.status === "countered" && (
              <div style={{ background:"rgba(124,77,255,0.1)", border:"1px solid rgba(124,77,255,0.3)", borderRadius:10, padding:"16px 18px", marginBottom:16 }}>
                <div style={{ fontWeight:700, fontSize:14, marginBottom:6, color:"#B39DDB" }}>EventHub Counter-offer: {selectedNeg.counterRate}%</div>
                <div style={{ fontSize:13, color:C.muted, marginBottom:14 }}>{selectedNeg.counterNote}</div>
                <div style={{ display:"flex", gap:10 }}>
                  <button className="btn btn-green btn-sm" onClick={() => acceptCounter(selectedNeg)}>✓ Accept {selectedNeg.counterRate}%</button>
                  <button className="btn btn-sm" style={{ background:"rgba(255,61,87,0.12)", color:C.red, border:`1px solid rgba(255,61,87,0.3)`, borderRadius:6, padding:"9px 18px", cursor:"pointer", fontFamily:"DM Sans,sans-serif", fontWeight:600, fontSize:12 }} onClick={() => declineCounter(selectedNeg)}>✕ Decline</button>
                </div>
              </div>
            )}

            {/* Message thread */}
            <div style={{ fontSize:12, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Conversation</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16, maxHeight:220, overflowY:"auto" }}>
              {selectedNeg.messages.map((m, i) => (
                <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", flexDirection: m.from==="organiser"?"row-reverse":"row" }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background: m.from==="organiser"?C.greenDim:"rgba(124,77,255,0.15)", border:`1px solid ${m.from==="organiser"?C.greenMid:"rgba(124,77,255,0.3)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, flexShrink:0 }}>
                    {m.from==="organiser"?"🎪":"🛡️"}
                  </div>
                  <div style={{ maxWidth:"75%" }}>
                    <div style={{ background: m.from==="organiser"?C.greenDim:C.surface2, border:`1px solid ${m.from==="organiser"?C.greenMid:C.border}`, borderRadius:10, padding:"10px 14px", fontSize:13, lineHeight:1.6 }}>{m.text}</div>
                    <div style={{ fontSize:10, color:C.muted, marginTop:3, textAlign: m.from==="organiser"?"right":"left" }}>{m.from==="organiser"?"You":"EventHub"} · {m.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply box — only if not concluded */}
            {!["accepted","rejected"].includes(selectedNeg.status) && (
              <div style={{ display:"flex", gap:10 }}>
                <textarea rows={2} placeholder="Add a message..." value={replyText} onChange={e=>setReplyText(e.target.value)} style={{ flex:1, resize:"none", fontSize:13 }} />
                <button className="btn btn-green btn-sm" style={{ alignSelf:"flex-end", whiteSpace:"nowrap" }} onClick={() => sendReply(selectedNeg)}>Send →</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Negotiations list */}
      {myNegs.length === 0 ? (
        <div style={{ textAlign:"center", padding:"60px 20px", color:C.muted }}>
          <div style={{ fontSize:44, marginBottom:12 }}>🤝</div>
          <div style={{ fontSize:16, fontWeight:600, marginBottom:6 }}>No negotiations yet</div>
          <div style={{ fontSize:13 }}>Click "+ New Request" to propose a custom fee rate for an event.</div>
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {myNegs.map(neg => (
            <div key={neg.id} className="card" style={{ padding:"20px 22px", cursor:"pointer", border:`1px solid ${NEG_STATUS[neg.status]?.border||C.border}` }}
              onClick={() => { setSelected(neg.id); setReplyText(""); }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
                <div style={{ flex:1, minWidth:200 }}>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15, marginBottom:6 }}>{neg.eventName}</div>
                  <div style={{ color:C.muted, fontSize:12, marginBottom:10 }}>Submitted {neg.createdAt} · {neg.messages.length} message{neg.messages.length!==1?"s":""}</div>
                  <p style={{ fontSize:13, color:C.muted, lineHeight:1.5 }}>{neg.reason.slice(0,90)}{neg.reason.length>90?"…":""}</p>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <StatusBadge status={neg.status} />
                  <div style={{ display:"flex", gap:16, marginTop:10, justifyContent:"flex-end" }}>
                    <div style={{ textAlign:"center" }}>
                      <div style={{ fontSize:10, color:C.muted }}>Requested</div>
                      <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:16, color:C.green }}>{neg.requestedRate}%</div>
                    </div>
                    {neg.counterRate && (
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:"#7C4DFF" }}>Counter</div>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:16, color:"#7C4DFF" }}>{neg.counterRate}%</div>
                      </div>
                    )}
                    {neg.status==="accepted" && (
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:C.green }}>Agreed Rate</div>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:16, color:C.green }}>{neg.currentRate}%</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── FEE NEGOTIATION — ADMIN VIEW ──────────────────────────────────
function FeeNegotiationAdmin({ showToast }) {
  const negotiations = useNegotiations();
  const [selected, setSelected] = useState(null);
  const [counterRate, setCounterRate] = useState("");
  const [counterNote, setCounterNote] = useState("");
  const [replyText, setReplyText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = filterStatus === "all" ? negotiations : negotiations.filter(n => n.status === filterStatus);
  const pendingCount = negotiations.filter(n => n.status === "pending").length;
  const selectedNeg = selected ? negotiations.find(n => n.id === selected) : null;

  const accept = (neg) => {
    NEG_STORE.update(neg.id, {
      status: "accepted",
      currentRate: neg.requestedRate,
      messages: [...neg.messages, { from:"admin", text:`✅ Request approved. Your new fee rate of ${neg.requestedRate}% is now active for this event.`, time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
    });
    showToast(`✅ ${neg.requestedRate}% rate approved for ${neg.eventName}`);
    setSelected(null);
  };

  const reject = (neg) => {
    NEG_STORE.update(neg.id, {
      status: "rejected",
      messages: [...neg.messages, { from:"admin", text:"❌ Request declined. The standard 2.5% rate applies to this event.", time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
    });
    showToast("Request declined.");
    setSelected(null);
  };

  const sendCounter = (neg) => {
    const rate = parseFloat(counterRate);
    if (isNaN(rate) || rate <= 0) { showToast("⚠️ Enter a valid rate greater than 0%."); return; }
    if (!counterNote.trim()) { showToast("⚠️ Add a note explaining your counter-offer."); return; }
    NEG_STORE.update(neg.id, {
      status:      "countered",
      counterRate: rate,
      counterNote: counterNote.trim(),
      messages: [...neg.messages, { from:"admin", text:`💬 Counter-offer: ${rate}% — ${counterNote.trim()}`, time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
    });
    showToast(`Counter-offer of ${rate}% sent to ${neg.orgName}`);
    setCounterRate(""); setCounterNote(""); setSelected(null);
  };

  const sendAdminReply = (neg) => {
    if (!replyText.trim()) return;
    NEG_STORE.update(neg.id, {
      messages: [...neg.messages, { from:"admin", text:replyText.trim(), time: new Date().toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) }],
      status: "organiser-review",
    });
    setReplyText(""); showToast("💬 Message sent to organiser.");
  };

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24, flexWrap:"wrap", gap:12 }}>
        <div>
          <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Fee Negotiations</h2>
          <p style={{ color:C.muted, fontSize:13 }}>Review, counter-offer, accept or decline fee rate requests from organisers.</p>
        </div>
        {pendingCount > 0 && (
          <span style={{ background:"rgba(255,179,0,0.15)", border:"1px solid rgba(255,179,0,0.35)", borderRadius:100, padding:"6px 14px", fontSize:12, color:C.gold, fontWeight:700 }}>
            ⏳ {pendingCount} pending review
          </span>
        )}
      </div>

      {/* Filter pills */}
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {[["all","All"],["pending","Pending"],["countered","Countered"],["accepted","Accepted"],["rejected","Declined"]].map(([val,label]) => (
          <button key={val} onClick={() => setFilterStatus(val)} style={{ padding:"7px 16px", borderRadius:100, border:"1px solid", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans,sans-serif", transition:"all 0.2s",
            borderColor: filterStatus===val?"#7C4DFF":C.border,
            background:  filterStatus===val?"rgba(124,77,255,0.15)":"transparent",
            color:       filterStatus===val?"#B39DDB":C.muted,
          }}>{label} {val!=="all"&&`(${negotiations.filter(n=>n.status===val).length})`}</button>
        ))}
      </div>

      {/* Negotiation Detail */}
      {selectedNeg && (
        <div style={{ position:"fixed", inset:0, zIndex:900, background:"rgba(0,0,0,0.75)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div className="card" style={{ width:"100%", maxWidth:620, padding:"28px", border:"1px solid rgba(124,77,255,0.3)", maxHeight:"92vh", overflowY:"auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
              <div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, marginBottom:3 }}>{selectedNeg.eventName}</div>
                <div style={{ color:C.muted, fontSize:12, marginBottom:6 }}>From: {selectedNeg.orgName} ({selectedNeg.orgEmail})</div>
                <StatusBadge status={selectedNeg.status} />
              </div>
              <button style={{ background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:18, padding:"0 4px" }}
                onClick={() => { setSelected(null); setCounterRate(""); setCounterNote(""); setReplyText(""); }}>✕</button>
            </div>

            {/* Fee impact calculator */}
            <div style={{ background:C.surface2, borderRadius:12, padding:"16px 18px", marginBottom:20 }}>
              <div style={{ fontSize:12, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:12 }}>Fee Impact Calculator</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
                {[
                  { label:"Gross Revenue",     val:`RWF ${(selectedNeg.eventGross||0).toLocaleString()}`,                                    color:C.muted },
                  { label:"At 2.5% (standard)",val:`RWF ${Math.round((selectedNeg.eventGross||0)*0.025).toLocaleString()} EH fee`,            color:C.text },
                  { label:`At ${selectedNeg.requestedRate}% (requested)`, val:`RWF ${Math.round((selectedNeg.eventGross||0)*selectedNeg.requestedRate/100).toLocaleString()} EH fee`, color:C.green },
                ].map(s => (
                  <div key={s.label} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:10, color:C.muted, marginBottom:4 }}>{s.label}</div>
                    <div style={{ fontWeight:700, fontSize:13, color:s.color }}>{s.val}</div>
                  </div>
                ))}
              </div>
              {selectedNeg.eventGross > 0 && (
                <div style={{ marginTop:12, padding:"8px 12px", background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:6, fontSize:12, color:C.muted }}>
                  Revenue difference: You would earn{" "}
                  <strong style={{ color:C.red }}>RWF {Math.round((selectedNeg.eventGross||0)*(0.025-selectedNeg.requestedRate/100)).toLocaleString()} less</strong>{" "}
                  vs standard rate if approved.
                </div>
              )}
            </div>

            {/* Message thread */}
            <div style={{ fontSize:12, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Conversation</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16, maxHeight:200, overflowY:"auto" }}>
              {selectedNeg.messages.map((m, i) => (
                <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", flexDirection: m.from==="admin"?"row-reverse":"row" }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background: m.from==="admin"?"rgba(124,77,255,0.15)":C.greenDim, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, flexShrink:0 }}>
                    {m.from==="admin"?"🛡️":"🎪"}
                  </div>
                  <div style={{ maxWidth:"75%" }}>
                    <div style={{ background: m.from==="admin"?"rgba(124,77,255,0.12)":C.surface2, border:`1px solid ${m.from==="admin"?"rgba(124,77,255,0.25)":C.border}`, borderRadius:10, padding:"10px 14px", fontSize:13, lineHeight:1.6 }}>{m.text}</div>
                    <div style={{ fontSize:10, color:C.muted, marginTop:3, textAlign: m.from==="admin"?"right":"left" }}>{m.from==="admin"?"EventHub Admin":"Organiser"} · {m.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Admin actions — only if still active */}
            {["pending","organiser-review"].includes(selectedNeg.status) && (
              <>
                {/* Counter offer form */}
                <div style={{ background:C.surface2, borderRadius:10, padding:"16px", marginBottom:12 }}>
                  <div style={{ fontSize:12, color:"#B39DDB", fontWeight:700, marginBottom:10 }}>Send Counter-offer</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:10, marginBottom:10 }}>
                    <div>
                      <label>Counter Rate (%)</label>
                      <input type="number" step="0.01" min="0" placeholder="e.g. 2.0" value={counterRate} onChange={e=>setCounterRate(e.target.value)} />
                    </div>
                    <div>
                      <label>Counter-offer Note</label>
                      <input placeholder="Explain your offer..." value={counterNote} onChange={e=>setCounterNote(e.target.value)} />
                    </div>
                  </div>
                  <button style={{ background:"linear-gradient(135deg,#7C4DFF,#E040FB)", color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:13, cursor:"pointer" }}
                    onClick={() => sendCounter(selectedNeg)}>Send Counter-offer</button>
                </div>

                {/* Direct reply */}
                <div style={{ display:"flex", gap:10, marginBottom:12 }}>
                  <textarea rows={2} placeholder="Send a message without making a decision..." value={replyText} onChange={e=>setReplyText(e.target.value)} style={{ flex:1, resize:"none", fontSize:13 }} />
                  <button className="btn btn-ghost btn-sm" style={{ alignSelf:"flex-end" }} onClick={() => sendAdminReply(selectedNeg)}>Reply</button>
                </div>

                {/* Final decision */}
                <div style={{ display:"flex", gap:10 }}>
                  <button className="btn btn-green" style={{ flex:1, padding:"12px" }} onClick={() => accept(selectedNeg)}>
                    ✓ Approve {selectedNeg.requestedRate}%
                  </button>
                  <button className="btn btn-sm" style={{ flex:1, padding:"12px", background:"rgba(255,61,87,0.12)", color:C.red, border:`1px solid rgba(255,61,87,0.3)`, borderRadius:8, cursor:"pointer", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:14 }}
                    onClick={() => reject(selectedNeg)}>
                    ✕ Decline
                  </button>
                </div>
              </>
            )}
            {selectedNeg.status === "countered" && (
              <div style={{ padding:"12px 14px", background:"rgba(124,77,255,0.1)", border:"1px solid rgba(124,77,255,0.3)", borderRadius:8, fontSize:13, color:"#B39DDB", textAlign:"center" }}>
                Counter-offer of {selectedNeg.counterRate}% sent — awaiting organiser's response.
              </div>
            )}
            {["accepted","rejected"].includes(selectedNeg.status) && (
              <div style={{ padding:"12px 14px", background: selectedNeg.status==="accepted"?C.greenDim:"rgba(255,61,87,0.1)", border:`1px solid ${selectedNeg.status==="accepted"?C.greenMid:"rgba(255,61,87,0.3)"}`, borderRadius:8, fontSize:13, color: selectedNeg.status==="accepted"?C.green:C.red, textAlign:"center" }}>
                {selectedNeg.status==="accepted" ? `✅ Approved at ${selectedNeg.requestedRate}%` : "❌ Declined — standard 2.5% applies"}
              </div>
            )}
          </div>
        </div>
      )}

      {/* List */}
      {filtered.length === 0 ? (
        <div style={{ textAlign:"center", padding:"60px 20px", color:C.muted }}>
          <div style={{ fontSize:44, marginBottom:12 }}>🤝</div>
          <div>No {filterStatus !== "all" ? filterStatus : ""} negotiations found.</div>
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {filtered.map(neg => (
            <div key={neg.id} className="card" style={{ padding:"20px 22px", cursor:"pointer", border:`1px solid ${NEG_STATUS[neg.status]?.border||C.border}` }}
              onClick={() => { setSelected(neg.id); setCounterRate(""); setCounterNote(""); setReplyText(""); }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
                <div style={{ flex:1, minWidth:200 }}>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15, marginBottom:3 }}>{neg.eventName}</div>
                  <div style={{ color:C.muted, fontSize:12, marginBottom:8 }}>{neg.orgName} · {neg.createdAt} · {neg.messages.length} message{neg.messages.length!==1?"s":""}</div>
                  <p style={{ fontSize:12, color:C.muted, lineHeight:1.5 }}>{neg.reason.slice(0,80)}{neg.reason.length>80?"…":""}</p>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <StatusBadge status={neg.status} />
                  <div style={{ display:"flex", gap:14, marginTop:10, justifyContent:"flex-end" }}>
                    <div style={{ textAlign:"center" }}>
                      <div style={{ fontSize:10, color:C.muted }}>Requested</div>
                      <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, color:C.green }}>{neg.requestedRate}%</div>
                    </div>
                    {neg.counterRate && (
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:"#7C4DFF" }}>Counter</div>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17, color:"#7C4DFF" }}>{neg.counterRate}%</div>
                      </div>
                    )}
                    <div style={{ textAlign:"center" }}>
                      <div style={{ fontSize:10, color:C.muted }}>Revenue Impact</div>
                      <div style={{ fontWeight:700, fontSize:13, color:C.red }}>−RWF {Math.round((neg.eventGross||0)*(0.025-neg.requestedRate/100)).toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── SETTINGS SUB-FORMS ───────────────────────────────────────────
function SettingsProfileForm({ onSave }) {
  const [d, setD] = useState({ name:"Ireme Cloud Ltd.", email:"contact@iremecloud.com", phone:"+250 788 000 000", website:"www.iremecloud.com" });
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <div><label>Organisation Name</label><input value={d.name} onChange={e=>setD(p=>({...p,name:e.target.value}))} /></div>
      <div><label>Contact Email</label><input value={d.email} onChange={e=>setD(p=>({...p,email:e.target.value}))} /></div>
      <div><label>Phone Number</label><input value={d.phone} onChange={e=>setD(p=>({...p,phone:e.target.value}))} /></div>
      <div><label>Website</label><input value={d.website} onChange={e=>setD(p=>({...p,website:e.target.value}))} /></div>
      <button className="btn btn-green" style={{ alignSelf:"flex-start", padding:"11px 24px" }} onClick={onSave}>Save Changes</button>
    </div>
  );
}
function SettingsPayoutForm({ onSave }) {
  const [method, setMethod] = useState("momo");
  const [num, setNum] = useState("078 XXX XXXX");
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <div><label>Preferred Payout Method</label>
        <select value={method} onChange={e=>setMethod(e.target.value)}>
          <option value="momo">MTN Mobile Money</option><option value="airtel">Airtel Money</option><option value="bank">Bank Transfer</option>
        </select>
      </div>
      <div><label>{method==="bank"?"Account Number":"Mobile Money Number"}</label><input value={num} onChange={e=>setNum(e.target.value)} /></div>
      <button className="btn btn-green" style={{ alignSelf:"flex-start", padding:"11px 24px" }} onClick={onSave}>Update Payout</button>
    </div>
  );
}
function SettingsPasswordForm({ onSave }) {
  const [d, setD] = useState({ cur:"", nw:"", conf:"" });
  const [err, setErr] = useState("");
  const handle = () => {
    if (!d.cur) { setErr("Enter your current password."); return; }
    if (d.nw.length < 6) { setErr("New password must be at least 6 characters."); return; }
    if (d.nw !== d.conf) { setErr("Passwords don't match."); return; }
    setErr(""); setD({cur:"",nw:"",conf:""}); onSave();
  };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <div><label>Current Password</label><input type="password" placeholder="••••••••" value={d.cur} onChange={e=>setD(p=>({...p,cur:e.target.value}))} /></div>
      <div><label>New Password</label><input type="password" placeholder="••••••••" value={d.nw} onChange={e=>setD(p=>({...p,nw:e.target.value}))} /></div>
      <div><label>Confirm New Password</label><input type="password" placeholder="••••••••" value={d.conf} onChange={e=>setD(p=>({...p,conf:e.target.value}))} /></div>
      {err && <div style={{ fontSize:12, color:C.red }}>{err}</div>}
      <button className="btn btn-green" style={{ alignSelf:"flex-start", padding:"11px 24px" }} onClick={handle}>Change Password</button>
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────────
function Dashboard({ account, onLogout }) {
  const [tab, setTab] = useState("overview");
  const [toast, setToast] = useState("");
  const [events, setEvents] = useState([EVENTS[0], EVENTS[1], EVENTS[5]]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [attendeeList, setAttendeeList] = useState([
    { name:"Jean Paul Mutabazi", event:"Kigali Tech Summit", type:"VIP",     checkin:"09:14 AM", status:"Checked In" },
    { name:"Amina Uwase",        event:"Kigali Tech Summit", type:"General", checkin:"—",        status:"Pending" },
    { name:"Eric Habimana",      event:"Giants of Africa",   type:"General", checkin:"10:02 AM", status:"Checked In" },
    { name:"Claire Ingabire",    event:"Giants of Africa",   type:"VIP",     checkin:"09:55 AM", status:"Checked In" },
    { name:"David Nkurunziza",   event:"Kigali Tech Summit", type:"General", checkin:"—",        status:"Pending" },
    { name:"Alice Mukamana",     event:"Kigali Jazz Fest",   type:"General", checkin:"—",        status:"Registered" },
  ]);
  const [form, setForm] = useState({
    title:"", cat:"Conference", date:"", time:"18:00", venue:"", cap:"", desc:"",
    // Pricing model
    pricingModel:"paid",   // "free" | "paid" | "donation" | "rsvp" | "tiered" | "invite"
    price:"",              // base price for "paid"
    minDonation:"",        // min for "donation"
    suggestedDonation:"",  // suggested for "donation"
    tiers:[
      { name:"General", price:"", qty:"", desc:"Standard access" },
      { name:"VIP",     price:"", qty:"", desc:"Premium experience" },
    ],
    rsvpDeadline:"",       // deadline for "rsvp"
    inviteCode:"",         // code for "invite"
    showServiceFee: true,  // pass fee to attendee or absorb
    enableEarlyBird: false,
    earlyBirdPrice:"",
    earlyBirdDeadline:"",
    enableGroupDiscount: false,
    groupSize:"5",
    groupDiscount:"20",
  });
  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(""),3000); };

  const handleCreate = () => {
    if (!form.title||!form.date||!form.venue){showToast("⚠️ Fill in title, date, and venue."); return;}
    // Derive display price from model
    let displayPrice = 0;
    if (form.pricingModel==="paid") displayPrice = parseInt(form.price)||0;
    else if (form.pricingModel==="tiered") displayPrice = parseInt(form.tiers[0]?.price)||0;
    else if (form.pricingModel==="donation") displayPrice = parseInt(form.minDonation)||0;
    setEvents(prev => [{
      id:Date.now(), title:form.title, cat:form.cat, date:form.date, time:form.time,
      venue:form.venue, price:displayPrice, image:"🎉", color:C.green, tickets:0,
      cap:parseInt(form.cap)||200, hot:false, desc:form.desc, tags:[form.cat],
      pricingModel:form.pricingModel,
    }, ...prev]);
    setForm({ title:"", cat:"Conference", date:"", time:"18:00", venue:"", cap:"", desc:"",
      pricingModel:"paid", price:"", minDonation:"", suggestedDonation:"",
      tiers:[{name:"General",price:"",qty:"",desc:"Standard access"},{name:"VIP",price:"",qty:"",desc:"Premium experience"}],
      rsvpDeadline:"", inviteCode:"", showServiceFee:true,
      enableEarlyBird:false, earlyBirdPrice:"", earlyBirdDeadline:"",
      enableGroupDiscount:false, groupSize:"5", groupDiscount:"20",
    });
    showToast("✅ Event published!"); setTab("my-events");
  };

  const navItems = [
    { id:"overview",     icon:"📊", label:"Overview" },
    { id:"create",       icon:"➕", label:"Create Event" },
    { id:"my-events",    icon:"🎪", label:"My Events" },
    { id:"attendees",    icon:"👥", label:"Attendees" },
    { id:"analytics",    icon:"📈", label:"Analytics" },
    { id:"revenue",      icon:"💰", label:"Revenue" },
    { id:"negotiate",    icon:"🤝", label:"Fee Negotiation" },
    { id:"settings",     icon:"⚙️", label:"Settings" },
  ];

  // Fee-aware stat cards — organiser sees NET numbers
  const statCards = [
    { label:"Tickets Sold",    val:"1,847",                                   icon:"🎟️", color:C.green,    change:"+12%" },
    { label:"You Receive",     val:`RWF ${fmt(FIN.ytd.net)}`,                 icon:"💚", color:C.green,    change:"+18% vs last month", sub:"After 2.5% EventHub fee" },
    { label:"Active Events",   val:events.length,                             icon:"🎪", color:C.blue,     change:`${events.length} live` },
    { label:"Avg. Attendance", val:"78%",                                     icon:"👥", color:"#E040FB",  change:"On track" },
  ];

  const attendees = attendeeList;

  return (
    <div className="page-body" style={{ paddingTop:64, minHeight:"100vh", display:"flex" }}>
      {/* Sidebar */}
      <div className="dash-sidebar" style={{ width:240, background:C.surface, borderRight:`1px solid ${C.border}`, minHeight:"calc(100vh - 64px)", position:"sticky", top:64, flexShrink:0 }}>
        <div style={{ padding:"24px 20px 20px", borderBottom:`1px solid ${C.border}` }}>
          <div style={{ fontSize:11, color:C.muted, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>Organizer</div>
          <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15 }}>{account?.org || account?.name || "Ireme Cloud Ltd."}</div>
          <div style={{ fontSize:12, color:C.muted, marginTop:2 }}>{account?.email || ""}</div>
          <span className="badge badge-green" style={{ marginTop:8, fontSize:10 }}>{account?.plan || "Professional"} Plan</span>
        </div>
        <div style={{ padding:"12px 10px" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setTab(item.id)} style={{ display:"flex", alignItems:"center", gap:12, width:"100%", padding:"11px 14px", borderRadius:10, border:"none", background:tab===item.id?C.greenDim:"transparent", color:tab===item.id?C.green:C.muted, fontWeight:tab===item.id?700:400, fontSize:14, cursor:"pointer", transition:"all 0.2s", marginBottom:2, fontFamily:"DM Sans,sans-serif", textAlign:"left", borderLeft:tab===item.id?`2px solid ${C.green}`:"2px solid transparent" }}>
              <span style={{ fontSize:16 }}>{item.icon}</span>{item.label}
            </button>
          ))}
        </div>
        <div style={{ padding:"16px 20px", borderTop:`1px solid ${C.border}`, marginTop:"auto" }}>
          <button style={{ display:"flex", alignItems:"center", gap:10, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:13, fontFamily:"DM Sans,sans-serif" }}>
            <span style={{ width:16, height:16 }}>{I.logout}</span> Sign Out
          </button>
        </div>
      </div>

      {/* Mobile tab bar */}
      <div className="dash-tabs" style={{ display:"none", position:"fixed", top:64, left:0, right:0, zIndex:600, background:C.surface, borderBottom:`1px solid ${C.border}`, overflowX:"auto", WebkitOverflowScrolling:"touch", scrollbarWidth:"none" }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setTab(item.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2, padding:"10px 16px", border:"none", flexShrink:0, background:"transparent", color:tab===item.id?C.green:C.muted, fontSize:10, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans,sans-serif", borderBottom:tab===item.id?`2px solid ${C.green}`:"2px solid transparent", transition:"all 0.2s" }}>
            <span style={{ fontSize:16 }}>{item.icon}</span>{item.label}
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="dash-content" style={{ flex:1, padding:"32px 36px", overflowX:"hidden", minWidth:0 }}>

        {/* OVERVIEW */}
        {tab==="overview" && (
          <div className="fade-in">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)" }}>Good morning! 👋</h2>
                <p style={{ color:C.muted, fontSize:14, marginTop:4 }}>Here's your event performance overview for today.</p>
              </div>
              <button className="btn btn-green btn-sm" onClick={() => setTab("create")}>+ Create Event</button>
            </div>
            <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:32, marginTop:24 }}>
              {statCards.map(s => (
                <div key={s.label} className="card" style={{ padding:"18px 16px", borderTop:`2px solid ${s.color}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontSize:11, color:C.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:0.8, marginBottom:8 }}>{s.label}</div>
                      <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(16px,2.5vw,22px)", color:s.color }}>{s.val}</div>
                      <div style={{ fontSize:11, color:C.green, marginTop:4 }}>↑ {s.change}</div>
                      {s.sub && <div style={{ fontSize:10, color:C.muted, marginTop:3 }}>{s.sub}</div>}
                    </div>
                    <span style={{ fontSize:24 }}>{s.icon}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent sales chart (visual) */}
            <div className="card" style={{ padding:"24px 20px", marginBottom:24 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16 }}>Ticket Sales — Last 7 Days</h3>
                <span className="badge badge-green">Live</span>
              </div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
                {[40,65,45,80,55,90,72].map((h,i) => (
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                    <div style={{ width:"100%", height:`${h}%`, background:`linear-gradient(to top,${C.green},${C.green}66)`, borderRadius:"4px 4px 0 0", minHeight:4 }} />
                    <div style={{ fontSize:10, color:C.muted }}>{"SMTWTFS"[i]}</div>
                  </div>
                ))}
              </div>
            </div>

            <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:14 }}>Your Active Events</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {events.map(ev => {
                const sold = pct(ev.tickets,ev.cap);
                return (
                  <div key={ev.id} className="card" style={{ padding:"16px 20px", display:"flex", gap:14, alignItems:"center", flexWrap:"wrap" }}>
                    <div style={{ fontSize:28, flexShrink:0 }}>{ev.image}</div>
                    <div style={{ flex:1, minWidth:180 }}>
                      <div style={{ fontWeight:700, fontSize:14, marginBottom:2 }}>{ev.title}</div>
                      <div style={{ color:C.muted, fontSize:12 }}>📅 {ev.date} · 📍 {ev.venue}</div>
                      <div style={{ height:4, background:C.surface3, borderRadius:2, marginTop:8, maxWidth:200 }}>
                        <div style={{ height:"100%", width:`${sold}%`, background:sold>80?C.red:C.green, borderRadius:2 }} />
                      </div>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:15, color:C.green }}>{fmtRWF(ev.price)}</div>
                      <div style={{ fontSize:11, color:C.muted }}>{sold}% sold · {fmt(ev.cap-ev.tickets)} left</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CREATE */}
        {tab==="create" && (
          <CreateEventForm
            form={form} setForm={setForm}
            onPublish={handleCreate}
            onCancel={() => setTab("overview")}
          />
        )}

        {/* MY EVENTS */}
        {tab==="my-events" && (
          <div className="fade-in">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, flexWrap:"wrap", gap:12 }}>
              <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)" }}>My Events</h2>
              <button className="btn btn-green btn-sm" onClick={() => setTab("create")}>+ New Event</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {events.map(ev => {
                const sold = pct(ev.tickets,ev.cap);
                return (
                  <div key={ev.id} className="card" style={{ padding:"20px 22px" }}>
                    <div style={{ display:"flex", gap:16, alignItems:"flex-start", flexWrap:"wrap" }}>
                      <div style={{ fontSize:36, flexShrink:0 }}>{ev.image}</div>
                      <div style={{ flex:1, minWidth:200 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4, flexWrap:"wrap" }}>
                          <span style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16 }}>{ev.title}</span>
                          <span className="badge badge-green">Active</span>
                        </div>
                        <div style={{ color:C.muted, fontSize:13, marginBottom:12 }}>📅 {ev.date} · {ev.time} · 📍 {ev.venue}</div>
                        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                          <div style={{ flex:1, height:6, background:C.surface3, borderRadius:3, maxWidth:200 }}>
                            <div style={{ height:"100%", width:`${sold}%`, background:sold>80?C.red:C.green, borderRadius:3 }} />
                          </div>
                          <span style={{ fontSize:12, color:C.muted, whiteSpace:"nowrap" }}>{fmt(ev.tickets)}/{fmt(ev.cap)} sold ({sold}%)</span>
                        </div>
                      </div>
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:18, color:ev.price===0?C.green:C.text }}>{fmtRWF(ev.price)}</div>
                        <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>per ticket</div>
                        <div style={{ display:"flex", gap:8, marginTop:12, justifyContent:"flex-end" }}>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:11 }} onClick={() => { setEditingEvent(ev); setTab("edit-event"); }}>✏️ Edit</button>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:11 }} onClick={() => setTab("analytics")}>📊 Analytics</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* EDIT EVENT */}
        {tab==="edit-event" && editingEvent && (
          <div className="fade-in">
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setTab("my-events")}>← Back</button>
              <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(18px,3vw,24px)" }}>Edit: {editingEvent.title}</h2>
            </div>
            <div className="card" style={{ padding:"24px", maxWidth:640 }}>
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                <div><label>Event Title</label><input defaultValue={editingEvent.title} onChange={e => setEditingEvent(ev => ({...ev, title:e.target.value}))} /></div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  <div><label>Event Date</label><input type="date" defaultValue={editingEvent.date} /></div>
                  <div><label>Start Time</label><input type="time" defaultValue={editingEvent.time} /></div>
                </div>
                <div><label>Venue</label><input defaultValue={editingEvent.venue} onChange={e => setEditingEvent(ev => ({...ev, venue:e.target.value}))} /></div>
                <div><label>Ticket Price (RWF)</label><input type="number" defaultValue={editingEvent.price} onChange={e => setEditingEvent(ev => ({...ev, price:parseInt(e.target.value)||0}))} /></div>
                <div><label>Capacity</label><input type="number" defaultValue={editingEvent.cap} onChange={e => setEditingEvent(ev => ({...ev, cap:parseInt(e.target.value)||100}))} /></div>
                <div><label>Description</label><textarea rows={3} defaultValue={editingEvent.desc} /></div>
                <div style={{ display:"flex", gap:12 }}>
                  <button className="btn btn-ghost" style={{ flex:1 }} onClick={() => setTab("my-events")}>Cancel</button>
                  <button className="btn btn-green" style={{ flex:2, padding:"13px" }} onClick={() => {
                    setEvents(prev => prev.map(e => e.id===editingEvent.id ? {...e,...editingEvent} : e));
                    showToast("✅ Event updated!"); setTab("my-events");
                  }}>Save Changes →</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ATTENDEES */}
        {tab==="attendees" && (
          <div className="fade-in">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, flexWrap:"wrap", gap:12 }}>
              <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)" }}>Attendee Management</h2>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <span className="badge badge-green">● {attendeeList.filter(a=>a.status==="Checked In").length} checked in</span>
                <button className="btn btn-ghost btn-sm" style={{ display:"flex", alignItems:"center", gap:6 }}
                  onClick={() => showToast("📸 QR scanner opened — point camera at attendee's ticket")}>
                  {I.qr} Scan QR
                </button>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {attendeeList.map((a,i) => (
                <div key={i} className="card" style={{ padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
                  <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                    <div style={{ width:38, height:38, borderRadius:"50%", background:C.surface2, border:`1px solid ${C.border2}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>👤</div>
                    <div>
                      <div style={{ fontWeight:600, fontSize:14 }}>{a.name}</div>
                      <div style={{ color:C.muted, fontSize:12 }}>{a.event} · {a.checkin}</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"center" }}>
                    <span className={`badge ${a.type==="VIP"?"badge-gold":"badge-blue"}`}>{a.type}</span>
                    <span className={`badge ${a.status==="Checked In"?"badge-green":a.status==="Pending"?"badge-red":"badge-blue"}`}>{a.status}</span>
                    {a.status !== "Checked In" ? (
                      <button className="btn btn-green btn-sm" style={{ fontSize:11 }}
                        onClick={() => {
                          const now = new Date();
                          const timeStr = now.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"});
                          setAttendeeList(list => list.map((att,idx) => idx===i ? {...att, status:"Checked In", checkin:timeStr} : att));
                          showToast(`✅ ${a.name} checked in`);
                        }}>
                        Check In ✓
                      </button>
                    ) : (
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:11, color:C.muted }}
                        onClick={() => {
                          setAttendeeList(list => list.map((att,idx) => idx===i ? {...att, status:"Pending", checkin:"—"} : att));
                          showToast(`↩️ ${a.name} check-in reversed`);
                        }}>
                        Undo
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {tab==="analytics" && (
          <div className="fade-in">
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:24 }}>Analytics</h2>
            <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
              {[
                { label:"Page Views", val:"12,847", change:"+24%", icon:"👁️" },
                { label:"Conversion Rate", val:"4.2%", change:"+0.8%", icon:"📈" },
                { label:"Avg. Order Value", val:"RWF 28K", change:"+6%", icon:"💳" },
                { label:"Repeat Buyers", val:"34%", change:"+5%", icon:"🔄" },
              ].map(s => (
                <div key={s.label} className="card" style={{ padding:"16px" }}>
                  <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
                  <div style={{ fontSize:11, color:C.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:0.8, marginBottom:6 }}>{s.label}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(16px,2vw,20px)" }}>{s.val}</div>
                  <div style={{ fontSize:11, color:C.green, marginTop:3 }}>↑ {s.change}</div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding:"24px 20px", marginBottom:20 }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:20 }}>Sales by Category</h3>
              {[
                { cat:"Conference", pct:42, rev:"RWF 10.3M" },
                { cat:"Sports", pct:28, rev:"RWF 6.9M" },
                { cat:"Music", pct:18, rev:"RWF 4.4M" },
                { cat:"Fashion", pct:8, rev:"RWF 2.0M" },
                { cat:"Other", pct:4, rev:"RWF 1.0M" },
              ].map(r => (
                <div key={r.cat} style={{ marginBottom:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:13 }}>
                    <span style={{ fontWeight:500 }}>{r.cat}</span>
                    <span style={{ color:C.green, fontWeight:700 }}>{r.rev} <span style={{ color:C.muted, fontWeight:400 }}>({r.pct}%)</span></span>
                  </div>
                  <div style={{ height:6, background:C.surface3, borderRadius:3 }}>
                    <div style={{ height:"100%", width:`${r.pct}%`, background:`linear-gradient(90deg,${C.green},${C.green}88)`, borderRadius:3 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding:"24px 20px" }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:20 }}>Top Traffic Sources</h3>
              {[["Direct / App","38%"],["Social Media","29%"],["Search Engines","18%"],["Referrals","15%"]].map(([s,p])=>(
                <div key={s} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${C.border}`, fontSize:14 }}>
                  <span style={{ color:C.muted }}>{s}</span><span style={{ fontWeight:700, color:C.green }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVENUE — organiser sees their NET, with EventHub fee shown transparently */}
        {tab==="revenue" && (
          <div className="fade-in">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Revenue</h2>
                <p style={{ color:C.muted, fontSize:13 }}>EventHub deducts a <strong style={{ color:C.gold }}>2.5% service fee</strong> from each sale automatically. All figures below show your net payout.</p>
              </div>
              <div style={{ background:C.goldDim, border:`1px solid rgba(255,179,0,0.3)`, borderRadius:10, padding:"10px 16px", fontSize:12, color:C.gold, fontWeight:600, textAlign:"right", whiteSpace:"nowrap" }}>
                Platform Fee: 2.5% per ticket
              </div>
            </div>

            {/* Top stats — organiser's net view */}
            <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
              {[
                { label:"You Received (This Month)", gross:FIN.thisMonth.gross, net:FIN.thisMonth.net,  fee:FIN.thisMonth.ehFee,  icon:"📈", up:true },
                { label:"You Received (Last Month)", gross:FIN.lastMonth.gross, net:FIN.lastMonth.net,  fee:FIN.lastMonth.ehFee,  icon:"📊", up:false },
                { label:"You Received (YTD)",        gross:FIN.ytd.gross,       net:FIN.ytd.net,        fee:FIN.ytd.ehFee,        icon:"💰", up:true },
                { label:"Pending Payout",            gross:FIN.pending.gross,   net:FIN.pending.net,    fee:FIN.pending.ehFee,    icon:"⏳", up:false },
              ].map(s => (
                <div key={s.label} className="card" style={{ padding:"18px 16px", borderTop:`2px solid ${s.up?C.green:C.muted}` }}>
                  <div style={{ fontSize:22, marginBottom:8 }}>{s.icon}</div>
                  <div style={{ fontSize:11, color:C.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:0.8, marginBottom:6 }}>{s.label}</div>
                  {/* Big number = NET (what organiser gets) */}
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(14px,2vw,18px)", color:C.green }}>RWF {fmt(s.net)}</div>
                  {s.up && <div style={{ fontSize:10, color:C.green, marginTop:2 }}>↑ 18% vs last period</div>}
                  {/* Transparent fee breakdown */}
                  <div style={{ marginTop:10, paddingTop:10, borderTop:`1px solid ${C.border}` }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, marginBottom:3 }}>
                      <span style={{ color:C.muted }}>Gross collected</span>
                      <span style={{ color:C.muted }}>RWF {fmt(s.gross)}</span>
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:11 }}>
                      <span style={{ color:C.red }}>EventHub fee (2.5%)</span>
                      <span style={{ color:C.red }}>− RWF {fmt(s.fee)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Revenue by event — net view */}
            <div className="card" style={{ padding:"24px 20px", marginBottom:20 }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:6 }}>Revenue by Event</h3>
              <p style={{ color:C.muted, fontSize:12, marginBottom:20 }}>Green = your net payout · Red = EventHub fee deducted automatically</p>
              {FIN.byEvent.map(r => (
                <div key={r.name} style={{ marginBottom:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6, flexWrap:"wrap", gap:6 }}>
                    <div>
                      <span style={{ fontWeight:600, fontSize:14 }}>{r.name}</span>
                      <span style={{ fontSize:11, color:C.muted, marginLeft:8 }}>{fmt(r.tickets)} tickets</span>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <span style={{ fontWeight:800, color:C.green, fontSize:14 }}>RWF {fmt(r.net)}</span>
                      <span style={{ fontSize:11, color:C.muted, marginLeft:6 }}>you receive</span>
                    </div>
                  </div>
                  {/* Stacked bar: net (green) + fee (red) */}
                  <div style={{ height:8, background:C.surface3, borderRadius:4, overflow:"hidden", display:"flex" }}>
                    <div style={{ height:"100%", width:`${(r.net/r.gross)*100}%`, background:C.green, borderRadius:"4px 0 0 4px" }} />
                    <div style={{ height:"100%", flex:1, background:C.red }} />
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:4, fontSize:11 }}>
                    <span style={{ color:C.green }}>Your net: RWF {fmt(r.net)}</span>
                    <span style={{ color:C.red }}>Fee: RWF {fmt(r.ehFee)}</span>
                  </div>
                </div>
              ))}
              {/* Legend */}
              <div style={{ display:"flex", gap:20, marginTop:8, padding:"12px 0", borderTop:`1px solid ${C.border}` }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12 }}><div style={{ width:12, height:12, borderRadius:2, background:C.green }} /><span style={{ color:C.muted }}>Your payout</span></div>
                <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12 }}><div style={{ width:12, height:12, borderRadius:2, background:C.red }} /><span style={{ color:C.muted }}>EventHub fee (2.5%)</span></div>
              </div>
            </div>

            {/* Payout schedule */}
            <div className="card" style={{ padding:"24px 20px" }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:6 }}>Payout Schedule</h3>
              <p style={{ color:C.muted, fontSize:12, marginBottom:20 }}>Payouts are processed after the EventHub 2.5% fee is deducted from the gross amount collected.</p>
              {/* Header */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 100px", gap:8, padding:"8px 0", borderBottom:`1px solid ${C.border}`, marginBottom:8 }}>
                {["Date","Gross Collected","EventHub Fee","Your Payout","Status"].map(h => (
                  <div key={h} style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:0.8 }}>{h}</div>
                ))}
              </div>
              {FIN.payouts.map(p => (
                <div key={p.date} style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 100px", gap:8, padding:"14px 0", borderBottom:`1px solid ${C.border}`, alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:600, fontSize:13 }}>{p.date}</div>
                    <div style={{ fontSize:11, color:C.muted }}>{p.method}</div>
                  </div>
                  <div style={{ fontSize:13, color:C.muted }}>RWF {fmt(p.gross)}</div>
                  <div style={{ fontSize:13, color:C.red }}>− RWF {fmt(p.ehFee)}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:14, color:C.green }}>RWF {fmt(p.net)}</div>
                  <span className={`badge ${p.status==="Paid"?"badge-green":"badge-gold"}`} style={{ justifySelf:"start" }}>{p.status}</span>
                </div>
              ))}
              <div style={{ marginTop:16, padding:"12px 14px", background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:8, fontSize:12, color:C.muted }}>
                💡 Payouts are sent automatically within 24 hours after the event ends. The EventHub 2.5% fee is deducted from the gross total collected before funds are transferred.
              </div>
            </div>
          </div>
        )}

        {/* FEE NEGOTIATION */}
        {tab==="negotiate" && <FeeNegotiationOrganiser showToast={showToast} />}

        {/* SETTINGS */}
        {tab==="settings" && (
          <div className="fade-in">
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:24 }}>Account Settings</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:20, maxWidth:600 }}>
              <div className="card" style={{ padding:"24px" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:16 }}>Organisation Profile</h3>
                <SettingsProfileForm onSave={() => showToast("✅ Profile saved successfully!")} />
              </div>
              <div className="card" style={{ padding:"24px" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:16 }}>Payout Settings</h3>
                <SettingsPayoutForm onSave={() => showToast("✅ Payout settings updated!")} />
              </div>
              <div className="card" style={{ padding:"24px" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:4 }}>Current Plan</h3>
                <p style={{ color:C.muted, fontSize:13, marginBottom:16 }}>You're on the <strong style={{ color:C.green }}>Professional</strong> plan — RWF 49/mo.</p>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast("📋 Opening plan comparison...")}>View Plans</button>
                  <button className="btn btn-green btn-sm" onClick={() => showToast("🚀 Redirecting to Enterprise upgrade...")}>Upgrade to Enterprise</button>
                </div>
              </div>
              <div className="card" style={{ padding:"24px" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:16 }}>Change Password</h3>
                <SettingsPasswordForm onSave={() => showToast("🔒 Password changed successfully!")} />
              </div>
            </div>
          </div>
        )}
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

// ── LOGIN + REGISTER SCREEN ───────────────────────────────────────
function LoginScreen({ role, onLogin, onBack }) {
  const [mode, setMode]       = useState("login");
  const isAdmin               = role === "admin";
  const accentColor           = isAdmin ? "#7C4DFF" : C.green;
  const [email, setEmail]     = useState("");
  const [pass, setPass]       = useState("");
  const [err, setErr]         = useState("");
  const [loading, setLoading] = useState(false);
  const [reg, setReg]         = useState({ name:"", org:"", email:"", pass:"", confirm:"" });
  const [regErr, setRegErr]   = useState("");
  const [regOk, setRegOk]     = useState(false);

  const ADMIN = { email:"admin@eventhub.rw", password:"admin2026" };

  const handleLogin = () => {
    setErr("");
    if (!email || !pass) { setErr("Please enter your email and password."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (isAdmin) {
        if (email.trim() === ADMIN.email && pass === ADMIN.password) onLogin({ email, name:"Admin", isAdmin:true });
        else setErr("Invalid email or password. Please try again.");
      } else {
        const account = ORG_STORE.find(email.trim());
        if (account && account.password === pass) onLogin(account);
        else setErr("Invalid email or password. Please try again.");
      }
    }, 900);
  };

  const handleRegister = () => {
    setRegErr("");
    if (!reg.name || !reg.org || !reg.email || !reg.pass || !reg.confirm) { setRegErr("Please fill in all fields."); return; }
    if (!/\S+@\S+\.\S+/.test(reg.email)) { setRegErr("Enter a valid email address."); return; }
    if (reg.pass.length < 6) { setRegErr("Password must be at least 6 characters."); return; }
    if (reg.pass !== reg.confirm) { setRegErr("Passwords don't match."); return; }
    if (ORG_STORE.exists(reg.email)) { setRegErr("An account with this email already exists. Please sign in."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      ORG_STORE.add({ name:reg.name, org:reg.org, email:reg.email.toLowerCase().trim(), password:reg.pass, plan:"Starter", joined:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}) });
      setRegOk(true);
    }, 1000);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, background: isAdmin ? "radial-gradient(ellipse at 30% 50%, rgba(124,77,255,0.15) 0%, transparent 60%)" : "radial-gradient(ellipse at 30% 50%, rgba(0,200,83,0.12) 0%, transparent 60%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`, backgroundSize:"48px 48px", opacity:0.3, pointerEvents:"none" }} />

      <div style={{ width:"100%", maxWidth:460, position:"relative", zIndex:1 }}>
        <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:13, fontFamily:"DM Sans,sans-serif", marginBottom:28, padding:0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          Back to home
        </button>

        <div className="card" style={{ padding:"36px 32px", border:`1px solid ${isAdmin?"rgba(124,77,255,0.3)":C.border2}` }}>
          {/* Logo */}
          <div style={{ textAlign:"center", marginBottom:24 }}>
            <div style={{ width:54, height:54, background: isAdmin ? "linear-gradient(135deg,#7C4DFF,#E040FB)" : `linear-gradient(135deg,${C.green},#00E676)`, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, margin:"0 auto 12px", boxShadow:`0 8px 24px ${accentColor}44` }}>
              {isAdmin ? "🛡️" : "🎪"}
            </div>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:22, marginBottom:3 }}>
              {isAdmin ? "EventHub Admin" : mode==="register" ? "Create Your Account" : "Organiser Portal"}
            </div>
            <div style={{ color:C.muted, fontSize:13 }}>
              {isAdmin ? "Platform management & analytics" : mode==="register" ? "Join EventHub Rwanda as an event organiser" : "Sign in to manage your events"}
            </div>
          </div>

          {/* Tab toggle — organiser only */}
          {!isAdmin && (
            <div style={{ display:"flex", background:C.surface2, borderRadius:10, padding:4, marginBottom:24 }}>
              {[["login","Sign In"],["register","Create Account"]].map(([m,label]) => (
                <button key={m} onClick={() => { setMode(m); setErr(""); setRegErr(""); setRegOk(false); }}
                  style={{ flex:1, padding:"9px", borderRadius:8, border:"none", fontFamily:"DM Sans,sans-serif", fontWeight:600, fontSize:13, cursor:"pointer", transition:"all 0.2s",
                    background: mode===m ? accentColor : "transparent", color: mode===m ? "#000" : C.muted }}>
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* ── REGISTER ── */}
          {!isAdmin && mode==="register" && (
            regOk ? (
              <div style={{ textAlign:"center", padding:"16px 0" }}>
                <div style={{ fontSize:52, marginBottom:14 }}>🎉</div>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:8 }}>Account Created!</h3>
                <p style={{ color:C.muted, fontSize:14, lineHeight:1.65, marginBottom:24 }}>
                  Welcome, <strong style={{ color:C.text }}>{reg.name}</strong>! You can now sign in with your credentials.
                </p>
                <button className="btn btn-green btn-full" onClick={() => { setMode("login"); setEmail(reg.email); setRegOk(false); }}>Sign In Now →</button>
              </div>
            ) : (
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                  <div><label>Full Name *</label><input placeholder="Jean Paul Mutabazi" value={reg.name} onChange={e=>setReg(r=>({...r,name:e.target.value}))} /></div>
                  <div><label>Organisation *</label><input placeholder="Company name" value={reg.org} onChange={e=>setReg(r=>({...r,org:e.target.value}))} /></div>
                </div>
                <div><label>Email Address *</label><input type="email" placeholder="you@company.rw" value={reg.email} onChange={e=>setReg(r=>({...r,email:e.target.value}))} /></div>
                <div>
                  <label>Password * <span style={{ color:C.muted, fontWeight:400, textTransform:"none", letterSpacing:0, fontSize:11 }}>min. 6 characters</span></label>
                  <input type="password" placeholder="Choose a strong password" value={reg.pass} onChange={e=>setReg(r=>({...r,pass:e.target.value}))} />
                  {reg.pass && (
                    <div style={{ marginTop:6 }}>
                      <div style={{ height:3, borderRadius:2, background:C.surface3, overflow:"hidden" }}>
                        <div style={{ height:"100%", borderRadius:2, transition:"all 0.3s",
                          width: reg.pass.length < 6?"25%":reg.pass.length < 10?"60%":"100%",
                          background: reg.pass.length < 6?C.red:reg.pass.length < 10?C.gold:C.green }} />
                      </div>
                      <div style={{ fontSize:10, color:C.muted, marginTop:3 }}>{reg.pass.length<6?"Too short":reg.pass.length<10?"Good":"Strong ✓"}</div>
                    </div>
                  )}
                </div>
                <div>
                  <label>Confirm Password *</label>
                  <input type="password" placeholder="Repeat your password" value={reg.confirm} onChange={e=>setReg(r=>({...r,confirm:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&handleRegister()} style={{ borderColor:reg.confirm&&reg.pass!==reg.confirm?C.red:undefined }} />
                  {reg.confirm && reg.pass!==reg.confirm && <div style={{ fontSize:11, color:C.red, marginTop:4 }}>Passwords don't match</div>}
                </div>
                {regErr && <div style={{ background:"rgba(255,61,87,0.1)", border:"1px solid rgba(255,61,87,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:C.red }}>{regErr}</div>}
                <button onClick={handleRegister} disabled={loading}
                  style={{ background:`linear-gradient(135deg,${C.green},#00E676)`, color:"#000", border:"none", borderRadius:8, padding:"14px", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:15, cursor:"pointer", marginTop:4, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                  {loading ? <><span style={{ width:16,height:16,border:"2px solid rgba(0,0,0,0.2)",borderTopColor:"#000",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite" }} />Creating...</> : "Create Account →"}
                </button>
                <div style={{ textAlign:"center", fontSize:11, color:C.muted }}>Your account starts on the <strong style={{ color:C.text }}>Starter plan</strong> — free to use.</div>
              </div>
            )
          )}

          {/* ── LOGIN ── */}
          {(isAdmin || mode==="login") && !regOk && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div><label>Email Address</label><input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} style={{ borderColor:err?C.red:undefined }} /></div>
              <div><label>Password</label><input type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} style={{ borderColor:err?C.red:undefined }} /></div>
              {err && <div style={{ background:"rgba(255,61,87,0.1)", border:"1px solid rgba(255,61,87,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:C.red }}>{err}</div>}
              <button onClick={handleLogin} disabled={loading}
                style={{ background:isAdmin?"linear-gradient(135deg,#7C4DFF,#E040FB)":`linear-gradient(135deg,${C.green},#00E676)`, color:isAdmin?"#fff":"#000", border:"none", borderRadius:8, padding:"14px", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:15, cursor:"pointer", marginTop:4, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                {loading ? <><span style={{ width:16,height:16,border:`2px solid ${isAdmin?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.2)"}`,borderTopColor:isAdmin?"#fff":"#000",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite" }} />Signing in...</> : "Sign In →"}
              </button>
            </div>
          )}
        </div>

        <div style={{ textAlign:"center", marginTop:16, fontSize:12, color:C.muted }}>
          {isAdmin ? "Restricted access — EventHub staff only" : mode==="login" ? "New here? Switch to Create Account above." : "Already registered? Switch to Sign In above."}
        </div>
      </div>
    </div>
  );
}

// ── ROLE SELECTION SCREEN ─────────────────────────────────────────
function RoleSelect({ onSelect }) {
  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"20px", position:"relative", overflow:"hidden" }}>
      {/* BG */}
      <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`, backgroundSize:"48px 48px", opacity:0.3, pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"20%", left:"30%", width:500, height:500, background:`radial-gradient(circle,${C.greenDim},transparent)`, borderRadius:"50%", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"20%", right:"20%", width:400, height:400, background:"radial-gradient(circle,rgba(124,77,255,0.08),transparent)", borderRadius:"50%", pointerEvents:"none" }} />

      <div style={{ position:"relative", zIndex:1, textAlign:"center", maxWidth:700, width:"100%" }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:40 }}>
          <div style={{ width:48, height:48, background:`linear-gradient(135deg,${C.green},#00E676)`, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:24, color:"#000" }}>E</div>
          <div style={{ textAlign:"left" }}>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:22, lineHeight:1 }}>EventHub</div>
            <div style={{ fontSize:11, color:C.green, fontWeight:700, letterSpacing:3, textTransform:"uppercase" }}>Rwanda</div>
          </div>
        </div>

        <h1 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,48px)", letterSpacing:"-0.02em", marginBottom:12, lineHeight:1.1 }}>
          Welcome back.<br />Who are you?
        </h1>
        <p style={{ color:C.muted, fontSize:15, marginBottom:48 }}>Choose your portal to continue.</p>

        {/* Role cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,280px),1fr))", gap:20, marginBottom:40 }}>
          {/* Public / Attendee */}
          <div className="card card-hover" style={{ padding:"32px 28px", cursor:"pointer", textAlign:"left", border:`1px solid ${C.border2}` }}
            onClick={() => onSelect("public")}>
            <div style={{ width:52, height:52, background:`linear-gradient(135deg,${C.blue}33,${C.blue}11)`, border:`1px solid ${C.blue}44`, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, marginBottom:18 }}>🎟️</div>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:6 }}>I'm an Attendee</div>
            <div style={{ color:C.muted, fontSize:13, lineHeight:1.65, marginBottom:20 }}>Browse events, buy tickets, and discover what's happening across Rwanda.</div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {["Discover & buy tickets","Search events near you","View your booking history"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.muted }}>
                  <span style={{ color:C.blue, width:14, height:14 }}>{I.check}</span>{f}
                </div>
              ))}
            </div>
            <button className="btn btn-ghost btn-full" style={{ marginTop:24, borderColor:C.blue, color:C.blue }}>Browse Events →</button>
          </div>

          {/* Organiser */}
          <div className="card card-hover" style={{ padding:"32px 28px", cursor:"pointer", textAlign:"left", border:`1px solid ${C.greenMid}` }}
            onClick={() => onSelect("organiser")}>
            <div style={{ width:52, height:52, background:C.greenDim, border:`1px solid ${C.greenMid}`, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, marginBottom:18 }}>🎪</div>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:6 }}>I'm an Organiser</div>
            <div style={{ color:C.muted, fontSize:13, lineHeight:1.65, marginBottom:20 }}>Create events, sell tickets with MoMo, manage attendees, and track your revenue.</div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {["Create & publish events","Sell tickets + collect MoMo","Real-time analytics & payouts"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.muted }}>
                  <span style={{ color:C.green, width:14, height:14 }}>{I.check}</span>{f}
                </div>
              ))}
            </div>
            <button className="btn btn-green btn-full" style={{ marginTop:24 }}>Go to Organiser Portal →</button>
          </div>

          {/* Admin */}
          <div className="card card-hover" style={{ padding:"32px 28px", cursor:"pointer", textAlign:"left", border:"1px solid rgba(124,77,255,0.3)" }}
            onClick={() => onSelect("admin")}>
            <div style={{ width:52, height:52, background:"rgba(124,77,255,0.12)", border:"1px solid rgba(124,77,255,0.3)", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, marginBottom:18 }}>🛡️</div>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:6 }}>EventHub Admin</div>
            <div style={{ color:C.muted, fontSize:13, lineHeight:1.65, marginBottom:20 }}>Platform management, all organisers, fee tracking, and system configuration.</div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {["All events & organisers","Platform fee income","System settings & users"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.muted }}>
                  <span style={{ color:"#7C4DFF", width:14, height:14 }}>{I.check}</span>{f}
                </div>
              ))}
            </div>
            <button style={{ marginTop:24, width:"100%", background:"linear-gradient(135deg,#7C4DFF,#E040FB)", color:"#fff", border:"none", borderRadius:8, padding:"13px", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:14, cursor:"pointer" }}>Staff Access Only →</button>
          </div>
        </div>

        <div style={{ fontSize:12, color:C.muted }}>
          EventHub Rwanda · By Ireme Cloud Ltd. · Kigali 🇷🇼
        </div>
      </div>
    </div>
  );
}

// ── ADMIN DASHBOARD ───────────────────────────────────────────────
function AdminDashboard({ onLogout }) {
  const [tab, setTab]   = useState("overview");
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  // Fee config state (editable)
  const [feeRate, setFeeRate]           = useState("2.5");
  const [minPayout, setMinPayout]       = useState("50000");
  const [payoutTiming, setPayoutTiming] = useState("24 hours after event");

  // Admin team state
  const [adminTeam, setAdminTeam] = useState([
    "admin@eventhub.rw", "ops@eventhub.rw", "finance@eventhub.rw"
  ]);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [showAddAdmin,  setShowAddAdmin]  = useState(false);

  // Invite organiser state
  const [showInvite,      setShowInvite]      = useState(false);
  const [inviteEmail,     setInviteEmail]     = useState("");
  const [invitePlan,      setInvitePlan]      = useState("Professional");

  // Organisers list (mutable for approve/suspend)
  const [organisers, setOrganisers] = useState([
    { name:"Ireme Cloud Ltd.",  email:"contact@iremecloud.com", events:3, gross:24600000, plan:"Professional", status:"Active",  joined:"Jan 2026" },
    { name:"Kigali Events Co.", email:"info@kigalievents.rw",   events:5, gross:18200000, plan:"Enterprise",   status:"Active",  joined:"Nov 2025" },
    { name:"Rwanda Sports Hub", email:"admin@rwandasports.rw",  events:2, gross:9400000,  plan:"Professional", status:"Active",  joined:"Feb 2026" },
    { name:"Cultural Arts RW",  email:"hello@culturalarts.rw",  events:1, gross:2100000,  plan:"Starter",      status:"Active",  joined:"Mar 2026" },
    { name:"Amahoro Weddings",  email:"weddings@amahoro.rw",    events:4, gross:6800000,  plan:"Professional", status:"Pending", joined:"Apr 2026" },
  ].map(o => ({ ...o, net: Math.round(o.gross*(1-EH_FEE_RATE)), ehFee: Math.round(o.gross*EH_FEE_RATE) })));

  const allOrganisers = organisers;
  const totalGross  = organisers.reduce((a,o) => a+o.gross, 0);
  const totalFees   = organisers.reduce((a,o) => a+o.ehFee, 0);
  const totalNet    = organisers.reduce((a,o) => a+o.net,   0);

  const approveOrg  = email => { setOrganisers(list => list.map(o => o.email===email ? {...o, status:"Active"}    : o)); showToast("✅ Organiser approved!"); };
  const suspendOrg  = email => { setOrganisers(list => list.map(o => o.email===email ? {...o, status:"Suspended"} : o)); showToast("⛔ Organiser suspended."); };
  const removeOrg   = email => { setOrganisers(list => list.filter(o => o.email!==email)); showToast("🗑️ Organiser removed."); };

  const navItems = [
    { id:"overview",     icon:"📊", label:"Overview" },
    { id:"events",       icon:"🎪", label:"All Events" },
    { id:"organisers",   icon:"👤", label:"Organisers" },
    { id:"negotiations", icon:"🤝", label:"Negotiations" },
    { id:"finance",      icon:"💜", label:"Fee Income" },
    { id:"payouts",      icon:"💸", label:"Payouts" },
    { id:"settings",     icon:"⚙️", label:"Platform Settings" },
  ];

  return (
    <div style={{ minHeight:"100vh", display:"flex" }}>
      {/* Sidebar */}
      <div className="dash-sidebar" style={{ width:240, background:"#080B18", borderRight:"1px solid rgba(124,77,255,0.15)", minHeight:"100vh", position:"sticky", top:0, flexShrink:0, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"24px 20px 20px", borderBottom:"1px solid rgba(124,77,255,0.15)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
            <div style={{ width:34, height:34, background:"linear-gradient(135deg,#7C4DFF,#E040FB)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🛡️</div>
            <div>
              <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:14 }}>EventHub</div>
              <div style={{ fontSize:9, color:"#7C4DFF", fontWeight:700, letterSpacing:2, textTransform:"uppercase" }}>Admin Panel</div>
            </div>
          </div>
          <span style={{ background:"rgba(124,77,255,0.15)", color:"#B39DDB", border:"1px solid rgba(124,77,255,0.3)", borderRadius:100, padding:"3px 10px", fontSize:10, fontWeight:700, letterSpacing:0.5 }}>SUPER ADMIN</span>
        </div>
        <div style={{ padding:"12px 10px", flex:1 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setTab(item.id)} style={{ display:"flex", alignItems:"center", gap:12, width:"100%", padding:"11px 14px", borderRadius:10, border:"none", background:tab===item.id?"rgba(124,77,255,0.15)":"transparent", color:tab===item.id?"#B39DDB":C.muted, fontWeight:tab===item.id?700:400, fontSize:14, cursor:"pointer", transition:"all 0.2s", marginBottom:2, fontFamily:"DM Sans,sans-serif", textAlign:"left", borderLeft:tab===item.id?"2px solid #7C4DFF":"2px solid transparent" }}>
              <span style={{ fontSize:16 }}>{item.icon}</span>{item.label}
            </button>
          ))}
        </div>
        <div style={{ padding:"16px 20px", borderTop:"1px solid rgba(124,77,255,0.15)" }}>
          <button onClick={onLogout} style={{ display:"flex", alignItems:"center", gap:10, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:13, fontFamily:"DM Sans,sans-serif" }}>
            <span style={{ width:16, height:16 }}>{I.logout}</span> Sign Out
          </button>
        </div>
      </div>

      {/* Mobile tab bar */}
      <div className="dash-tabs" style={{ display:"none", position:"fixed", top:0, left:0, right:0, zIndex:600, background:"#080B18", borderBottom:"1px solid rgba(124,77,255,0.15)", overflowX:"auto", WebkitOverflowScrolling:"touch", scrollbarWidth:"none" }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setTab(item.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2, padding:"10px 14px", border:"none", flexShrink:0, background:"transparent", color:tab===item.id?"#B39DDB":C.muted, fontSize:10, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans,sans-serif", borderBottom:tab===item.id?"2px solid #7C4DFF":"2px solid transparent", transition:"all 0.2s" }}>
            <span style={{ fontSize:16 }}>{item.icon}</span>{item.label}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="dash-content" style={{ flex:1, padding:"32px 36px", overflowX:"hidden", minWidth:0 }}>

        {/* ADMIN OVERVIEW */}
        {tab==="overview" && (
          <div className="fade-in">
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Platform Overview</h2>
            <p style={{ color:C.muted, fontSize:14, marginBottom:28 }}>Real-time snapshot of all activity across EventHub Rwanda.</p>

            <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
              {[
                { label:"Total Gross Volume",      val:`RWF ${fmt(totalGross)}`,  icon:"💰", color:"#7C4DFF" },
                { label:"EventHub Fee Income",     val:`RWF ${fmt(totalFees)}`,   icon:"💜", color:"#E040FB" },
                { label:"Paid to Organisers",      val:`RWF ${fmt(totalNet)}`,    icon:"✅", color:C.green   },
                { label:"Active Organisers",        val:allOrganisers.filter(o=>o.status==="Active").length, icon:"👤", color:C.gold },
              ].map(s => (
                <div key={s.label} className="card" style={{ padding:"18px 16px", borderTop:`2px solid ${s.color}` }}>
                  <div style={{ fontSize:26, marginBottom:8 }}>{s.icon}</div>
                  <div style={{ fontSize:11, color:C.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:0.8, marginBottom:6 }}>{s.label}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(14px,2vw,20px)", color:s.color }}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Revenue split visual */}
            <div className="card" style={{ padding:"24px 20px", marginBottom:20 }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:6 }}>Platform Revenue Split</h3>
              <p style={{ color:C.muted, fontSize:12, marginBottom:20 }}>Of every RWF collected, 97.5% goes to the organiser and 2.5% goes to EventHub.</p>
              <div style={{ height:32, borderRadius:8, overflow:"hidden", display:"flex", marginBottom:12 }}>
                <div style={{ width:`${(1-EH_FEE_RATE)*100}%`, background:`linear-gradient(90deg,${C.green},${C.green}aa)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#000" }}>97.5% Organiser</div>
                <div style={{ flex:1, background:"linear-gradient(90deg,#7C4DFF,#E040FB)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#fff" }}>2.5%</div>
              </div>
              <div style={{ display:"flex", gap:20 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12 }}><div style={{ width:12, height:12, borderRadius:2, background:C.green }} /><span style={{ color:C.muted }}>Organiser payout (97.5%)</span></div>
                <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12 }}><div style={{ width:12, height:12, borderRadius:2, background:"#7C4DFF" }} /><span style={{ color:C.muted }}>EventHub fee (2.5%)</span></div>
              </div>
            </div>

            {/* Recent activity */}
            <div className="card" style={{ padding:"24px 20px" }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:20 }}>Recent Platform Activity</h3>
              {[
                { time:"2 min ago",  action:"New event published",     who:"Ireme Cloud Ltd.",   detail:"Kigali Tech Summit 2026",       color:C.green },
                { time:"14 min ago", action:"Payout processed",         who:"Kigali Events Co.",  detail:"RWF 3,900,000 via Bank Transfer", color:"#7C4DFF" },
                { time:"1 hr ago",   action:"New organiser registered", who:"Amahoro Weddings",   detail:"Professional plan",             color:C.gold },
                { time:"2 hrs ago",  action:"Ticket sales milestone",   who:"Rwanda Sports Hub",  detail:"1,000 tickets sold",            color:C.blue },
                { time:"5 hrs ago",  action:"Fee collected",            who:"EventHub Platform",  detail:`RWF ${fmt(FIN.thisMonth.ehFee)} this month`, color:"#E040FB" },
              ].map((a,i) => (
                <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start", padding:"12px 0", borderBottom:`1px solid ${C.border}` }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:a.color, marginTop:5, flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:13 }}>{a.action}</div>
                    <div style={{ color:C.muted, fontSize:12 }}>{a.who} · {a.detail}</div>
                  </div>
                  <div style={{ fontSize:11, color:C.muted, flexShrink:0 }}>{a.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ALL EVENTS */}
        {tab==="events" && (
          <div className="fade-in">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)" }}>All Events</h2>
                <p style={{ color:C.muted, fontSize:13 }}>{EVENTS.length} events across all organisers</p>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <span className="badge badge-green">{EVENTS.filter(e=>e.hot).length} Hot</span>
                <span className="badge badge-gold">{EVENTS.length} Total</span>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {EVENTS.map(ev => {
                const sold = pct(ev.tickets, ev.cap);
                const gross = ev.price * ev.tickets;
                const { ehFee, net } = calcFees(gross);
                return (
                  <div key={ev.id} className="card" style={{ padding:"16px 20px", display:"flex", gap:14, alignItems:"center", flexWrap:"wrap" }}>
                    <div style={{ fontSize:28, flexShrink:0 }}>{ev.image}</div>
                    <div style={{ flex:1, minWidth:180 }}>
                      <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap", marginBottom:3 }}>
                        <span style={{ fontWeight:700, fontSize:14 }}>{ev.title}</span>
                        <span className="badge" style={{ background:`${ev.color}22`, color:ev.color, border:`1px solid ${ev.color}44`, fontSize:10 }}>{ev.cat}</span>
                      </div>
                      <div style={{ color:C.muted, fontSize:12 }}>📅 {ev.date} · 📍 {ev.venue}</div>
                    </div>
                    <div style={{ display:"flex", gap:16, flexWrap:"wrap", alignItems:"center" }}>
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:C.muted }}>Tickets</div>
                        <div style={{ fontWeight:700, fontSize:13 }}>{fmt(ev.tickets)}/{fmt(ev.cap)}</div>
                      </div>
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:C.muted }}>Gross</div>
                        <div style={{ fontWeight:700, fontSize:13, color:C.muted }}>RWF {fmt(gross)}</div>
                      </div>
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:"#7C4DFF" }}>EH Fee</div>
                        <div style={{ fontWeight:800, fontSize:13, color:"#7C4DFF" }}>RWF {fmt(ehFee)}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ALL ORGANISERS */}
        {tab==="organisers" && (
          <div className="fade-in">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)" }}>Organisers</h2>
                <p style={{ color:C.muted, fontSize:13 }}>{organisers.length} registered · {organisers.filter(o=>o.status==="Active").length} active</p>
              </div>
              <button className="btn btn-sm" style={{ background:"linear-gradient(135deg,#7C4DFF,#E040FB)", color:"#fff", border:"none" }}
                onClick={() => setShowInvite(true)}>
                + Invite Organiser
              </button>
            </div>

            {/* Invite modal */}
            {showInvite && (
              <div style={{ position:"fixed", inset:0, zIndex:900, background:"rgba(0,0,0,0.7)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
                <div className="card" style={{ width:"100%", maxWidth:440, padding:"32px 28px", border:"1px solid rgba(124,77,255,0.3)" }}>
                  <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:20, marginBottom:4 }}>Invite Organiser</h3>
                  <p style={{ color:C.muted, fontSize:13, marginBottom:24 }}>They'll receive an email with login instructions.</p>
                  <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                    <div><label>Organiser Email *</label><input type="email" placeholder="contact@company.rw" value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} /></div>
                    <div><label>Starting Plan</label>
                      <select value={invitePlan} onChange={e=>setInvitePlan(e.target.value)}>
                        {["Starter","Professional","Enterprise"].map(p=><option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div style={{ display:"flex", gap:12, marginTop:8 }}>
                      <button className="btn btn-ghost" style={{ flex:1 }} onClick={() => { setShowInvite(false); setInviteEmail(""); }}>Cancel</button>
                      <button className="btn btn-sm" style={{ flex:2, background:"linear-gradient(135deg,#7C4DFF,#E040FB)", color:"#fff", border:"none", padding:"13px", fontSize:14, fontWeight:700, borderRadius:8, cursor:"pointer" }}
                        onClick={() => {
                          if (!inviteEmail) return;
                          showToast(`📧 Invite sent to ${inviteEmail}!`);
                          setShowInvite(false); setInviteEmail("");
                        }}>
                        Send Invite →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {organisers.map(o => (
                <div key={o.email} className="card" style={{ padding:"18px 22px" }}>
                  <div style={{ display:"flex", gap:14, alignItems:"flex-start", flexWrap:"wrap" }}>
                    <div style={{ width:42, height:42, background:"rgba(124,77,255,0.15)", border:"1px solid rgba(124,77,255,0.3)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>🎪</div>
                    <div style={{ flex:1, minWidth:180 }}>
                      <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap", marginBottom:3 }}>
                        <span style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:15 }}>{o.name}</span>
                        <span className={`badge ${o.status==="Active"?"badge-green":o.status==="Pending"?"badge-gold":"badge-red"}`}>{o.status}</span>
                        <span className="badge badge-blue" style={{ fontSize:10 }}>{o.plan}</span>
                      </div>
                      <div style={{ color:C.muted, fontSize:12 }}>{o.email} · Joined {o.joined} · {o.events} events</div>
                    </div>
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"center" }}>
                      <div style={{ textAlign:"right", marginRight:8 }}>
                        <div style={{ fontSize:10, color:"#7C4DFF" }}>EH Fee Earned</div>
                        <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:14, color:"#7C4DFF" }}>RWF {fmt(o.ehFee)}</div>
                      </div>
                      {o.status === "Pending" && (
                        <button className="btn btn-green btn-sm" style={{ fontSize:11 }} onClick={() => approveOrg(o.email)}>✓ Approve</button>
                      )}
                      {o.status === "Active" && (
                        <button className="btn btn-sm" style={{ fontSize:11, background:"rgba(255,179,0,0.15)", color:C.gold, border:`1px solid rgba(255,179,0,0.3)`, borderRadius:6, padding:"7px 14px", cursor:"pointer", fontFamily:"DM Sans,sans-serif", fontWeight:600 }} onClick={() => suspendOrg(o.email)}>⏸ Suspend</button>
                      )}
                      {o.status === "Suspended" && (
                        <button className="btn btn-green btn-sm" style={{ fontSize:11 }} onClick={() => approveOrg(o.email)}>▶ Reactivate</button>
                      )}
                      <button className="btn btn-sm" style={{ fontSize:11, background:"rgba(255,61,87,0.12)", color:C.red, border:`1px solid rgba(255,61,87,0.3)`, borderRadius:6, padding:"7px 14px", cursor:"pointer", fontFamily:"DM Sans,sans-serif", fontWeight:600 }} onClick={() => removeOrg(o.email)}>🗑</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEGOTIATIONS */}
        {tab==="negotiations" && <FeeNegotiationAdmin showToast={showToast} />}

        {/* FEE INCOME */}
        {tab==="finance" && (
          <div className="fade-in">
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Platform Fee Income</h2>
            <p style={{ color:C.muted, fontSize:13, marginBottom:28 }}>EventHub earns {EH_FEE_RATE*100}% on all paid ticket sales. Deducted automatically before organiser payout.</p>

            <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
              {[
                { label:"Fee Income (This Month)", val:`RWF ${fmt(FIN.thisMonth.ehFee)}`, sub:`${EH_FEE_RATE*100}% of RWF ${fmt(FIN.thisMonth.gross)}`, icon:"💜" },
                { label:"Fee Income (Last Month)", val:`RWF ${fmt(FIN.lastMonth.ehFee)}`, sub:`${EH_FEE_RATE*100}% of RWF ${fmt(FIN.lastMonth.gross)}`, icon:"📊" },
                { label:"Fee Income (YTD)",        val:`RWF ${fmt(FIN.ytd.ehFee)}`,       sub:`${EH_FEE_RATE*100}% of RWF ${fmt(FIN.ytd.gross)}`,       icon:"🏦" },
                { label:"Total Organisers Paid",   val:`RWF ${fmt(FIN.ytd.net)}`,          sub:"Net transferred to all organisers",                        icon:"✅" },
              ].map(s => (
                <div key={s.label} className="card" style={{ padding:"18px 16px", borderTop:"2px solid #7C4DFF" }}>
                  <div style={{ fontSize:22, marginBottom:8 }}>{s.icon}</div>
                  <div style={{ fontSize:11, color:C.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:0.8, marginBottom:6 }}>{s.label}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(14px,2vw,18px)", color:"#7C4DFF" }}>{s.val}</div>
                  <div style={{ fontSize:10, color:C.muted, marginTop:4 }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding:"24px 20px" }}>
              <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:20 }}>Fee Breakdown by Event</h3>
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:8, padding:"8px 0", borderBottom:`1px solid ${C.border}`, marginBottom:8 }}>
                {["Event","Gross Revenue","Organiser Gets","EventHub Gets"].map(h => (
                  <div key={h} style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:0.8 }}>{h}</div>
                ))}
              </div>
              {FIN.byEvent.map(r => (
                <div key={r.name} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:8, padding:"14px 0", borderBottom:`1px solid ${C.border}`, alignItems:"center" }}>
                  <div style={{ fontWeight:600, fontSize:13 }}>{r.name}</div>
                  <div style={{ fontSize:13, color:C.muted }}>RWF {fmt(r.gross)}</div>
                  <div style={{ fontSize:13, color:C.green, fontWeight:600 }}>RWF {fmt(r.net)}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:14, color:"#7C4DFF" }}>RWF {fmt(r.ehFee)}</div>
                </div>
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:8, padding:"14px 12px", marginTop:4, background:"rgba(124,77,255,0.08)", borderRadius:8 }}>
                <div style={{ fontWeight:700 }}>TOTAL</div>
                <div style={{ fontWeight:700, color:C.muted }}>RWF {fmt(FIN.byEvent.reduce((a,r)=>a+r.gross,0))}</div>
                <div style={{ fontWeight:700, color:C.green }}>RWF {fmt(FIN.byEvent.reduce((a,r)=>a+r.net,0))}</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, color:"#7C4DFF" }}>RWF {fmt(FIN.byEvent.reduce((a,r)=>a+r.ehFee,0))}</div>
              </div>
            </div>
          </div>
        )}

        {/* PAYOUTS */}
        {tab==="payouts" && (
          <div className="fade-in">
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:4 }}>Payout Ledger</h2>
            <p style={{ color:C.muted, fontSize:13, marginBottom:24 }}>Full record of every payout. The 2.5% fee is deducted before funds are transferred.</p>
            <div className="card" style={{ padding:"24px 20px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 100px", gap:8, padding:"8px 0", borderBottom:`1px solid ${C.border}`, marginBottom:8 }}>
                {["Date & Method","Gross Collected","EH Fee (2.5%)","Organiser Paid","Status"].map(h => (
                  <div key={h} style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:0.8 }}>{h}</div>
                ))}
              </div>
              {FIN.payouts.map(p => (
                <div key={p.date} style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 100px", gap:8, padding:"16px 0", borderBottom:`1px solid ${C.border}`, alignItems:"center" }}>
                  <div><div style={{ fontWeight:600, fontSize:13 }}>{p.date}</div><div style={{ fontSize:11, color:C.muted }}>{p.method}</div></div>
                  <div style={{ fontSize:13, color:C.muted }}>RWF {fmt(p.gross)}</div>
                  <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:13, color:"#7C4DFF" }}>RWF {fmt(p.ehFee)}</div>
                  <div style={{ fontWeight:700, fontSize:13, color:C.green }}>RWF {fmt(p.net)}</div>
                  <span className={`badge ${p.status==="Paid"?"badge-green":"badge-gold"}`}>{p.status}</span>
                </div>
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 100px", gap:8, padding:"14px 12px", marginTop:4, background:"rgba(124,77,255,0.08)", borderRadius:8 }}>
                <div style={{ fontWeight:700 }}>TOTALS</div>
                <div style={{ fontWeight:700, color:C.muted }}>RWF {fmt(FIN.payouts.reduce((a,p)=>a+p.gross,0))}</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, color:"#7C4DFF" }}>RWF {fmt(FIN.payouts.reduce((a,p)=>a+p.ehFee,0))}</div>
                <div style={{ fontWeight:700, color:C.green }}>RWF {fmt(FIN.payouts.reduce((a,p)=>a+p.net,0))}</div>
                <div />
              </div>
            </div>
          </div>
        )}

        {/* PLATFORM SETTINGS */}
        {tab==="settings" && (
          <div className="fade-in">
            <h2 style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:"clamp(20px,3vw,28px)", marginBottom:24 }}>Platform Settings</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:20, maxWidth:600 }}>

              {/* Fee config */}
              <div className="card" style={{ padding:"24px", border:"1px solid rgba(124,77,255,0.2)" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:16 }}>Fee Configuration</h3>
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div>
                    <label>Platform Fee Rate (%)</label>
                    <input type="number" step="0.1" min="0" max="20" value={feeRate} onChange={e=>setFeeRate(e.target.value)} />
                    <div style={{ fontSize:11, color:C.muted, marginTop:4 }}>
                      Currently: organisers keep {(100 - parseFloat(feeRate)||0).toFixed(1)}%, EventHub earns {parseFloat(feeRate)||0}%
                    </div>
                  </div>
                  <div>
                    <label>Minimum Payout Threshold (RWF)</label>
                    <input type="number" value={minPayout} onChange={e=>setMinPayout(e.target.value)} />
                  </div>
                  <div>
                    <label>Payout Processing</label>
                    <select value={payoutTiming} onChange={e=>setPayoutTiming(e.target.value)}>
                      <option>24 hours after event</option>
                      <option>48 hours after event</option>
                      <option>Weekly</option>
                      <option>Monthly</option>
                    </select>
                  </div>
                  <button style={{ alignSelf:"flex-start", background:"linear-gradient(135deg,#7C4DFF,#E040FB)", color:"#fff", border:"none", borderRadius:8, padding:"11px 24px", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:14, cursor:"pointer" }}
                    onClick={() => showToast(`✅ Fee settings saved — ${feeRate}% · ${payoutTiming}`)}>
                    Save Fee Settings
                  </button>
                </div>
              </div>

              {/* Admin team */}
              <div className="card" style={{ padding:"24px", border:"1px solid rgba(124,77,255,0.2)" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:16 }}>Admin Team</h3>
                {adminTeam.map(e => (
                  <div key={e} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${C.border}`, fontSize:13 }}>
                    <span>{e}</span>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      <span className="badge" style={{ background:"rgba(124,77,255,0.15)", color:"#B39DDB", border:"1px solid rgba(124,77,255,0.3)" }}>Admin</span>
                      {adminTeam.length > 1 && (
                        <button style={{ background:"none", border:"none", color:C.red, cursor:"pointer", fontSize:13, padding:"2px 6px", fontFamily:"DM Sans,sans-serif" }}
                          onClick={() => { setAdminTeam(t => t.filter(x=>x!==e)); showToast(`🗑️ ${e} removed`); }}>
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {showAddAdmin ? (
                  <div style={{ marginTop:16, display:"flex", gap:10 }}>
                    <input placeholder="newadmin@eventhub.rw" value={newAdminEmail} onChange={e=>setNewAdminEmail(e.target.value)}
                      onKeyDown={e => { if(e.key==="Enter" && newAdminEmail){ setAdminTeam(t=>[...t,newAdminEmail]); showToast(`✅ ${newAdminEmail} added as admin`); setNewAdminEmail(""); setShowAddAdmin(false); }}}
                      style={{ flex:1 }} />
                    <button style={{ background:"linear-gradient(135deg,#7C4DFF,#E040FB)", color:"#fff", border:"none", borderRadius:8, padding:"10px 18px", fontFamily:"DM Sans,sans-serif", fontWeight:700, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}
                      onClick={() => {
                        if (!newAdminEmail) return;
                        setAdminTeam(t => [...t, newAdminEmail]);
                        showToast(`✅ ${newAdminEmail} added as admin`);
                        setNewAdminEmail(""); setShowAddAdmin(false);
                      }}>Add</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => { setShowAddAdmin(false); setNewAdminEmail(""); }}>Cancel</button>
                  </div>
                ) : (
                  <button className="btn btn-ghost btn-sm" style={{ marginTop:16 }} onClick={() => setShowAddAdmin(true)}>+ Add Admin</button>
                )}
              </div>

              {/* Danger zone */}
              <div className="card" style={{ padding:"24px", border:"1px solid rgba(255,61,87,0.2)" }}>
                <h3 style={{ fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:16, marginBottom:4, color:C.red }}>Danger Zone</h3>
                <p style={{ color:C.muted, fontSize:13, marginBottom:16 }}>These actions affect the entire platform and cannot be undone.</p>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  <button className="btn btn-ghost btn-sm" style={{ borderColor:"rgba(255,61,87,0.4)", color:C.red }}
                    onClick={() => showToast("📧 Maintenance notification sent to all organisers")}>
                    Notify All Organisers
                  </button>
                  <button className="btn btn-ghost btn-sm" style={{ borderColor:"rgba(255,61,87,0.4)", color:C.red }}
                    onClick={() => showToast("🔒 Platform set to read-only maintenance mode")}>
                    Enable Maintenance Mode
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function App() {
  const [portal, setPortal]               = useState("role-select");
  const [page, setPage]                   = useState("home");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchOpen, setSearchOpen]       = useState(false);
  const [orgAccount, setOrgAccount]       = useState(null);

  useEffect(() => { window.scrollTo({ top:0, behavior:"smooth" }); }, [page, portal]);

  const handleRoleSelect = (role) => {
    if (role === "public")    { setPortal("public"); setPage("home"); }
    if (role === "organiser") setPortal("organiser-login");
    if (role === "admin")     setPortal("admin-login");
  };

  const PublicWrapper = ({ children }) => (
    <>
      <div style={{ position:"fixed", bottom:72, right:16, zIndex:800 }}>
        <button onClick={() => setPortal("role-select")} className="btn btn-ghost btn-sm" style={{ fontSize:11, borderColor:C.border2 }}>⇄ Switch Portal</button>
      </div>
      {children}
    </>
  );

  if (portal === "role-select") return <div><style>{G}</style><RoleSelect onSelect={handleRoleSelect} /></div>;

  if (portal === "organiser-login") return (
    <div><style>{G}</style>
      <LoginScreen role="organiser" onLogin={account => { setOrgAccount(account); setPortal("organiser"); }} onBack={() => setPortal("role-select")} />
    </div>
  );

  if (portal === "admin-login") return (
    <div><style>{G}</style>
      <LoginScreen role="admin" onLogin={() => setPortal("admin")} onBack={() => setPortal("role-select")} />
    </div>
  );

  if (portal === "admin") return (
    <div><style>{G}</style>
      <AdminDashboard onLogout={() => setPortal("role-select")} />
    </div>
  );

  return (
    <div>
      <style>{G}</style>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} setPage={setPage} setSelectedEvent={setSelectedEvent} />}
      <Nav page={page} setPage={setPage} searchOpen={searchOpen} setSearchOpen={setSearchOpen} portalMode={portal} onSwitchPortal={() => setPortal("role-select")} />
      <PublicWrapper>
        {page==="home"         && <Home          setPage={setPage} setSelectedEvent={setSelectedEvent} />}
        {page==="events"       && <EventsBrowser setPage={setPage} setSelectedEvent={setSelectedEvent} />}
        {page==="event-detail" && selectedEvent  && <EventDetail event={selectedEvent} setPage={setPage} setSelectedEvent={setSelectedEvent} />}
        {page==="venues"       && <VenuesPage />}
        {page==="checkout"     && <Checkout event={selectedEvent} setPage={setPage} />}
        {page==="tickets"      && <Checkout event={selectedEvent} setPage={setPage} />}
        {page==="dashboard"    && portal==="organiser" && <Dashboard account={orgAccount} onLogout={() => { setOrgAccount(null); setPortal("role-select"); }} />}
        {page==="dashboard"    && portal!=="organiser" && <Home setPage={setPage} setSelectedEvent={setSelectedEvent} />}
      </PublicWrapper>
    </div>
  );
}

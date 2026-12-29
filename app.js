/* ==========================================================
   밤꿀구마 · Aomori Map — app logic (config-driven, multi-city)
   ========================================================== */
(function () {
  "use strict";

  const CFG = window.CITY_CONFIG;
  const DATA = window.PLACES_DATA || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, "");

  /* ======================= ICONS ======================= */
  const IC = {
    search: '<svg viewBox="0 0 24 24" class="ic"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.6 4.6"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sort: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 7h16M4 12h10M4 17h6"/></svg>',
    star: '<svg viewBox="0 0 24 24" class="ic" style="fill:currentColor;stroke:none"><path d="M12 3.4l2.6 5.3 5.9.9-4.3 4.1 1 5.9L12 16.8 6.8 19.6l1-5.9L3.5 9.6l5.9-.9z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s-6-5.6-6-11a6 6 0 1112 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    heart: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" class="ic" style="width:15px;height:15px"><path d="M7 17L17 7M9 7h8v8"/></svg>'
  };

  const ART = {
    "ic-city":
      '<svg viewBox="0 0 64 64" class="art"><path d="M33 15c1.5-6 8-10 15-9-1 7-7 11-15 10z" fill="#4CAF50"/><path d="M31 17c-.3-3 .5-5 2-7" stroke="#7A5232" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M32 17C25 12 14 14 10 23 5 34 11 52 22 57c3.5 1.6 7 .6 10-1.2 3 1.8 6.5 2.8 10 1.2 11-5 17-23 12-34-4-9-15-11-22-6z" fill="#F2503F"/><ellipse cx="21" cy="30" rx="5" ry="7" fill="#fff" opacity=".28" transform="rotate(-22 21 30)"/><path d="M32 30l6.5 7.5L32 45l-6.5-7.5z" fill="#FFCF33"/><path d="M32 34.5l2.6 3L32 40.5l-2.6-3z" fill="#F2503F"/></svg>',

    "ic-reg-all":
      '<svg viewBox="0 0 64 64" class="art"><path d="M7 19l14-6 22 7 14-6v31l-14 6-22-7-14 6z" fill="#FBE7C2" stroke="#E0B372" stroke-width="2.6" stroke-linejoin="round"/><path d="M21 13v31M43 20v31" stroke="#E0B372" stroke-width="2.6"/><path d="M32 17c6.4 0 11 4.8 11 10.6C43 35.4 32 46 32 46S21 35.4 21 27.6C21 21.8 25.6 17 32 17z" fill="#F2503F" stroke="#fff" stroke-width="2.8"/><circle cx="32" cy="27.6" r="3.8" fill="#fff"/></svg>',

    "ic-reg-aomori":
      '<svg viewBox="0 0 64 64" class="art"><path d="M10 23l7-13 9 9z" fill="#FFCF33"/><path d="M54 23l-7-13-9 9z" fill="#FFCF33"/><path d="M12 23c10-8 30-8 40 0l-3 8c-11-6-23-6-34 0z" fill="#E23D2E"/><rect x="15" y="26" width="34" height="30" rx="13" fill="#FFD7A3"/><path d="M20 34c3.4-3.4 8-3.4 10.4 0M33.6 34c2.4-3.4 7-3.4 10.4 0" stroke="#3A2A1C" stroke-width="2.8" stroke-linecap="round" fill="none"/><circle cx="25" cy="40.5" r="2.7" fill="#2B2118"/><circle cx="39" cy="40.5" r="2.7" fill="#2B2118"/><circle cx="19.5" cy="46.5" r="2.8" fill="#F58A7A"/><circle cx="44.5" cy="46.5" r="2.8" fill="#F58A7A"/><path d="M27.5 48.5c2.6 3.4 6.4 3.4 9 0" stroke="#3A2A1C" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>',

    "ic-reg-shinaomori":
      '<svg viewBox="0 0 64 64" class="art"><rect x="12" y="9" width="40" height="43" rx="17" fill="#2E9E6B"/><rect x="18" y="15" width="28" height="14" rx="6.5" fill="#D8F3E6"/><path d="M25 19.5h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/><circle cx="22" cy="42" r="3.4" fill="#FFE066"/><circle cx="42" cy="42" r="3.4" fill="#FFE066"/><rect x="28" y="38" width="8" height="7" rx="2" fill="#1C6B48"/><rect x="8" y="52" width="48" height="4.4" rx="2.2" fill="#8A8F98"/></svg>',

    "ic-reg-hirosaki":
      '<svg viewBox="0 0 64 64" class="art"><path d="M8 56h48v4H8z" fill="#8C9AA6"/><path d="M13 56V36h38v20z" fill="#FBF7EF" stroke="#D9D2C4" stroke-width="1.6"/><path d="M7 38c10-7 40-7 50 0l-4 6H11z" fill="#4C5A66"/><path d="M20 36V24h24v12z" fill="#FBF7EF" stroke="#D9D2C4" stroke-width="1.6"/><path d="M13 26c11-6 27-6 38 0l-3 5H16z" fill="#4C5A66"/><path d="M26 24V13h12v11z" fill="#FBF7EF" stroke="#D9D2C4" stroke-width="1.6"/><path d="M18 15l14-10 14 10z" fill="#4C5A66"/><rect x="29" y="28" width="6" height="7" rx="1.5" fill="#FFCF33"/><circle cx="49" cy="48" r="7" fill="#F2503F"/><path d="M49 41.5c1-3 4.4-4.2 7-3.2" stroke="#4CAF50" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',

    "ic-reg-hachinohe":
      '<svg viewBox="0 0 64 64" class="art"><path d="M7 27c8-10 24-11 34-3l13-8v24l-13-8c-10 8-26 7-34-3z" fill="#3D8BD9"/><circle cx="17" cy="25" r="3" fill="#fff"/><circle cx="16.4" cy="25" r="1.6" fill="#123a66"/><path d="M26 19c3 5 3 9 0 14" stroke="#9CC6F2" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M4 46c5-4 9-4 14 0s9 4 14 0 9-4 14 0 9 4 14 0" stroke="#5FA8E8" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M4 55c5-4 9-4 14 0s9 4 14 0 9-4 14 0 9 4 14 0" stroke="#B9D8F5" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>',

    "ic-reg-other":
      '<svg viewBox="0 0 64 64" class="art"><path d="M55 9c2.8 1.2 4.2 4 3.4 6.8-.5 2-1.8 3.7-3.8 5.2L41 31l10 15.5-4 3.2-15-10.5-8.5 8 .9 6.3-2.6 2.4-4.8-7-7-4.7 2.4-2.6 6.3.9 8-8.5L15.2 19l3.2-4 15.5 10 10.6-13.2c1.4-1.7 3-2.8 5-3.4z" fill="#3D8BD9"/><path d="M14 34l7.5 6.2-1.2 3.4z" fill="#2C6DB5"/><path d="M40 42l9.5-7-3 10z" fill="#2C6DB5"/></svg>',

    "ic-cat-all":
      '<svg viewBox="0 0 64 64" class="art"><circle cx="32" cy="32" r="20" fill="#fff" stroke="#D9D2C4" stroke-width="2.6"/><circle cx="32" cy="32" r="12" fill="#FCEAD2"/><circle cx="32" cy="32" r="6" fill="#F2994A"/><path d="M7 13v13M10.5 13v13M7 13c-2 1-2.8 3.4-2.8 6s.8 3.4 2.8 3.4M10.5 13c2 1 2.8 3.4 2.8 6s-.8 3.4-2.8 3.4" stroke="#8C97A3" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M57 12v39M57 12c2.6 1.8 3.4 5.2 3.4 8.6s-.8 5.6-3.4 6.6" stroke="#8C97A3" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>',

    "ic-cat-seafood":
      '<svg viewBox="0 0 64 64" class="art"><path d="M8 36c0 12 10 20 24 20s24-8 24-20z" fill="#3D8BD9"/><rect x="8" y="32" width="48" height="7" rx="3.5" fill="#2C6DB5"/><ellipse cx="32" cy="32" rx="22" ry="5.5" fill="#fff"/><rect x="15" y="20" width="15" height="9" rx="4.5" fill="#FF8A5B" transform="rotate(-12 22 24)"/><rect x="33" y="19" width="15" height="9" rx="4.5" fill="#FFB08B" transform="rotate(12 40 24)"/><path d="M27 29c3-4 9-4 11 0" stroke="#F2994A" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="45" cy="29" r="2.3" fill="#FFCF33"/><circle cx="40.5" cy="30" r="2.3" fill="#FFCF33"/></svg>',

    "ic-cat-ramen":
      '<svg viewBox="0 0 64 64" class="art"><path d="M8 30h48c0 13-10 22-24 22S8 43 8 30z" fill="#EB5757"/><rect x="6" y="26" width="52" height="7" rx="3.5" fill="#C93A2E"/><ellipse cx="32" cy="29" rx="22" ry="4.5" fill="#FFE7A8"/><path d="M18 26c4-5 10-6 14-2 3 3 8 3 11 0" stroke="#F5C469" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="25" r="5" fill="#fff"/><circle cx="40" cy="25" r="2.6" fill="#FFB627"/><path d="M22 16l24 6M26 12l24 7" stroke="#7A5232" stroke-width="3" stroke-linecap="round"/><path d="M18 40c2 3 6 3 8 0M38 40c2 3 6 3 8 0" stroke="#FFD0C9" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>',

    "ic-cat-izakaya":
      '<svg viewBox="0 0 64 64" class="art"><rect x="23" y="6" width="18" height="6" rx="2.5" fill="#3A2A1C"/><rect x="23" y="51" width="18" height="6" rx="2.5" fill="#3A2A1C"/><ellipse cx="32" cy="31.5" rx="18" ry="20" fill="#EB5757"/><path d="M15 22h34M14 41h36" stroke="#3A2A1C" stroke-width="2" opacity=".35"/><circle cx="32" cy="31.5" r="10.5" fill="#FFE9A8"/><path d="M27 26h10M27 31h10M27 36h10M32 26v10" stroke="#EB5757" stroke-width="2.2" stroke-linecap="round"/></svg>',

    "ic-cat-sake":
      '<svg viewBox="0 0 64 64" class="art"><path d="M26 8h12l-3 9c6 4 10 10 10 18 0 9-6 14-13 14s-13-5-13-14c0-8 4-14 10-18z" fill="#FFFDF8" stroke="#B9A7D6" stroke-width="2.8"/><path d="M22 36c5-3 15-3 20 0" stroke="#8E5CD9" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="26" r="4" fill="#8E5CD9"/><path d="M44 44h14l-3 12H47z" fill="#FFCF33"/><ellipse cx="51" cy="44" rx="7" ry="2.6" fill="#FFE28A"/></svg>',

    "ic-cat-meat":
      '<svg viewBox="0 0 64 64" class="art"><path d="M13 57L49 13" stroke="#B98B5E" stroke-width="3.4" stroke-linecap="round"/><rect x="31" y="12" width="18" height="14" rx="6" fill="#B5651D" transform="rotate(-51 40 19)"/><rect x="20" y="24" width="18" height="14" rx="6" fill="#C77B3B" transform="rotate(-51 29 31)"/><rect x="9" y="36" width="18" height="14" rx="6" fill="#B5651D" transform="rotate(-51 18 43)"/><circle cx="42" cy="31" r="4" fill="#4CAF50"/><circle cx="29" cy="47" r="4" fill="#4CAF50"/></svg>',

    "ic-cat-cafe":
      '<svg viewBox="0 0 64 64" class="art"><ellipse cx="30" cy="54" rx="21" ry="4.5" fill="#D9C8B4"/><path d="M11 25h30v14c0 8-6 12-15 12s-15-4-15-12z" fill="#fff" stroke="#7A6A58" stroke-width="2.4"/><path d="M41 29h4c5 0 8 3.5 8 7.5S50 44 44 44h-3" fill="none" stroke="#7A6A58" stroke-width="2.4"/><path d="M18 16c2-3 2-5 0-7M26 16c2-3 2-5 0-7" stroke="#C9B8A6" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="48" cy="49" r="8.5" fill="#F2503F"/><path d="M48 41c1.2-3 4.4-4.2 7-3.2" stroke="#4CAF50" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="46" rx="2" ry="2.6" fill="#fff" opacity=".35"/></svg>',

    "ic-cat-shop":
      '<svg viewBox="0 0 64 64" class="art"><path d="M18 14l14 8 14-8 12 9-6 12-5-3v22H17V32l-5 3-6-12z" fill="#3E5C9A"/><path d="M18 14l14 8-6 11-8-7z" fill="#2C447A"/><path d="M46 14l-14 8 6 11 8-7z" fill="#2C447A"/><path d="M32 22v32" stroke="#2C447A" stroke-width="2.4"/><path d="M24 30l8-8 8 8" fill="none" stroke="#EB5757" stroke-width="3.4" stroke-linejoin="round"/><circle cx="25" cy="42" r="2.4" fill="#FFCF33"/><circle cx="39" cy="42" r="2.4" fill="#FFCF33"/><circle cx="32" cy="36" r="2.4" fill="#FFCF33"/></svg>',

    "ic-cat-stay":
      '<svg viewBox="0 0 64 64" class="art"><path d="M48 8a9 9 0 1 0 7 15 7.5 7.5 0 0 1-7-15z" fill="#FFCF33"/><rect x="6" y="22" width="11" height="26" rx="4.5" fill="#0E8C80"/><rect x="6" y="38" width="52" height="10" rx="4" fill="#12A594"/><rect x="16" y="29" width="16" height="10" rx="4.5" fill="#fff"/><path d="M34 30h18c5.5 0 8 3.5 8 8v1H34z" fill="#CDEFEA"/><rect x="10" y="47" width="6" height="9" rx="2.5" fill="#0E8C80"/><rect x="48" y="47" width="6" height="9" rx="2.5" fill="#0E8C80"/></svg>',

    "ic-star":
      '<svg viewBox="0 0 64 64" class="art"><path d="M32 7l7.4 15.2 16.6 2.4-12 11.7 2.8 16.6L32 44.9 17.2 52.9 20 36.3 8 24.6l16.6-2.4z" fill="#FFC21A" stroke="#E0A100" stroke-width="2.4" stroke-linejoin="round"/><path d="M25 24c2-4 7-6 11-5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".7"/></svg>',

    "ic-heart-big":
      '<svg viewBox="0 0 64 64" class="art"><path d="M32 54S10 40.8 10 24a12 12 0 0121-7.8A12 12 0 0154 24c0 16.8-22 30-22 30z" fill="#F7C6CF" stroke="#E86A92" stroke-width="2.6" stroke-linejoin="round"/><path d="M22 24c0-4 3-6.6 6-6.8" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></svg>'
  };

  /* ======================= STATE ======================= */
  const DEFAULT = {
    city: CFG.defaultCity,
    tab: "map",
    sheet: null,
    region: "all",
    cat: "all",
    sort: "no",
    hideClosed: false,
    mine: false,
    q: "",
    searchOpen: false,
    randomId: null
  };
  const LS_SAVED = "bamkkulguma-aomori-saved-v1";
  let saved = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(LS_SAVED) || "[]");
    if (Array.isArray(raw)) saved = new Set(raw);
  } catch (e) {}

  let state = Object.assign({}, DEFAULT);
  let userLoc = null;
  let activeId = null;
  let mapCollapsed = false;
  let lastFitKey = "";
  let lastTab = null;
  let searchPushed = false;
  let toastTimer = 0;

  let map = null;
  let markersLayer = null;
  const markerById = {};

  /* ======================= HELPERS ======================= */
  const cityCfg = () => CFG.cities[state.city] || CFG.cities[CFG.defaultCity];
  const placesAll = () => DATA[state.city] || [];
  const byId = (id) => placesAll().find((p) => p.id === id);
  const regionOf = (key) => cityCfg().regions.find((r) => r.key === key) || cityCfg().regions[0];
  const catOf = (key) => cityCfg().categories.find((c) => c.key === key) || cityCfg().categories[0];
  const sortOf = (key) => CFG.sorts.find((s) => s.key === key) || CFG.sorts[0];
  const catColor = (key) => catOf(key).color || "#F2A03D";
  const photoOf = (p) => p.photo || "images/ph-" + p.cat + ".svg";

  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let dayCache = { key: "", idx: 0 };
  function tokyoDayIndex() {
    const key = new Date().toISOString().slice(0, 13);
    if (dayCache.key === key) return dayCache.idx;
    let wd = "";
    try {
      wd = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short" }).format(new Date());
    } catch (e) {
      wd = DAY_NAMES[new Date().getDay()];
    }
    const idx = Math.max(0, DAY_NAMES.indexOf(wd));
    dayCache = { key, idx };
    return idx;
  }
  const closedToday = (p) => Array.isArray(p.closed) && p.closed.includes(tokyoDayIndex());

  function distKm(a, b) {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const la1 = (a.lat * Math.PI) / 180;
    const la2 = (b.lat * Math.PI) / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function matchesQuery(p, q) {
    const tokens = norm(q).split(/[\s,]+/).filter(Boolean);
    if (!tokens.length) return true;
    const hay = norm(
      [p.name, p.ja, p.desc, p.hours, p.price, regionOf(p.area).label, regionOf(p.area).modalLabel, catOf(p.cat).label, catOf(p.cat).modalLabel].join(" ")
    );
    return tokens.every((t) => hay.includes(t));
  }

  function filteredPlaces() {
    const list = placesAll().filter((p) => {
      if (state.region !== "all" && p.area !== state.region) return false;
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.hideClosed && closedToday(p)) return false;
      if (state.mine && !p.savedByUser) return false;
      if (state.q && !matchesQuery(p, state.q)) return false;
      return true;
    });
    const sort = state.sort;
    if (sort === "rating") {
      list.sort((a, b) => (b.rating == null ? -1 : b.rating) - (a.rating == null ? -1 : a.rating) || a.no - b.no);
    } else if (sort === "price") {
      list.sort((a, b) => (a.priceFrom == null ? 1e9 : a.priceFrom) - (b.priceFrom == null ? 1e9 : b.priceFrom) || a.no - b.no);
    } else if (sort === "near" && userLoc) {
      list.sort((a, b) => distKm(userLoc, a) - distKm(userLoc, b) || a.no - b.no);
    } else {
      list.sort((a, b) => a.no - b.no);
    }
    return list;
  }

  const isFiltered = () => state.region !== "all" || state.cat !== "all" || state.hideClosed || state.mine || !!state.q;

  /* ======================= HISTORY ======================= */
  function hist(s) {
    return {
      __am: true,
      city: s.city,
      tab: s.tab,
      sheet: s.sheet,
      region: s.region,
      cat: s.cat,
      sort: s.sort,
      hideClosed: s.hideClosed,
      mine: !!s.mine,
      q: s.q,
      searchOpen: s.searchOpen,
      randomId: s.randomId
    };
  }
  function navigate(patch) {
    state = Object.assign({}, state, patch);
    history.pushState(hist(state), "");
    render();
  }
  function commit(patch) {
    state = Object.assign({}, state, patch);
    history.replaceState(hist(state), "");
    render();
  }
  window.addEventListener("popstate", (e) => {
    const s = e.state && e.state.__am ? e.state : DEFAULT;
    state = Object.assign({}, DEFAULT, s);
    searchPushed = false;
    render();
  });

  /* ======================= TOAST ======================= */
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.hidden = true), 2800);
  }

  /* ======================= RENDER: HEAD ======================= */
  const els = {};
  function cacheEls() {
    ["citybtn", "cityart", "cityname", "findbtn", "find", "q", "qx", "regbtn", "catbtn", "reglabel", "catlabel", "mapwrap", "map", "maptoggle", "mapreset", "view", "veil", "sheet", "toast", "nsv"].forEach(
      (id) => (els[id] = document.getElementById(id))
    );
  }

  function renderHead() {
    const c = cityCfg();
    els.cityname.textContent = c.name;
    if (!els.cityart.dataset.done) {
      els.cityart.innerHTML = ART["ic-city"];
      els.cityart.dataset.done = "1";
    }
    els.reglabel.textContent = regionOf(state.region).label;
    els.catlabel.textContent = catOf(state.cat).label;
    document.title = c.title + " · 밤꿀구마";

    els.find.hidden = !state.searchOpen;
    els.findbtn.setAttribute("aria-expanded", state.searchOpen ? "true" : "false");
    if (state.searchOpen && els.q.value !== state.q) els.q.value = state.q;
    if (!state.searchOpen) els.findbtn.innerHTML = IC.search;
    else els.findbtn.innerHTML = IC.x;
  }

  /* ======================= RENDER: NAV ======================= */
  function renderNav() {
    $$(".nav button[data-tab]").forEach((b) => {
      if (b.dataset.tab === state.tab) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    const n = saved.size;
    els.nsv.hidden = n === 0;
    els.nsv.textContent = n;
  }

  /* ======================= RENDER: CARDS ======================= */
  function googleTag(p) {
    if (p.googleRating == null) return "";
    return '<span class="tag g" title="구글 지도 평점">구글 ' + Number(p.googleRating).toFixed(1) + (p.googleReviews != null ? " (" + p.googleReviews + ")" : "") + "</span>";
  }

  function cardHTML(p) {
    const c = cityCfg();
    const isSaved = saved.has(p.id);
    const isOff = closedToday(p);
    return (
      '<li class="card' + (activeId === p.id ? " on" : "") + '" data-id="' + p.id + '" style="--c:' + catColor(p.cat) + '">' +
      '<div class="ph"><img src="' + photoOf(p) + '" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'images/ph-shop.svg\'">' +
      '<span class="pin-badge">' + p.no + "</span></div>" +
      '<div class="tx">' +
      '<h3><button type="button" data-open="' + p.id + '">' + esc(p.name) + "</button></h3>" +
      '<p class="meta">' + esc(catOf(p.cat).modalLabel) + " · " + esc(regionOf(p.area).modalLabel) + "</p>" +
      '<p class="ja">' + esc(p.ja) + "</p>" +
      '<p class="memo">' + esc(p.desc) + "</p>" +
      '<div class="tags">' +
      (p.savedByUser ? '<span class="tag mine" title="예지의 구글맵 저장 목록">★ 내 저장</span>' : "") +
      (p.rating != null ? '<span class="tag rate">타베로그 ' + p.rating.toFixed(2) + "</span>" : "") +
      googleTag(p) +
      (p.price ? '<span class="tag">' + esc(p.price) + "</span>" : "") +
      (isOff ? '<span class="tag off">오늘 정기휴무</span>' : "") +
      "</div></div>" +
      '<button class="act sv" type="button" data-save="' + p.id + '" aria-pressed="' + isSaved + '" aria-label="' + esc(p.name) + ' 저장">' + IC.heart + "</button>" +
      '<a class="act gm" href="' + esc(p.gmap) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + ' 구글 지도 열기">' + IC.pin + "</a>" +
      "</li>"
    );
  }

  function footHTML() {
    return '<div class="foot"><b>' + esc(cityCfg().footer) + "</b><br>" + esc(cityCfg().dataNote) + "</div>";
  }

  function listTitle() {
    const r = regionOf(state.region);
    const c = catOf(state.cat);
    let base;
    if (state.q) base = "'" + state.q + "' 검색 결과";
    else if (state.region === "all" && state.cat === "all") base = "모든 맛집";
    else if (state.region === "all") base = c.modalLabel;
    else if (state.cat === "all") base = r.modalLabel;
    else base = r.modalLabel + " · " + c.modalLabel;
    if (state.mine) base = base === "모든 맛집" ? "★ 내 저장" : base + " · ★ 내 저장";
    return base;
  }

  function listHTML() {
    const list = filteredPlaces();
    const c = cityCfg();
    let h = '<div class="vhead"><h2>' + esc(listTitle()) + "<small>" + list.length + "곳</small></h2></div>";
    h +=
      '<div class="opts">' +
      '<button class="pill" type="button" id="sortbtn" aria-haspopup="dialog">' + IC.sort + "<span>" + esc(sortOf(state.sort).short) + "</span></button>" +
      '<button class="pill" type="button" id="minebtn" aria-pressed="' + state.mine + '" title="예지의 구글맵 저장 목록">' + IC.star + "<span>내 저장</span></button>" +
      '<button class="pill" type="button" id="todaybtn" aria-pressed="' + state.hideClosed + '">' + IC.clock + "<span>오늘 휴무 빼기</span></button>" +
      (isFiltered() ? '<button class="pill" type="button" id="resetbtn">필터 초기화</button>' : "") +
      "</div>";
    if (!list.length) {
      h +=
        '<div class="empty"><div style="width:104px;margin:0 auto 12px">' + ART["ic-city"] + "</div>" +
        "<b>조건에 맞는 가게가 없어요</b><span>필터를 조금 풀어 볼까요?</span><br>" +
        '<button class="pill dark" type="button" data-reset>필터 초기화</button></div>';
    } else {
      h += '<ul class="list">' + list.map(cardHTML).join("") + "</ul>";
    }
    h += footHTML();
    void c;
    return h;
  }

  /* ======================= RENDER: FOLDERS ======================= */
  const FOLDER_TINTS = ["#E4EEFB", "#FDECD8", "#FBE0DE", "#ECE3FA", "#F8DDE7", "#E1F2E7", "#FBE9C9"];
  function folderHTML() {
    const c = cityCfg();
    const all = placesAll();
    let h = '<div class="vhead"><h2>폴더<small>' + all.length + "곳</small></h2></div>";
    const nSaved = all.filter((p) => p.savedByUser).length;
    if (nSaved) {
      h += '<section class="folder-sec"><h3>내 구글맵 저장</h3><ul class="folders">' +
        '<li><button class="folder folder-mine" type="button" data-folder="mine" style="--f:#F2503F;background:#FFF3BF">' +
        '<span class="fart">' + ART["ic-star"] + '</span><span class="ftxt"><b>★ 내 저장</b><small>' + nSaved + "곳 · 내 Google Maps 저장</small></span></button></li></ul></section>";
    }
    h += '<section class="folder-sec"><h3>카테고리별</h3><ul class="folders">';
    c.categories
      .filter((x) => x.key !== "all")
      .forEach((x, i) => {
        const n = all.filter((p) => p.cat === x.key).length;
        h +=
          '<li><button class="folder" type="button" data-folder="cat:' + x.key + '" style="--f:' + x.color + ";background:" + FOLDER_TINTS[i % FOLDER_TINTS.length] + '">' +
          '<span class="fart">' + ART[x.icon] + "</span><b>" + esc(x.modalLabel) + "</b><small>" + n + "곳</small></button></li>";
      });
    h += "</ul></section>";
    h += '<section class="folder-sec"><h3>지역별</h3><ul class="folders">';
    c.regions
      .filter((x) => x.key !== "all")
      .forEach((r, i) => {
        const n = all.filter((p) => p.area === r.key).length;
        const tint = ["#FBE9C9", "#E4EEFB", "#FDECD8", "#FBE0DE", "#E1F2E7"][i % 5];
        h +=
          '<li><button class="folder" type="button" data-folder="reg:' + r.key + '" style="--f:' + c.accent + ";background:" + tint + '">' +
          '<span class="fart">' + ART[r.icon] + "</span><b>" + esc(r.modalLabel) + "</b><small>" + n + "곳</small></button></li>";
      });
    h += "</ul></section>" + footHTML();
    return h;
  }

  /* ======================= RENDER: SAVED ======================= */
  function savedHTML() {
    const items = placesAll().filter((p) => saved.has(p.id)).sort((a, b) => a.no - b.no);
    let h = '<div class="vhead"><h2>저장한 곳<small>' + items.length + "곳</small></h2></div>";
    if (!items.length) {
      h +=
        '<div class="empty"><div style="width:96px;margin:0 auto 12px">' + ART["ic-heart-big"] + "</div>" +
        "<b>아직 저장한 곳이 없어요</b><span>마음에 드는 가게의 ♥를 눌러 모아 봐요.</span><br>" +
        '<button class="pill dark" type="button" data-goto="map">지도로 보러 가기</button></div>';
    } else {
      h += '<ul class="list">' + items.map(cardHTML).join("") + "</ul>";
    }
    h += footHTML();
    return h;
  }

  function renderView() {
    let h = "";
    if (state.tab === "folder") h = folderHTML();
    else if (state.tab === "saved") h = savedHTML();
    else h = listHTML();
    els.view.innerHTML = h;
    if (lastTab !== null && state.tab !== lastTab) window.scrollTo(0, 0);
    lastTab = state.tab;
  }

  /* ======================= RENDER: SHEET ======================= */
  function pickHTML(opts, activeKey, attr, countFn) {
    return (
      '<div class="picks">' +
      opts
        .map(
          (o) =>
            '<button class="pick' + (activeKey === o.key ? " on" : "") + '" type="button" ' + attr + '="' + o.key + '" aria-pressed="' + (activeKey === o.key) + '">' +
            '<span class="art">' + ART[o.icon] + "</span><b>" + esc(o.modalLabel) + "</b><small>" + countFn(o.key) + "곳</small></button>"
        )
        .join("") +
      "</div>"
    );
  }

  function sheetHTML() {
    const c = cityCfg();
    const all = placesAll();
    switch (state.sheet) {
      case "region":
        return (
          '<div class="sheet-grip"></div>' +
          pickHTML(c.regions, state.region, "data-pick-region", (k) => all.filter((p) => k === "all" || p.area === k).length)
        );
      case "cat":
        return (
          '<div class="sheet-grip"></div>' +
          '<div class="sheet-head"><h2>뭐가 당기세요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          pickHTML(c.categories, state.cat, "data-pick-cat", (k) => all.filter((p) => k === "all" || p.cat === k).length)
        );
      case "city": {
        const rows = Object.values(CFG.cities)
          .map((ct) => {
            const active = ct.id === state.city;
            const soon = !!ct.comingSoon;
            const icon = ct.id === "aomori" ? ART["ic-city"] : ART["ic-reg-all"];
            const sub = soon ? "다음에 열려요" : (DATA[ct.id] || []).length + "곳 · 지금 보는 중";
            return (
              '<li><button class="city-row' + (active ? " on" : "") + '" type="button" data-city="' + ct.id + '">' +
              '<span class="city-ic">' + icon + "</span><span><b>" + esc(ct.name) + "</b><small>" + esc(sub) + "</small></span>" +
              (soon ? '<span class="soon">준비 중</span>' : active ? '<span class="soon" style="background:#222;color:#fff">지금</span>' : "") +
              "</button></li>"
            );
          })
          .join("");
        return (
          '<div class="sheet-grip"></div>' +
          '<div class="sheet-head"><h2>어느 도시로 갈까요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          '<ul class="city-list">' + rows + "</ul>"
        );
      }
      case "sort": {
        const rows = CFG.sorts
          .map(
            (s) =>
              '<li><button class="opt' + (state.sort === s.key ? " on" : "") + '" type="button" data-pick-sort="' + s.key + '" aria-pressed="' + (state.sort === s.key) + '">' +
              "<span>" + esc(s.label) + "</span><span class=\"dot\">" + IC.check + "</span></button></li>"
          )
          .join("");
        return (
          '<div class="sheet-grip"></div>' +
          '<div class="sheet-head"><h2>어떤 순서로 볼까요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          '<ul class="opt-list">' + rows + "</ul>" +
          '<p style="font-size:12.5px;color:#6b645a;padding:12px 6px 0;line-height:1.6">‘가까운 순’은 지금 있는 위치를 한 번 물어봐요. 허용하지 않아도 다른 기능은 그대로 쓸 수 있어요.</p>'
        );
      }
      case "random": {
        const p = byId(state.randomId) || filteredPlaces()[0] || all[0];
        if (!p) return "";
        const isSaved = saved.has(p.id);
        return (
          '<button class="close x" type="button" data-close aria-label="닫기">' + IC.x + "</button>" +
          '<div class="random" style="--c:' + catColor(p.cat) + '">' +
          '<div class="slot"><img src="' + photoOf(p) + '" alt="" onerror="this.onerror=null;this.src=\'images/ph-shop.svg\'"><span class="pin-badge">' + p.no + "</span></div>" +
          "<h3>" + esc(p.name) + '</h3><p class="ja">' + esc(p.ja) + "</p>" +
          '<p class="meta">' + esc(catOf(p.cat).modalLabel) + " · " + esc(regionOf(p.area).modalLabel) + " · " + esc(p.hours) + "</p>" +
          '<p class="memo">' + esc(p.desc) + "</p>" +
          '<div class="tags" style="margin-top:10px">' +
          (p.savedByUser ? '<span class="tag mine">★ 내 저장</span>' : "") +
          (p.rating != null ? '<span class="tag rate">타베로그 ' + p.rating.toFixed(2) + "</span>" : "") +
          googleTag(p) +
          (p.price ? '<span class="tag">' + esc(p.price) + "</span>" : "") +
          (closedToday(p) ? '<span class="tag off">오늘 정기휴무</span>' : "") +
          "</div>" +
          '<div class="two">' +
          '<button class="pill" type="button" data-rand-again>🎲 다시 뽑기</button>' +
          '<button class="pill dark" type="button" data-rand-go="' + p.id + '">지도에서 보기</button>' +
          "</div>" +
          '<button class="pill" type="button" data-rand-save="' + p.id + '" aria-pressed="' + isSaved + '" style="margin-top:8px;height:46px">' + IC.heart + " " + (isSaved ? "저장됨" : "저장하기") + "</button>" +
          "</div>"
        );
      }
      default:
        return "";
    }
  }

  function renderSheet() {
    if (!state.sheet) {
      els.sheet.hidden = true;
      els.sheet.innerHTML = "";
      els.sheet.classList.remove("show");
      els.veil.hidden = true;
      document.body.classList.remove("modal-open");
      return;
    }
    els.sheet.innerHTML = sheetHTML();
    els.sheet.hidden = false;
    els.sheet.classList.add("show");
    els.veil.hidden = false;
    els.sheet.scrollTop = 0;
  }

  /* ======================= MAP ======================= */
  function markerIcon(p) {
    return L.divIcon({
      className: "mk-wrap",
      html: '<div class="m-pin" data-id="' + p.id + '" style="--c:' + catColor(p.cat) + '">' + p.no + "</div>",
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -14]
    });
  }

  function popupHTML(p) {
    return (
      '<div class="pop" style="--c:' + catColor(p.cat) + '">' +
      '<div class="pop-top"><span class="pop-pin">' + p.no + '</span><span class="pop-cat">' + esc(catOf(p.cat).modalLabel) + " · " + esc(regionOf(p.area).modalLabel) + "</span></div>" +
      "<b>" + esc(p.name) + '</b><span class="pop-ja">' + esc(p.ja) + "</span>" +
      '<div class="pop-tags">' +
      (p.savedByUser ? '<span class="tag mine">★ 내 저장</span>' : "") +
      (p.rating != null ? '<span class="tag rate">타베로그 ' + p.rating.toFixed(2) + "</span>" : "") +
      googleTag(p) +
      (p.price ? '<span class="tag">' + esc(p.price) + "</span>" : "") +
      (closedToday(p) ? '<span class="tag off">오늘 정기휴무</span>' : "") +
      "</div>" +
      '<a class="pop-link" href="' + esc(p.gmap) + '" target="_blank" rel="noopener">구글 지도 열기 ' + IC.arrow + "</a>" +
      "</div>"
    );
  }

  function initMap() {
    if (typeof L === "undefined") {
      els.map.innerHTML = '<div style="padding:26px 20px;color:#6b645a;font-weight:600">지도를 불러오지 못했어요. 목록은 그대로 볼 수 있어요.</div>';
      return;
    }
    map = L.map("map", { zoomControl: false, minZoom: 6, zoomSnap: 0.25 });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      subdomains: "abc",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
    map.setView(cityCfg().center, cityCfg().zoom);
    buildMarkers();
    setTimeout(() => map && map.invalidateSize(), 250);
    map.on("popupclose", () => {
      // keep card highlight but drop pin scale when popup is dismissed
      const on = document.querySelector(".m-pin.on");
      if (on) on.classList.remove("on");
    });
  }

  function buildMarkers() {
    if (!map) return;
    markersLayer.clearLayers();
    Object.keys(markerById).forEach((k) => delete markerById[k]);
    placesAll().forEach((p) => {
      const m = L.marker([p.lat, p.lng], { icon: markerIcon(p), title: p.name, keyboard: false, riseOnHover: true });
      m.bindPopup(popupHTML(p), {
        closeButton: true,
        minWidth: 190,
        maxWidth: 250,
        autoPanPaddingTopLeft: [14, 62],
        autoPanPaddingBottomRight: [14, 18]
      });
      m.on("click", () => selectPlace(p.id, "marker"));
      markerById[p.id] = m;
    });
  }

  function refreshPinActive() {
    $$(".m-pin").forEach((el) => el.classList.toggle("on", el.dataset.id === activeId));
  }

  function fitDefault(list) {
    if (!map) return;
    const c = cityCfg();
    if (state.region === "all" && !state.q) {
      map.setView(c.center, c.zoom, { animate: true });
      return;
    }
    fitBounds(list);
  }
  function fitBounds(list) {
    if (!map || !list.length || typeof L === "undefined") return;
    if (list.length === 1) {
      map.setView([list[0].lat, list[0].lng], cityCfg().focusZoom || 15, { animate: true });
      return;
    }
    const b = L.latLngBounds(list.map((p) => [p.lat, p.lng]));
    map.fitBounds(b, { padding: window.innerWidth >= 960 ? [56, 56] : [36, 36], maxZoom: 14, animate: true });
  }

  function updateMarkers(list) {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();
    list.forEach((p) => markerById[p.id] && markersLayer.addLayer(markerById[p.id]));
    const key = JSON.stringify([state.city, state.region, state.cat, state.hideClosed, state.q, state.sort]);
    if (key !== lastFitKey) {
      lastFitKey = key;
      fitDefault(list);
    }
    refreshPinActive();
    els.mapreset.hidden = !(state.region !== "all" || state.q);
  }

  let popupTimer = 0;
  function selectPlace(id, from) {
    const p = byId(id);
    if (!p) return;
    activeId = id;
    refreshPinActive();
    $$(".card").forEach((c) => c.classList.toggle("on", c.dataset.id === id));
    const m = markerById[id];
    if (map && m) {
      if (!markersLayer.hasLayer(m)) markersLayer.addLayer(m);
      if (from !== "marker") {
        // close any old popup, glide to the pin, then open its popup (avoids pan/zoom race)
        map.closePopup();
        map.setView([p.lat, p.lng], Math.max(map.getZoom(), cityCfg().focusZoom || 15), { animate: true });
        clearTimeout(popupTimer);
        popupTimer = setTimeout(() => {
          if (activeId !== id || !map) return;
          const mm = markerById[id];
          if (mm) {
            mm.openPopup();
            setTimeout(refreshPinActive, 30);
          }
        }, 430);
      }
    }
    if (from === "marker") {
      const card = document.querySelector('.card[data-id="' + id + '"]');
      if (card) setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    } else if (from === "card") {
      if (window.innerWidth < 960) {
        els.mapwrap.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        const card = document.querySelector('.card[data-id="' + id + '"]');
        if (card) card.scrollIntoView({ block: "nearest" });
      }
    }
  }

  /* ======================= ACTIONS ======================= */
  function backSheet() {
    if (state.sheet && history.state && history.state.sheet) history.back();
    else commit({ sheet: null });
  }

  function closeSearch() {
    if (!state.searchOpen) return;
    if (searchPushed && history.state && history.state.searchOpen) history.back();
    else commit({ searchOpen: false, q: "" });
  }

  function toggleSave(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem(LS_SAVED, JSON.stringify(Array.from(saved)));
    } catch (e) {}
    $$('[data-save="' + id + '"]').forEach((b) => {
      b.setAttribute("aria-pressed", saved.has(id) ? "true" : "false");
      b.classList.remove("pop-in");
      if (saved.has(id)) {
        void b.offsetWidth;
        b.classList.add("pop-in");
      }
    });
    const n = saved.size;
    els.nsv.hidden = n === 0;
    els.nsv.textContent = n;
    if (state.tab === "saved") render();
    toast(saved.has(id) ? "저장했어요 ♥" : "저장을 풀었어요");
  }

  function pickRandomId() {
    const pool = filteredPlaces();
    const src = pool.length ? pool : placesAll();
    if (!src.length) return null;
    let id = state.randomId;
    for (let i = 0; i < 12 && src.length > 1 && id === state.randomId; i++) {
      id = src[Math.floor(Math.random() * src.length)].id;
    }
    if (id === state.randomId) id = src[Math.floor(Math.random() * src.length)].id;
    return id;
  }

  function requestLocation(cb) {
    if (!("geolocation" in navigator)) {
      toast("이 브라우저에서는 위치를 쓸 수 없어요.");
      cb(false);
      return;
    }
    if (userLoc) {
      cb(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        cb(true);
      },
      () => {
        toast("위치 권한이 없어서 ‘가까운 순’은 쓸 수 없어요.");
        cb(false);
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  }

  /* ======================= RENDER ALL ======================= */
  function render() {
    if (!CFG.cities[state.city] || CFG.cities[state.city].comingSoon) state.city = CFG.defaultCity;
    if (regionOf(state.region).key !== state.region) state.region = "all";
    if (catOf(state.cat).key !== state.cat) state.cat = "all";
    if (sortOf(state.sort).key !== state.sort) state.sort = "no";
    document.body.dataset.tab = state.tab;
    renderHead();
    renderNav();
    renderView();
    updateMarkers(filteredPlaces());
    renderSheet();
  }

  /* ======================= EVENTS ======================= */
  function bind() {
    els.citybtn.addEventListener("click", () => navigate({ sheet: "city" }));
    els.regbtn.addEventListener("click", () => navigate({ sheet: "region" }));
    els.catbtn.addEventListener("click", () => navigate({ sheet: "cat" }));
    els.findbtn.addEventListener("click", () => {
      if (state.searchOpen) closeSearch();
      else {
        searchPushed = true;
        navigate({ searchOpen: true });
        setTimeout(() => els.q.focus(), 40);
      }
    });
    els.qx.addEventListener("click", closeSearch);
    els.q.addEventListener("input", () => commit({ q: els.q.value }));
    els.find.addEventListener("submit", (e) => {
      e.preventDefault();
      els.q.blur();
    });

    els.veil.addEventListener("click", backSheet);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.sheet) backSheet();
        else if (state.searchOpen) closeSearch();
      }
    });

    $$(".nav button").forEach((b) => {
      b.addEventListener("click", () => {
        if (b.id === "nav-random") {
          navigate({ sheet: "random", randomId: pickRandomId() });
        } else if (b.dataset.tab) {
          const tab = b.dataset.tab;
          if (state.tab === tab && !state.sheet) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          navigate({ tab, sheet: null });
        }
      });
    });

    els.sheet.addEventListener("click", (e) => {
      const t = e.target.closest("[data-close],[data-pick-region],[data-pick-cat],[data-city],[data-pick-sort],[data-rand-again],[data-rand-go],[data-rand-save]");
      if (!t) return;
      if (t.hasAttribute("data-close")) {
        backSheet();
      } else if (t.dataset.pickRegion) {
        commit({ region: t.dataset.pickRegion, sheet: null });
      } else if (t.dataset.pickCat) {
        commit({ cat: t.dataset.pickCat, sheet: null });
      } else if (t.dataset.city) {
        const ct = CFG.cities[t.dataset.city];
        if (!ct) return;
        if (ct.comingSoon) {
          toast(ct.name + "는 아직 준비 중이에요. 조금만 기다려 주세요!");
          return;
        }
        if (ct.id === state.city) {
          commit({ sheet: null });
          return;
        }
        commit({ city: ct.id, sheet: null, tab: "map", region: "all", cat: "all", sort: "no", q: "", hideClosed: false, mine: false, randomId: null });
      } else if (t.dataset.pickSort) {
        const key = t.dataset.pickSort;
        if (key === "near") {
          requestLocation((ok) => commit({ sort: ok ? "near" : state.sort === "near" ? "no" : state.sort, sheet: null }));
        } else {
          commit({ sort: key, sheet: null });
        }
      } else if (t.hasAttribute("data-rand-again")) {
        commit({ randomId: pickRandomId() });
      } else if (t.dataset.randGo) {
        const id = t.dataset.randGo;
        commit({ sheet: null, tab: "map" });
        setTimeout(() => selectPlace(id, "card"), 60);
      } else if (t.dataset.randSave) {
        toggleSave(t.dataset.randSave);
        els.sheet.innerHTML = sheetHTML();
      }
    });

    els.view.addEventListener("click", (e) => {
      const saveBtn = e.target.closest("[data-save]");
      if (saveBtn) {
        toggleSave(saveBtn.dataset.save);
        return;
      }
      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        selectPlace(openBtn.dataset.open, "card");
        return;
      }
      const folderBtn = e.target.closest("[data-folder]");
      if (folderBtn) {
        const v = folderBtn.dataset.folder;
        if (v === "mine") navigate({ tab: "map", mine: true, region: "all", cat: "all" });
        else if (v.indexOf("cat:") === 0) navigate({ tab: "map", region: "all", cat: v.slice(4), mine: false });
        else if (v.indexOf("reg:") === 0) navigate({ tab: "map", cat: "all", region: v.slice(4), mine: false });
        return;
      }
      if (e.target.closest("[data-goto='map']")) {
        navigate({ tab: "map" });
        return;
      }
      if (e.target.closest("#sortbtn")) {
        navigate({ sheet: "sort" });
        return;
      }
      if (e.target.closest("#minebtn")) {
        commit({ mine: !state.mine });
        return;
      }
      if (e.target.closest("#todaybtn")) {
        commit({ hideClosed: !state.hideClosed });
        return;
      }
      if (e.target.closest("#resetbtn") || e.target.closest("[data-reset]")) {
        commit({ region: "all", cat: "all", hideClosed: false, mine: false, q: "", searchOpen: false });
        els.q.value = "";
        return;
      }
      const refBtn = e.target.closest("#mapreset");
      if (refBtn) fitBounds(filteredPlaces());
    });

    els.maptoggle.addEventListener("click", () => {
      mapCollapsed = !mapCollapsed;
      document.body.classList.toggle("map-collapsed", mapCollapsed);
      els.maptoggle.textContent = mapCollapsed ? "지도 펼치기" : "지도 접기";
      setTimeout(() => map && map.invalidateSize(), 300);
    });
    els.mapreset.addEventListener("click", () => fitBounds(filteredPlaces()));

    window.addEventListener("resize", () => {
      if (map) setTimeout(() => map.invalidateSize(), 120);
    });
  }

  /* ======================= BOOT ======================= */
  function boot() {
    cacheEls();
    bind();
    initMap();
    if (history.state && history.state.__am) state = Object.assign({}, DEFAULT, history.state);
    history.replaceState(hist(state), "");
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

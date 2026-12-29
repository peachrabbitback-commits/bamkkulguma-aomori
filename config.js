/* ============================================================
   CITY_CONFIG — plug-and-play multi-city config
   To add a city later (e.g. Yokohama, Kumamoto):
     1) add an entry under `cities` here (id, name, center, zoom,
        regions, categories, branding)
     2) add its places array in `data/places.js`
        → window.PLACES_DATA.<cityId> = [ ... ]
   The UI reads everything from this config; no other edits needed.
   ============================================================ */
window.CITY_CONFIG = {
  defaultCity: "aomori",
  countries: { center: [40.826, 140.737] },

  /* sort options shared by every city */
  sorts: [
    { key: "no", label: "추천·번호 순", short: "지도 번호 순" },
    { key: "rating", label: "평점 높은 순", short: "평점 높은 순" },
    { key: "price", label: "저렴한 순", short: "저렴한 순" },
    { key: "near", label: "가까운 순", short: "가까운 순" }
  ],

  cities: {
    aomori: {
      id: "aomori",
      name: "아오모리",
      nameJa: "青森",
      title: "아오모리 미식·사케 지도",
      center: [40.826, 140.737],
      zoom: 13.5,
      focusZoom: 15.5,
      maxZoom: 18,
      accent: "#F2503F",
      headline: "아오모리에서 뭐 먹지?",
      regions: [
        { key: "all",        label: "아오모리 어디든", modalLabel: "어디든",           icon: "ic-reg-all" },
        { key: "aomori",     label: "아오모리역·시내", modalLabel: "아오모리역·시내", icon: "ic-reg-aomori" },
        { key: "shinaomori", label: "신아오모리역",    modalLabel: "신아오모리역",    icon: "ic-reg-shinaomori" },
        { key: "hirosaki",   label: "히로사키",        modalLabel: "히로사키",        icon: "ic-reg-hirosaki" },
        { key: "hachinohe",  label: "하치노헤",        modalLabel: "하치노헤",        icon: "ic-reg-hachinohe" },
        { key: "other",      label: "아오모리공항·기타", modalLabel: "아오모리공항·기타", icon: "ic-reg-other" }
      ],
      categories: [
        { key: "all",       label: "맛있는 거",        modalLabel: "맛있는 거",       color: "#F2A03D", icon: "ic-cat-all" },
        { key: "seafood",   label: "해산물·놋케동",    modalLabel: "해산물·놋케동",   color: "#2F80ED", icon: "ic-cat-seafood" },
        { key: "ramen",     label: "라멘(니보시 등)",  modalLabel: "라멘(니보시 등)", color: "#F2994A", icon: "ic-cat-ramen" },
        { key: "izakaya",   label: "이자카야·향토요리", modalLabel: "이자카야·향토요리", color: "#EB5757", icon: "ic-cat-izakaya" },
        { key: "sake",      label: "사케·주판점",      modalLabel: "사케·주판점",     color: "#8E5CD9", icon: "ic-cat-sake" },
        { key: "meat",      label: "야키토리·고기",    modalLabel: "야키토리·고기",   color: "#B5651D", icon: "ic-cat-meat" },
        { key: "cafe",      label: "카페·사과디저트",  modalLabel: "카페·사과디저트", color: "#E86A92", icon: "ic-cat-cafe" },
        { key: "shop",      label: "한텐·쇼핑",        modalLabel: "한텐·쇼핑",       color: "#27AE60", icon: "ic-cat-shop" },
        { key: "stay",      label: "숙소",            modalLabel: "숙소",            color: "#12A594", icon: "ic-cat-stay" }
      ],
      footer: "© 밤꿀구마 · Aomori Map",
      dataNote: "타베로그·구글 평점과 영업·휴무는 2026-12-29 확인 기준이에요. ★ 내 저장은 예지의 Google Maps 저장 목록에서 가져왔어요. 방문 전에 한 번 더 확인해 주세요."
    },

    /* --- slots for the next cities (wired to the header switcher) --- */
    yokohama: {
      id: "yokohama", name: "요코하마", nameJa: "横浜",
      comingSoon: true
    },
    kumamoto: {
      id: "kumamoto", name: "구마모토", nameJa: "熊本",
      comingSoon: true
    }
  }
};

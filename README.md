# 🗺️ 아오모리 미식·사케 지도 (밤꿀구마 · Aomori Map)

예지의 아오모리 여행용 모바일 우선 인터랙티브 지도. `roe-kumamoto` 스타일(크림 모눈종이 배경 + 카드 리스트 + Leaflet 지도)을 따르고,
도시를 바꿔 끼울 수 있게 `CITY_CONFIG` 구조로 만들었어요. (다음: 요코하마, 구마모토)

## 파일 구성

```
index.html          화면 뼈대
styles.css          크림 모눈종이 테마 · 모바일/데스크톱 레이아웃
config.js           CITY_CONFIG (도시 id·이름·중심 좌표·줌·지역·카테고리·색·브랜딩·정렬 옵션)
app.js              UI 로직 (필터·정렬·오늘 휴무·검색·저장·랜덤·Leaflet 핀 연동·뒤로가기)
data/places.js      window.PLACES_DATA.aomori = [ …73곳… ]
data/places.json    같은 데이터의 JSON 판 (city, count, savedCount, places[])
images/             가게 사진 + 카테고리 플레이스홀더 SVG 8장(ph-*.svg)
```

배포에 필요한 것은 위 목록뿐입니다 (`test_map.py`, `build_data.py`, `fetch_images.py`, `.ref/` 는 작업용).

## 데이터

- 총 **73곳** (2026-12-29 기준)
  - **예지 Google Maps 저장 목록 24곳 병합** (`work/saved-maps/aomori-saved.json`에서 자동 병합)
    - 기존 리스트와 같은 가게 11곳: `savedByUser:true` + `userList` + `googleRating/Reviews` + `mapsUrl` 부여
    - 새로 추가한 13곳: ReLabo, 도미인 아오모리, Aomori Shokudo(青森食堂), 串焼や軍鶏, 炭火焼淳晴(あっぱれ), 炭火焼き鳥 鮮魚 あだち, 六兵衛, 池野屋酒店, 酒のなかむら, 吉田(Yoshita) Liquor Store, 神戸酒店, 酒舗たかはし, 珈琲茶館 麦藁帽子
  - 지역: 아오모리역·시내 46 / 신아오모리역 5 / 히로사키 9 / 하치노헤 9 / 아오모리공항·기타 4
  - 카테고리: 해산물·놋케동 12 / 라멘(니보시 등) 14 / 이자카야·향토요리 11 / 사케·주판점 15 /
    카페·사과디저트 9 / 야키토리·고기 6 / 한텐·쇼핑 4 / **숙소 2** (신규 카테고리 — ReLabo, 도미인 아오모리)
- 좌표: 국토지리원 주소검색 API(国土地理院 AddressSearch) 기준 + 저장 목록 24곳은 구글맵 좌표 그대로. 같은 건물(아우가, A-FACTORY, 신아오모리역, 八食센터)은 핀 겹침 방지용 소량 오프셋.
- 평점 두 종류를 구분해 표시:
  - `rating` = **타베로그 평점** (확인된 가게만, 미확인은 `null` — 지어내지 않음)
  - `googleRating` / `googleReviews` = **예지가 저장한 구글맵 장소의 평점·리뷰 수** (`savedByUser:true` 인 24곳 전부)
- 저장 목록 필드: `savedByUser`, `userList`(저장 목록 이름: `술`·`음식점`·`주류상점`·`숙소`·`커피(스페셜티)`), `googleName`, `googleCategory`, `googleCid`, `mapsUrl`, `googleRating`, `googleReviews` / `gmap` 링크는 저장 목록의 `mapsUrl`(cid 링크)로 교체
- 휴무일: 확인된 정기휴무만 `closed` 배열(0=일 … 6=토, Asia/Tokyo 기준). "매월 제1·3주 월요일" 같은 규칙 휴무는 배열에 넣지 않고 설명문에 적음.
- 사진: 타베로그 리뷰 사진 CDN / 공식 사이트 og:image / 호텔 공식 홈페이지에서 받아 400×400 크롭. 사진이 마땅치 않은 6곳(すずのき·藤田呉服店·가토사케텐·톱테일러·요시타·고베사케텐)은 카테고리 일러스트 플레이스홀더.
- 전화 문의는 하지 않았고, 가게 연락처는 데이터에 넣지 않음.

## 기능

- 문장형 필터: `지금 [아오모리 어디든 ▾] 에서 [뭐가 당기세요? ▾] 먹고 싶어` → 3열 아이콘 그리드 바텀시트(선택 시 노란색 + 검정 테두리), 숙소 포함 8카테고리
- 정렬: 추천·번호 순 / 평점 높은 순(타베로그) / 저렴한 순 / 가까운 순(위치 권한 거부 시 토스트 후 원래 정렬 유지)
- `★ 내 저장` 토글 (리스트 상단 pill): 예지가 구글맵에 저장해 둔 24곳만 보기
- `오늘 휴무 빼기` 토글 (Asia/Tokyo 요일 기준, 해당 카드엔 빨간 `오늘 정기휴무` 배지)
- 검색: 가게 이름·일본어명·동네·메뉴·설명 토큰 검색
- Leaflet 지도: 번호 핀(카테고리 색), 핀 클릭 → 팝업 + 카드로 스크롤·강조 / 카드 클릭 → 지도 이동 + 팝업
  - 모바일: 상단 고정 지도(46svh, `지도 접기` 토글) + 아래 카드 리스트
  - 데스크톱: 왼쪽 리스트 + 오른쪽 고정 지도(100vh)
  - 타일: OpenStreetMap 표준 타일 + 따뜻한 톤 CSS 필터 (API 키 불필요)
- 카드 배지: `★ 내 저장`(가는 테두리 pill) · `타베로그 X.XX` · `구글 X.X (리뷰 수)` · 가격대 · `오늘 정기휴무`
- 하트 저장(localStorage `bamkkulguma-aomori-saved-v1`, 내 브라우저 저장), `저장` 탭
- `폴더` 탭: 맨 위 `★ 내 저장` 폴더 + 카테고리별·지역별 폴더 그리드 → 탭하면 해당 필터로 지도 탭 이동
- `🎲 랜덤` : 현재 필터에서 한 곳 뽑기(다시 뽑기 / 지도에서 보기 / 저장)
- 도시 전환: 헤더 `아오모리 ▾` → 아오모리(현재) · 요코하마(준비 중) · 구마모토(준비 중)
- Android 뒤로가기: 열린 시트/검색/탭/필터 상태를 `history.pushState` 로 쌓아 두어 뒤로가기가 사이트를 닫지 않고 하나씩 닫힘

## 도시 추가 방법 (요코하마 52곳 · 구마모토 57곳 저장 목록 준비됨)

1. `config.js` 의 `cities` 에 도시 항목을 추가 (`center`, `zoom`, `regions`, `categories`, `footer`, `dataNote` …)
2. `data/places.js` 에 `window.PLACES_DATA.<cityId> = [ { id, no, area, cat, name, ja, lat, lng, rating, price, priceFrom, closed, hours, desc, photo, tabelog, gmap, savedByUser, userList, googleRating, googleReviews, mapsUrl }, … ]` 추가
   - 저장 목록(`work/saved-maps/yokohama-saved.json`, `kumamoto-saved.json`)의 항목은 `build_data.py` 의 `SAVED_MATCH_CID` + `NEW_SAVED` 패턴 그대로 옮기면 돼요.
3. `app.js` 는 수정 없이 동작합니다. (아이콘은 `ART` 의 `ic-reg-*`, `ic-cat-*` 키 재사용 가능)

## GitHub Pages 배포 (아직 안 함 — 확인 후 진행)

대상 저장소: `peachrabbitback-commits/bamkkulguma-aomori` (기존 `work/conbini-dex/`·다른 저장소는 건드리지 않음)
배포용 산출물만 정리해 둔 폴더: `work/bamkkulguma-aomori/`

```bash
# work/bamkkulguma-aomori/ 를 새 저장소에 그대로 커밋·푸시 → Settings ▸ Pages ▸ Deploy from branch(main / root)
```

## 로컬 확인

```bash
python3 -m http.server 8000 --directory work/aomori-map   # http://localhost:8000
# 자동 점검 + 스크린샷 (Playwright)
LD_LIBRARY_PATH=/workspace/.pw-libs/usr/lib/x86_64-linux-gnu PLAYWRIGHT_BROWSERS_PATH=/workspace/.pw-browsers \
  python3 work/aomori-map/test_map.py
```

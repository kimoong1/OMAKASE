# 세종초밥 오이시 - 공식 웹사이트

> 세종 최고급 오마카세, 횟집, 초밥 전문점

![세종오마카세](https://img.shields.io/badge/세종오마카세-Premium-gold)
![세종횟집](https://img.shields.io/badge/세종횟집-Fresh-blue)
![세종초밥](https://img.shields.io/badge/세종초밥-Authentic-red)

## 🍣 소개

세종초밥 오이시는 세종특별자치시에 위치한 프리미엄 일식 레스토랑입니다. 최상급 제철 생선과 숙련된 장인의 손길이 만나 탄생하는 진정한 일식의 맛을 선보입니다.

### 주요 특징

- 🥢 **프리미엄 오마카세 코스** - 계절별 특선 요리
- 🐟 **신선한 제철 생선** - 매일 아침 직송
- 👥 **단체석 완비** - 모임, 회식 최적
- ⭐ **숙련된 장인** - 20년 경력 셰프

## 📍 위치 정보

- **주소**: 세종특별자치시
- **전화**: [010-5938-8997](tel:010-5938-8997)
- **좌표**: 36.5082343, 127.2624604
- **네이버 플레이스**: [세종초밥 오이시](https://map.naver.com/p/entry/place/1630035875?lng=127.2624604&lat=36.5082343&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202511012205&locale=ko&svcName=map_pcv5&entry=plt&searchType=place&c=15.00,0,0,0,dh)

## ⏰ 영업시간

| 구분 | 시간 |
|-----|------|
| 점심 | 11:30 - 15:00 |
| 저녁 | 17:30 - 22:00 |
| 휴무 | 매주 월요일 |

## 🍱 메뉴

### 오마카세
- **프리미엄 오마카세 코스** - 150,000원
- **스페셜 오마카세 코스** - 200,000원

### 초밥
- **특선 모듬초밥** - 45,000원
- **프리미엄 모듬초밥** - 65,000원

### 회
- **모듬회 (소)** - 50,000원
- **특선회 (대)** - 90,000원

### 특선요리
- **오이시 특선 도시락** - 35,000원
- **제철 해산물 덮밥** - 28,000원

## 🔍 SEO 최적화

이 웹사이트는 다음과 같은 SEO 최적화가 적용되어 있습니다:

### 1. 검색 엔진 최적화 (SEO)
- ✅ 메타 태그 최적화 (title, description, keywords)
- ✅ 시맨틱 HTML5 구조
- ✅ Schema.org 구조화된 데이터 (Restaurant, LocalBusiness)
- ✅ Open Graph 프로토콜 (소셜 미디어 공유)
- ✅ 캐노니컬 URL 설정
- ✅ 사이트맵 (sitemap.xml)
- ✅ 로봇 텍스트 (robots.txt)
- ✅ 반응형 디자인 (모바일 최적화)
- ✅ 페이지 로딩 속도 최적화
- ✅ 이미지 alt 태그 최적화

### 2. 지역 검색 최적화 (GEO)
- ✅ 지역 메타 태그 (geo.region, geo.placename, geo.position)
- ✅ ICBM 좌표 태그
- ✅ Schema.org GeoCoordinates
- ✅ 네이버 플레이스 연동
- ✅ 지역 키워드 최적화 (세종오마카세, 세종횟집, 세종초밥)

### 3. 답변 엔진 최적화 (AEO)
- ✅ FAQ Schema 준비
- ✅ Restaurant Schema (영업시간, 메뉴, 위치)
- ✅ 구조화된 데이터 (JSON-LD)
- ✅ 명확한 질문-답변 구조
- ✅ Featured Snippet 최적화

### 4. 주요 키워드
```
주요 키워드:
- 세종오마카세
- 세종횟집
- 세종초밥
- 세종일식
- 세종맛집
- 세종 오마카세 맛집
- 세종 횟집 추천
- 세종 초밥 전문점
- 세종 단체석
- 세종 회식장소
```

## 🚀 배포 가이드

### 1. 필수 설정

#### 이미지 파일 추가
웹사이트가 제대로 작동하려면 다음 이미지들을 `/images/` 디렉토리에 추가해야 합니다:

```
images/
├── hero-background.jpg (1920x1080 이상)
├── about-restaurant.jpg
├── omakase-premium.jpg
├── omakase-special.jpg
├── sushi-assorted.jpg
├── sushi-premium.jpg
├── sashimi-assorted.jpg
├── sashimi-premium.jpg
├── special-bento.jpg
├── special-bowl.jpg
├── reservation-interior.jpg
├── map-placeholder.jpg
├── og-image.jpg (1200x630)
├── icon-192.png
└── icon-512.png
```

#### 도메인 설정
`index.html` 파일에서 다음 URL들을 실제 도메인으로 변경:
- `og:url`
- `canonical` URL
- Sitemap URL

### 2. 성능 최적화

```bash
# 이미지 최적화 (ImageMagick 사용 예시)
mogrify -format webp -quality 85 *.jpg

# CSS/JS 압축 (production 배포 시)
npm install -g clean-css-cli uglify-js
cleancss -o styles/main.min.css styles/main.css
uglifyjs scripts/main.js -o scripts/main.min.js
```

### 3. 검색 엔진 등록

#### Google Search Console
1. https://search.google.com/search-console 방문
2. 속성 추가
3. sitemap.xml 제출

#### Naver Search Advisor
1. https://searchadvisor.naver.com 방문
2. 사이트 등록
3. sitemap.xml 제출

#### Daum/Kakao 검색등록
1. https://register.search.daum.net/index.daum 방문
2. 사이트 등록

## 📱 기능

- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱)
- ✅ 부드러운 스크롤 애니메이션
- ✅ 메뉴 탭 네비게이션
- ✅ 이미지 갤러리
- ✅ 빠른 전화 연결 버튼
- ✅ 네이버 플레이스 연동
- ✅ 다크 모드 대응
- ✅ 접근성 향상 (ARIA 라벨)
- ✅ SEO 최적화

## 🛠️ 기술 스택

- **HTML5** - 시맨틱 마크업
- **CSS3** - 현대적인 스타일링, 애니메이션
- **JavaScript** - 인터랙티브 기능
- **Google Fonts** - Noto Sans KR, Noto Serif KR
- **Schema.org** - 구조화된 데이터
- **Open Graph** - 소셜 미디어 최적화

## 📊 분석 도구 설정 (옵션)

### Google Analytics 추가
`index.html`의 `</head>` 태그 앞에 추가:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Naver Analytics 추가
```html
<!-- Naver Analytics -->
<script type="text/javascript" src="//wcs.naver.net/wcslog.js"></script>
<script type="text/javascript">
if(!wcs_add) var wcs_add = {};
wcs_add["wa"] = "YOUR_NAVER_ANALYTICS_ID";
wcs_do();
</script>
```

## 📞 문의

- **전화**: 010-5938-8997
- **위치**: 세종특별자치시
- **네이버 플레이스**: [방문하기](https://map.naver.com/p/entry/place/1630035875?lng=127.2624604&lat=36.5082343&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202511012205&locale=ko&svcName=map_pcv5&entry=plt&searchType=place&c=15.00,0,0,0,dh)

## 📝 라이선스

© 2025 세종초밥 오이시. All rights reserved.

---

**세종오마카세** | **세종횟집** | **세종초밥** | **단체석완비** | **세종일식맛집**

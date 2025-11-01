# 배포 가이드
## 세종초밥 오이시 웹사이트

이 문서는 웹사이트를 실제 서버에 배포하는 방법을 설명합니다.

---

## 📋 배포 전 체크리스트

### 1. 이미지 준비
- [ ] 모든 필수 이미지 파일을 `/images/` 디렉토리에 배치
- [ ] 이미지 최적화 완료 (WebP 형식 권장)
- [ ] 이미지 파일명이 HTML에서 참조하는 이름과 일치하는지 확인

### 2. 설정 확인
- [ ] `index.html`에서 도메인 URL 업데이트
- [ ] `sitemap.xml`에서 URL 업데이트
- [ ] 연락처 정보 확인 (전화번호, 주소)
- [ ] 네이버 플레이스 URL 확인

### 3. 테스트
- [ ] 로컬에서 웹사이트 정상 작동 확인
- [ ] 모든 링크 작동 확인
- [ ] 반응형 디자인 테스트 (모바일, 태블릿, 데스크톱)
- [ ] 브라우저 호환성 테스트

---

## 🚀 배포 방법

### 방법 1: 전통적인 웹 호스팅

#### A. 파일 업로드
1. FTP/SFTP 클라이언트 설치 (FileZilla 등)
2. 호스팅 서버 접속
3. 모든 파일을 `public_html` 또는 `www` 디렉토리에 업로드

#### B. 필수 파일 목록
```
/
├── index.html
├── robots.txt
├── sitemap.xml
├── manifest.json
├── .htaccess
├── /styles/
│   └── main.css
├── /scripts/
│   └── main.js
└── /images/
    └── (모든 이미지 파일)
```

### 방법 2: GitHub Pages (무료)

#### 단계별 가이드

1. **GitHub 저장소 생성**
```bash
git init
git add .
git commit -m "Initial commit: 세종초밥 오이시 웹사이트"
git branch -M main
git remote add origin https://github.com/your-username/sejong-sushi-oishi.git
git push -u origin main
```

2. **GitHub Pages 활성화**
- GitHub 저장소 → Settings → Pages
- Source: Deploy from a branch
- Branch: main / root
- Save

3. **커스텀 도메인 설정 (선택사항)**
- Custom domain에 도메인 입력
- DNS 설정에서 CNAME 레코드 추가

### 방법 3: Netlify (추천)

#### 장점
- ✅ 무료 HTTPS
- ✅ 자동 배포
- ✅ CDN 제공
- ✅ 쉬운 설정

#### 배포 단계

1. **Netlify 계정 생성**
   - https://www.netlify.com 방문
   - GitHub 계정으로 로그인

2. **사이트 배포**
```bash
# Netlify CLI 설치
npm install -g netlify-cli

# 로그인
netlify login

# 배포
netlify deploy --prod
```

3. **설정 파일 생성** (선택사항)
```bash
# netlify.toml 생성
cat > netlify.toml << 'EOF'
[build]
  publish = "."
  
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
  
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
EOF
```

### 방법 4: Vercel

1. **Vercel 계정 생성**
   - https://vercel.com 방문

2. **프로젝트 배포**
```bash
# Vercel CLI 설치
npm install -g vercel

# 로그인
vercel login

# 배포
vercel --prod
```

### 방법 5: AWS S3 + CloudFront

#### 고급 배포 (대규모 트래픽용)

1. **S3 버킷 생성**
   - Static website hosting 활성화

2. **파일 업로드**
```bash
aws s3 sync . s3://sejong-sushi-oishi --exclude ".git/*"
```

3. **CloudFront 설정**
   - CDN 배포 생성
   - HTTPS 인증서 설정

---

## 🔧 배포 후 설정

### 1. 검색 엔진 등록

#### Google Search Console
```
1. https://search.google.com/search-console 방문
2. "속성 추가" 클릭
3. URL 입력 및 소유권 확인
4. sitemap.xml 제출
```

#### Naver Search Advisor
```
1. https://searchadvisor.naver.com 방문
2. "사이트 등록" 클릭
3. 사이트 소유 확인
4. sitemap.xml 제출
```

#### Daum 검색등록
```
1. https://register.search.daum.net/index.daum 방문
2. 사이트 등록 신청
```

### 2. 분석 도구 설정

#### Google Analytics
```html
<!-- index.html의 </head> 전에 추가 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

#### Naver Analytics
```html
<!-- index.html의 </body> 전에 추가 -->
<script type="text/javascript" src="//wcs.naver.net/wcslog.js"></script>
<script type="text/javascript">
if(!wcs_add) var wcs_add = {};
wcs_add["wa"] = "s_XXXXXXXX";
wcs_do();
</script>
```

### 3. 소셜 미디어 연동

- [ ] Facebook 페이지 생성 및 링크
- [ ] Instagram 프로필 생성 및 링크
- [ ] 네이버 블로그 개설
- [ ] 카카오톡 채널 개설

---

## 🔒 보안 설정

### SSL/HTTPS 인증서
대부분의 현대 호스팅은 무료 Let's Encrypt 인증서 제공

```bash
# Certbot으로 수동 설치 (필요시)
sudo certbot --apache -d 세종초밥오이시.com
```

### .htaccess 보안 강화
이미 포함된 보안 헤더 확인:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection

---

## 📊 성능 최적화

### 이미지 최적화
```bash
# WebP 변환 (ImageMagick)
for img in images/*.jpg; do
    cwebp -q 85 "$img" -o "${img%.jpg}.webp"
done

# PNG 압축
optipng -o7 images/*.png

# JPEG 압축
jpegoptim --max=85 images/*.jpg
```

### CSS/JS 압축
```bash
# CSS 압축
npx clean-css-cli -o styles/main.min.css styles/main.css

# JS 압축
npx uglify-js scripts/main.js -o scripts/main.min.js -c -m
```

### CDN 설정
- Cloudflare (무료)
- AWS CloudFront
- Google Cloud CDN

---

## 🧪 테스트 도구

### 성능 테스트
- **Google PageSpeed Insights**: https://pagespeed.web.dev/
- **GTmetrix**: https://gtmetrix.com/
- **WebPageTest**: https://www.webpagetest.org/

### SEO 테스트
- **Google Search Console**: 검색 성능
- **Naver 사이트 최적화**: https://searchadvisor.naver.com/
- **Ahrefs**: 백링크 분석

### 모바일 테스트
- **Google Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly
- **Responsinator**: http://www.responsinator.com/

---

## 📈 모니터링

### 필수 지표
- 페이지 로딩 시간
- 검색 엔진 순위
- 유입 경로
- 전환율 (예약/문의)
- 이탈률

### 정기 점검 (월 1회)
- [ ] 웹사이트 정상 작동 확인
- [ ] 링크 깨짐 확인
- [ ] 검색 순위 확인
- [ ] 분석 데이터 리뷰
- [ ] 백업 확인

---

## 🆘 문제 해결

### 일반적인 문제

#### 1. 이미지가 표시되지 않음
```
원인: 파일 경로 오류
해결: 이미지 경로 확인, 파일명 대소문자 확인
```

#### 2. CSS가 적용되지 않음
```
원인: 파일 경로 오류 또는 캐시
해결: Ctrl+F5로 캐시 삭제, 경로 확인
```

#### 3. 모바일에서 레이아웃 깨짐
```
원인: viewport 메타 태그 누락
해결: <meta name="viewport" content="width=device-width, initial-scale=1.0"> 확인
```

#### 4. 검색 결과에 나타나지 않음
```
원인: 인덱싱 대기 중
해결: 
- robots.txt 확인
- sitemap.xml 제출
- Google Search Console에서 색인 요청
- 1-2주 대기
```

---

## 📞 기술 지원

배포 관련 문의:
- **전화**: 010-5938-8997
- **이메일**: tech@세종초밥오이시.com

---

## 📝 버전 관리

### 버전 히스토리
- **v1.0.0** (2025-11-01)
  - 초기 웹사이트 출시
  - SEO/GEO/AEO 최적화 완료
  - 반응형 디자인 구현

### 업데이트 계획
- **v1.1.0** - 온라인 예약 시스템
- **v1.2.0** - 다국어 지원 (영어, 중국어)
- **v2.0.0** - 회원 시스템 및 포인트 적립

---

**마지막 업데이트**: 2025-11-01

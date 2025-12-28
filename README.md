# 도쿄 라멘집 가이드 🍜

일본 도쿄의 라멘집을 구 단위로 탐색할 수 있는 웹 서비스입니다.

## 주요 기능

- 🗺️ Google Maps 기반 지도 표시
- 🏘️ 도쿄 23구 단위 필터링
- 📍 라멘집 위치 마커 표시
- 📝 라멘집 상세 정보 표시
- 📱 반응형 디자인

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. Google Maps API 키 설정

`.env` 파일을 생성하고 Google Maps API 키를 설정하세요:

```bash
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

Google Maps API 키 발급 방법:
1. [Google Cloud Console](https://console.cloud.google.com/)에 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. "API 및 서비스" > "라이브러리"에서 "Maps JavaScript API" 활성화
4. "사용자 인증 정보"에서 API 키 생성
5. 생성된 키를 `.env` 파일에 추가

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

### 4. 빌드

```bash
npm run build
```

## 사용 방법

1. 좌측 사이드바에서 원하는 구를 선택하세요
2. 선택한 구의 라멘집들이 지도에 마커로 표시됩니다
3. 마커를 클릭하거나 좌측 목록의 라멘집을 클릭하면 상세 정보를 볼 수 있습니다
4. "전체"를 선택하면 모든 라멘집을 볼 수 있습니다

## 기술 스택

- React 18
- Vite
- Google Maps JavaScript API
- @react-google-maps/api

## 프로젝트 구조

```
├── src/
│   ├── data/
│   │   └── ramenShops.js    # 라멘집 데이터
│   ├── App.jsx              # 메인 컴포넌트
│   ├── App.css              # 스타일
│   ├── main.jsx             # 엔트리 포인트
│   └── index.css            # 글로벌 스타일
├── index.html
├── package.json
└── vite.config.js
```

## 라이센스

MIT


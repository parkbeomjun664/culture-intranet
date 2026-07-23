# 다문화 쉼터 인트라넷 (culture-intranet)

> 다문화 쉼터의 입주자·봉사·시설 현황을 한 곳에서 관리하는 **사내 인트라넷 웹앱**입니다.
> **2020년, 중학교 3학년 때 만든 첫 풀스택 프로젝트**입니다.

<br />

## 📌 이 저장소에 대해

이 프로젝트는 **2020년 5월 ~ 10월**, 제가 **중학교 3학년이던 시절**에 만든 것입니다.
프론트엔드부터 백엔드·DB까지 혼자 붙여본 **첫 풀스택 경험**이고,
지금의 저를 만든 출발점이라 **당시 코드를 그대로** 남겨두었습니다.

> ⚠️ 현재 기준의 코드 품질·설계를 보여주는 저장소가 아닙니다.
> 최근 작업물은 **[여기서 만나!](https://github.com/parkbeomjun664/Meet-here-)** 를 봐주세요.
> 이 저장소는 **"어디서 시작했는지"** 를 보여주기 위한 기록입니다.

<br />

## 🛠 기술 스택

| 구분 | 사용 기술 |
|---|---|
| **Frontend** | Vue 2, Vuex, Vue Router, SCSS, webpack, Babel |
| **Backend** | Node.js, Express, JWT(jsonwebtoken), Joi |
| **Database** | MSSQL (`mssql` 드라이버) |
| **기타** | Chart.js · ApexCharts(통계 차트), Winston(로깅), Materialize CSS |

<br />

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| 🔐 **로그인 / 인증** | JWT 토큰 발급 후 **HttpOnly 쿠키**로 전달, 미들웨어에서 검증 |
| 👮 **권한 관리** | `privilege` 미들웨어로 그룹별 메뉴·API 접근 권한 분리 |
| 👤 **사용자 관리** | 웹 사용자 등록·수정·삭제 (비밀번호는 암호화 저장) |
| 🏠 **숙소 관리** | 숙소 마스터 정보 및 **현 입주자 현황** 조회 |
| 🤝 **봉사 · 진료 · 사진** | 봉사 활동, 치과 진료, 사진 기록 관리 |
| 📊 **웹 리포트** | 그룹 권한에 따라 노출되는 리포트 메뉴 + 통계 차트 |

<br />

## 📂 구조

```
culture-intranet/
├── src/                      # 프론트엔드 (Vue 2)
│   ├── components/           # 화면별 컴포넌트 (login, usermanage, dormitory, ...)
│   ├── store/                # Vuex 모듈 (user, master, status, webreport, ...)
│   ├── js/                   # router · axios 인스턴스 · 유틸
│   └── scss/
│
└── server/                   # 백엔드 (Express)
    ├── api/                  # 엔드포인트별 router + controller
    │   ├── auth/             # 로그인 · 토큰 발급
    │   ├── user/  group/     # 사용자 · 그룹 권한
    │   ├── loc/              # 숙소 마스터 · 입주 현황
    │   └── report/           # 웹 리포트
    ├── middleware/           # auth(인증) · privilege(권한)
    └── src/
        ├── controller/       # 실제 비즈니스 로직
        └── utils/            # mssql 커넥션 · logger · 에러 정의
```

> 백엔드 상세 문서는 [`server/README.txt`](server/README.txt) 에 있습니다.

<br />

## 🚀 실행 방법

**MSSQL 없이도 실행할 수 있습니다.** `MOCK_DB=true` 로 두면 가짜 데이터로 동작합니다.

```bash
# 1) 백엔드
cd server
npm install
# server/config/.env 생성 (server/README.txt의 예시 참고)
npm start

# 2) 프론트엔드
npm install
npm run dev
```

> 🔑 `.env` 는 저장소에 포함되어 있지 않습니다. 실제 접속 정보는 커밋하지 않습니다.

<br />

## 🔍 지금 다시 보면 (회고)

5년이 지나 다시 보니 아쉬운 점이 분명하게 보입니다. 그때는 몰랐던 것들입니다.

- **커밋 메시지** — `last`, `찐막` 같은 메시지가 많습니다. 무엇을 왜 바꿨는지 남기지 않아, 지금 히스토리를 되짚기 어렵습니다. 이후 프로젝트에서는 **변경 의도를 남기는 습관**을 들였습니다.
- **테스트 코드 부재** — 인증·권한처럼 틀리면 치명적인 로직에도 검증 장치가 없습니다.
- **에러 처리** — API 실패 시 사용자에게 상황을 알려주는 흐름이 부족합니다.
- **설정 관리** — 예시 `.env`에 실제 값을 적어두었던 점이 가장 큰 실수였습니다. **비밀정보는 저장소에 남기면 안 된다**는 걸 이때 배웠습니다.

그럼에도 이 프로젝트에서 **JWT 인증 흐름, 권한 분리, DB 연동**을 직접 부딪히며 익혔고,
그 경험이 이후 개발의 기반이 되었습니다.

<br />

## 🔗 관련 저장소

- **[여기서 만나!](https://github.com/parkbeomjun664/Meet-here-)** — 최근 작업물 (React 19 · TypeScript · 카카오맵 API)

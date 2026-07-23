설명
------------

본 패키지는 다문화 쉼터 프로젝트의 Web back-end 프로그램입니다.
Web report front-end에서 요구하는 정보의 처리 및 전송을 담당합니다.



폴더 구조
------------

.
├── README.txt                          : Readme
├── api                                 : server api endpoint "/api" 에 해당하는 router 폴더
│   ├── auth                            : server api endpoint "/api/auth"
│   │   ├── auth.controller.js          : "/api/auth" 로 들어오는 http 요청 처리 로직
│   │   └── router.js                   : "/api/auth" 의 세분화 router
│   ├── group
│   │   ├── group.controller.js
│   │   └── router.js
│   ├── loc
│   │   ├── loc.master.controller.js
│   │   ├── loc.status.controller.js
│   │   └── router.js
│   ├── report
│   │   ├── report.controller.js
│   │   └── router.js
│   └── router.js
├── config                              
    └── .env                            : 프로그램 시작에 필요한 환경변수 저장.
├── index.js                            : 프로그램 메인 파일
├── log                                 : 프로그램 log 저장 폴더
├── middleware                          
│   ├── auth.js                         : 사용자 로그인 인증 관련 middleware
│   └── privilege.js                    : 사용자 요청 권한 처리 관련 middleware
├── package-lock.json       
├── package.json                        : 패키지 설정 파일
└── src         
    ├── controller                      : 실제 처리 로직
    │   ├── group                       : "그룹별 레포트 권한" 관련
    │   ├── loc                         : "숙소마스터 / 현입주자 현황" 관련
    │   ├── report                      : "웹레포트메뉴" 관련
    │   └── user                        : "웹 사용자" 관련
    └── utils
        ├── logger.js                   : Logging module
        ├── mssql.js                    : mssql connection driver
        └── userError.js


요구사항
------------

 * Node.js >= 12.13 (LTS) (https://nodejs.org/ko/)


사용법
------------

1. (CMD) npm install 실행
2. ./config/.env 파일에 환경변수 설정

        [.env 파일 내용]
        SERVER_PORT=3000

        TZ=Asia/Seoul
        JWT_SECRET=<임의의 긴 랜덤 문자열>
        AUTH_HOST=

        MOCK_DB=false

        DB_URL=127.0.0.1
        DB_NAME=MESDB
        DB_USER=<DB 계정>
        DB_PASSWORD=<DB 비밀번호>
        DB_PORT=1433

   ※ 실제 값은 저장소에 커밋하지 않는다. .env 는 .gitignore 처리되어 있다.

3. (CMD) npm start 실행 (프로그램 실행)


MSSQL 없이 개발하기
------------

MOCK_DB=true 로 두면 MSSQL 에 접속하지 않고 src/utils/mockDb.js 의
가짜 데이터를 사용한다. 로그인 가능한 테스트 계정은 아래와 같다.

        아이디 207190 / 비밀번호 207190
        아이디 admin  / 비밀번호 admin

사용자 목록을 제외한 나머지 테이블은 빈 값을 돌려주므로 해당 화면에는
데이터가 표시되지 않는다. 실제 DB 에 붙일 때는 MOCK_DB=false 로 바꾼다.

AUTH_HOST 를 비워두는 이유는, 값이 있으면 로그인 쿠키의 Domain 속성으로
들어가는데 127.0.0.1 같은 IP 를 Domain 으로 지정하면 브라우저가 쿠키를
버리기 때문이다. 비워두면 Domain 없는 host-only 쿠키로 내려간다.



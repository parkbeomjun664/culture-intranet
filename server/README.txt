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
        AUTH_HOST=127.0.0.1

        DB_URL=127.0.0.1
        DB_NAME=MESDB
        DB_USER=<DB 계정>
        DB_PASSWORD=<DB 비밀번호>
        DB_PORT=1433
    
3. (CMD) npm start 실행 (프로그램 실행)


작성자
-----------

 * 문성준 - colonist4@gmail.com
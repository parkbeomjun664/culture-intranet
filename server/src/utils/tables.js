/**
 * DB 테이블명. mssql.js 와 mockDb.js 가 함께 쓰기 때문에
 * (순환 참조를 피하려고) 별도 모듈로 분리했다.
 */
const TABLES = {
    user: "RWEBUSRDEF",
    report: "RWEBFUNDEF",
    group_report: "RWEBGRPFUN",
    loc_master: "CSHPLOCSTS",
    loc_status: "CSHPLOTLOC"
}

module.exports = { TABLES };

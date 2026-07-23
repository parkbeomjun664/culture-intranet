/**
 * MSSQL 없이 서버를 띄우기 위한 가짜 DB.
 * MOCK_DB=true 일 때만 utils/mssql.js 가 이걸 사용한다.
 *
 * 컨트롤러들이 쓰는 형태가 전부 `pool.request().query(sql)` -> `{ recordset }`
 * 하나뿐이라, 그 지점만 흉내내면 컨트롤러는 수정할 필요가 없다.
 */

const { encrypt } = require('../controller/user/util');
const { TABLES } = require('./tables');

/** 테이블명 -> 행 목록 */
const DATA = {
    // PASSWORD 는 DB 에 평문이 아니라 encrypt(비밀번호, 아이디) 결과로 저장된다.
    [TABLES.user]: [
        { USER_ID: '207190', USER_DESC: '테스트 사용자', PASSWORD: encrypt('207190', '207190') },
        { USER_ID: 'admin',  USER_DESC: '관리자',       PASSWORD: encrypt('admin', 'admin') },
    ],
    [TABLES.report]: [],
    [TABLES.group_report]: [],
    [TABLES.loc_master]: [],
    [TABLES.loc_status]: [],
};

/**
 * `SELECT * FROM T WHERE COL='v'` 정도만 해석한다.
 * 그 밖의 쿼리는 빈 recordset 을 돌려준다.
 */
function runQuery(sql) {
    const from = /FROM\s+(\w+)/i.exec(sql);
    if (!from) return [];

    const rows = DATA[from[1]];
    if (!rows) return [];

    const where = /WHERE\s+(\w+)\s*=\s*'([^']*)'/i.exec(sql);
    if (!where) return rows;

    const [, column, value] = where;
    return rows.filter((row) => String(row[column]) === value);
}

function createMockPool() {
    return {
        request() {
            return {
                query: async (sql) => ({ recordset: runQuery(sql) }),
            };
        },
        close: async () => {},
    };
}

module.exports = { createMockPool };

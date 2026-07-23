const {
    ConnectionPool
} = require('mssql')

const { TABLES } = require('./tables');

var POOL = null;

function createPool() {
    if (POOL !== null) {
        throw new Error('Pool already exists');
    }

    // MSSQL 없이 띄우는 개발 모드. 실제 DB 대신 mockDb 의 가짜 pool 을 쓴다.
    if (process.env.MOCK_DB === "true") {
        const { createMockPool } = require('./mockDb');
        return POOL = Promise.resolve(createMockPool());
    }

    return POOL = (new ConnectionPool({
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        server: "localhost",
        port: Number(process.env.DB_PORT),
        database: process.env.DB_NAME,
        options:{
            enableArithAbort: true,
            encrypt: false
        }
    })).connect();
}

function closePool() {
    if (POOL !== null)
        return POOL.close();
}

function getPool() {
    return POOL;
}

module.exports = {
    closePool,
    createPool,
    getPool,
    TABLES
}
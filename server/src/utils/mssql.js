const {
    ConnectionPool
} = require('mssql')

const TABLES = {
    user:"RWEBUSRDEF",
    report:"RWEBFUNDEF",
    group_report:"RWEBGRPFUN",
    loc_master:"CSHPLOCSTS",
    loc_status:"CSHPLOTLOC"
}

var POOL = null;

function createPool() {
    if (POOL !== null) {
        throw new Error('Pool already exists');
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
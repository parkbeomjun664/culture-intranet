const moment = require("moment");
const { getPool, TABLES } = require('../../utils/mssql');

const userError = require('../../utils/userError.js');
const logger = require('../../utils/logger.js');

class LocStatusController{
    async getAll(){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.loc_status}`);
            return result.recordset;
        } catch(err){
            throw err;
        }
    }
    async getByLocId(locId){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.loc_status} WHERE LOC_ID='${locId}'`);
            return result.recordset;
        } catch(err){
            throw err;
        }
    }
    async getByLotId(lotId){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.loc_status} WHERE LOT_ID='${lotId}'`);
            return result.recordset;
        } catch(err){
            throw err;
        }
    }
    async getCountByDate(fromDate, toDate){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`
                            SELECT LOC_CMF_1 as "date", count(SEQ) as "count"
                            from ${TABLES.loc_status}
                            WHERE LOC_CMF_1 BETWEEN '${moment(fromDate).format("YYYYMMDD")}' AND '${moment(toDate).format("YYYYMMDD")}'
                            group by LOC_CMF_1;
                        `);

            return result.recordset;
        } catch(err){
            throw err;
        }
    }

    async getCountByCountry(){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`
                            SELECT count(*) as count, usr.USER_GRP_1 as country
                            from ${TABLES.loc_status} as loc
                            join ${TABLES.user} as usr
                            ON loc.LOT_ID = usr.USER_ID
                            WHERE loc.LAST_LOC_TRAN_CODE = 'LOC_IN'
                            GROUP BY usr.USER_GRP_1;
                        `);

            return result.recordset;
        } catch(err){
            throw err;
        }
    }
}
module.exports = new LocStatusController;
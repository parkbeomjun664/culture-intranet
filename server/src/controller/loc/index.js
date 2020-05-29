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
}
module.exports = new LocStatusController;
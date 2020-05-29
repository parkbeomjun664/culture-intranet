const { getPool, TABLES } = require('../../utils/mssql');

const userError = require('../../utils/userError.js');
const logger = require('../../utils/logger.js');

class LocMasterController{
    async getAll(){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.loc_master}`);
            return result.recordset;
        } catch(err){
            throw err;
        }
    }
    async getById(locId){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.loc_master} WHERE LOC_ID='${locId}'`);
            return result.recordset[0] || null;
        } catch(err){
            throw err;
        }
    }
}
module.exports = new LocMasterController;
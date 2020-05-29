const { getPool, TABLES } = require('../../utils/mssql');

const userError = require('../../utils/userError.js');
const logger = require('../../utils/logger.js');

class ReportController{
    async getAll(){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.report}`);
            return result.recordset;
        } catch(err){
            throw err;
        }
    }
    
    async getByName(funcName){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.report} WHERE FUNC_NAME='${funcName}'`);
            return result.recordset[0] || null;
        } catch(err){
            throw err;
        }
    }
    
}
module.exports = new ReportController;
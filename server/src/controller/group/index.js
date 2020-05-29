const { getPool, TABLES } = require('../../utils/mssql');

const userError = require('../../utils/userError.js');
const logger = require('../../utils/logger.js');

class GroupController{
    async getAll(){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.group_report}`);
            return result.recordset;
        } catch(err){
            throw err;
        }
    }
}
module.exports = new GroupController;
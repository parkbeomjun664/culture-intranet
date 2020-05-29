const logger = require('../../src/utils/logger');
const reportController = require('../../src/controller/report');

/*
    GET
    /api/report/list

*/
exports.getAll = async (req, res) => {
    try{
        let list = await reportController.getAll();
        res.send({
            success:true,
            data:list
        })
    } catch(err){
        throw err;
    }
}

/*
    GET
    /api/report/name
    {
        funcName
    }
*/
exports.getByName = async (req, res) => {
    const { funcName } = req.query;
    try{
        let data = await reportController.getByName(funcName);
        res.send({
            success:true,
            data:data
        })
    } catch(err){
        throw err;
    }
}
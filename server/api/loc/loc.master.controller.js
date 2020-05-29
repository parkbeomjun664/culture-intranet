const logger = require('../../src/utils/logger');
const masterController = require('../../src/controller/loc/master');

/*
    GET
    /api/loc/master/list

*/
exports.getAll = async (req, res) => {
    try{
        let list = await masterController.getAll();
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
    /api/loc/master/id
    {
        locId
    }
*/
exports.getById = async (req, res) => {
    const { locId } = req.query;
    try{
        let data = await masterController.getById(locId);
        res.send({
            success:true,
            data:data
        })
    } catch(err){
        throw err;
    }
}
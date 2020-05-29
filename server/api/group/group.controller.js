const logger = require('../../src/utils/logger');
const groupController = require('../../src/controller/group');

/*
    GET
    /api/group/list

*/
exports.getAll = async (req, res) => {
    try{
        let list = await groupController.getAll();
        res.send({
            success:true,
            data:list
        })
    } catch(err){
        throw err;
    }
}

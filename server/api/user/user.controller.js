const logger = require('../../src/utils/logger');
const userController = require('../../src/controller/user');

/*
    GET
    /api/user/list

*/
exports.getAll = async (req, res) => {
    try{
        let list = await userController.getAll();
        list.forEach(el => { delete el.PASSWORD });

        res.send({
            success:true,
            data:list
        })
    } catch(err){
        throw err;
    }
}

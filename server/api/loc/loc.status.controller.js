const logger = require('../../src/utils/logger');
const statusController = require('../../src/controller/loc');

/*
    GET
    /api/loc/status/list

*/
exports.getAll = async (req, res) => {
    try{
        let list = await statusController.getAll();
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
    /api/loc/status/locId
    {
        locId
    }
*/
exports.getByLocId = async (req, res) => {
    const { locId } = req.query;
    try{
        let data = await statusController.getByLocId(locId);
        res.send({
            success:true,
            data:data
        })
    } catch(err){
        throw err;
    }
}


/*
    GET
    /api/loc/status/lotId
    {
        lotId
    }
*/
exports.getByLotId = async (req, res) => {
    const { lotId } = req.query;
    try{
        let data = await statusController.getByLotId(lotId);
        res.send({
            success:true,
            data:data
        })
    } catch(err){
        throw err;
    }
}

/*
    GET
    /api/loc/status/count
    {
        fromDate
        toDate
    }
*/
exports.getCountByDate = async (req, res) => {
    const { fromDate, toDate } = req.query;
    try{
        let data = await statusController.getCountByDate(fromDate, toDate);
        res.send({
            success:true,
            data:data
        })
    } catch(err){
        throw err;
    }
}

/*
    GET
    /api/loc/status/count
    {}
*/
exports.getCountByCountry = async (req, res) => {
    try{
        let data = await statusController.getCountByCountry();
        res.send({
            success:true,
            data:data
        })
    } catch(err){
        throw err;
    }
}
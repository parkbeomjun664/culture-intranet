const jwt = require('jsonwebtoken');
const { getPool, TABLES } = require('../../utils/mssql');

const userError = require('../../utils/userError.js');
const logger = require('../../utils/logger.js');

const { encrypt } = require("./util");

class UserController{
    /**
     * 유저 정보 DB Scheme
     * @typedef {Object} UserInfo
     * @property {String} PASSWORD - 비밀번호 (encrypted)
     */
    /**
     * @description 유저 목록을 받아온다.
     */
    async getAll(){
        let pool = await getPool();
        let result = await pool.request()
                    .query(`SELECT * FROM ${TABLES.user}`);

        return result.recordset;
    }

    /**
     * @description userId에 해당하는 userInfo를 받아온다.
     * @param {String} userId 
     * @returns {Promise<UserInfo>} userInfo
     * @throws userId에 해당하는 userInfo가 없을 시
     */
    async getUserInfo(userId){
        try{
            let pool = await getPool();
            let result = await pool.request()
                        .query(`SELECT * FROM ${TABLES.user} WHERE USER_ID='${userId}'`);
            if(result.recordset.length == 0) 
                throw new userError(`${userId}가 존재하지 않습니다.`);
            return result.recordset[0];
        } catch(err){
            logger.error(`${userId}의 userInfo 받아오기 실패`);
            throw err;
        }
    }
    /**
     * @description userInfo와 password가 일치하는지
     * @param {String} userId 
     * @param {String} password
     * @returns {(null|Promise<UserInfo>)} 비밀번호 일치 시 userInfo / 틀릴 시 null
     */
    async verifyUser(userId, password){
        try{
            let userInfo = await this.getUserInfo(userId);
            if(userInfo.PASSWORD == encrypt(password, userId)){
                return userInfo;
            } else{
                throw new userError("비밀번호가 일치하지 않습니다");
            }
        } catch(err){
            throw err;
        }
    }
    /**
     * @description userInfo를 바탕으로 jwt token 생성
     * @param {Object} userInfo - DB에서 받아온 정보
     * @returns {Promise<String>} 생성된 토큰
     */
    generateJWTToken(userInfo){
        const p = new Promise((resolve, reject) => {
            jwt.sign(
                {
                    userId: userInfo.USER_ID,
                    userDesc: userInfo.USER_DESC,
                }, 
                process.env.JWT_SECRET,
                {
                    expiresIn: '30d',
                    issuer: process.env.AUTH_HOST,
                    subject: 'userInfo'
                }, (err, token) => {
                    if (err) reject(err)
                    resolve(token) 
                })
        })
        return p;
    }
}
module.exports = new UserController;
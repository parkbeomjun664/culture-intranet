const jwt = require('jsonwebtoken');
const userError = require("../src/utils/userError");

const authMiddleware = (req, res, next) => {
    // read the token from header or url 
    const token = req.headers['x-access-token'] || req.cookies["x-access-token"];

    // token does not exist
    if(!token) throw new userError("로그인 해주세요", 520);

    // create a promise that decodes the token
    const verifyToken = new Promise(
        (resolve, reject) => {
            jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
                if(err) reject(err)
                resolve(decoded)
            })
        }
    )

    // if it has failed to verify, it will return an error message
    const onError = (error) => {
        
        res.cookie("x-access-token", "", {
            domain:process.env.AUTH_HOST,
            expires:new Date(),
            httpOnly:true,
            secure:true,
            sameSite:true
        });

        throw new userError("로그인 정보가 올바르지 않습니다.", 521)
    }

    //process the promise
    verifyToken
    .then((decoded)=>{
        req.decoded = decoded;
        next()
    })
    .catch(onError)
}

module.exports = {
    apiAuth:authMiddleware
}
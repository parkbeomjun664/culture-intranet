const logger = require('../../src/utils/logger');
const userController = require('../../src/controller/user');

/*
    POST /api/auth/login
    {
        username,
        password
    }
*/

exports.login = (req, res, next) => {
    const { username, password } = req.body;
    logger.info(`Login request : ${username}`);
    
    // respond the token
    const respond = (token) => {
        let d = new Date();
        d.setMonth(d.getMonth() + 1);
        res.cookie("x-access-token", token, {
            domain:process.env.AUTH_HOST,
            expires:d,
            // httpOnly:true,
            // secure:true,
            // sameSite:true
        });

        res.status(200).send({
            success:true,
            message:"LogedIn successfully"
        })
        // res.redirect("/");
    }

    // find the user
    userController.verifyUser(username, password)
    .then(userController.generateJWTToken)
    .then(respond)
    .catch(next)
}

/*
    GET /api/auth/logout
*/

exports.logout = (req, res) => {

    res.cookie("x-access-token", "", {
        domain:process.env.AUTH_HOST,
        expires:new Date(),
        httpOnly:true,
        // secure:true,
        sameSite:true
    });

    res.redirect("/");
}

/*
    GET /api/auth/check
*/

exports.check = (req, res) => {
    res.json({
        success: true,
        data: req.decoded
    })
}

// /*
//     POST /api/auth/register
//     {
//         username,
//         password,
//         email,
//         userId
//     }
// */
// exports.register = (req, res, next)=>{
//     var {username, password, email, userId} = req.body;
//     if(username && password && email && userId){
//         userManager.register(userId, username, password, email)
//         .then((result)=>{
//             res.send({
//                 success:true,
//                 data:true
//             })
//         })
//         .catch(next);
//     } else{
//         throw new userError("회원가입을 위한 정보가 부족합니다.", 512);
//     }
// }

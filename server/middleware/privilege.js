const userError = require("../src/utils/userError");

const privMiddleware = function(roles){
    return (req, res, next) => {

        let hasPriv = false;
        for(let role of roles){
            // if(req.decoded && req.decoded.privileges.indexOf(role) != -1){
            if(req.decoded){
                hasPriv = true;
                break;
            }
        }
        
        if(hasPriv){
            next();
        } else{
            throw new userError("해당 주소에 접근 권한이 없습니다.", 522);
        }
    }
}

module.exports = privMiddleware;
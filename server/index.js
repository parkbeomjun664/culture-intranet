const path = require("path")
Error.stackTraceLimit = 100;

// env file load
require('dotenv').config({
    path:path.resolve(__dirname, "config", process.env.NODE_ENV == "production" ? ".env" : ".env.test")
});

const logger = require('./src/utils/logger.js');
const express = require('express');
require("express-async-errors");
const app = express();
// DB Connection 초기화
const { createPool } = require("./src/utils/mssql");
createPool()
.then(()=>{
    logger.info(`DB에 성공적으로 연결 됨`);
})
.catch((err)=>{
    logger.error(err);
    process.exit(0);
});

// JSON Body-parser middleware
app.use(express.json());
app.use((require('cookie-parser'))());
app.use(express.urlencoded({extended:false}));

app.use((req, res, next)=>{
    res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5500");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    if(req.method == "OPTIONS"){
        res.setHeader("Access-Control-Allow-Methods", "*");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Access-Token, Cookie");
        res.send();
    } else{
        next();
    }
})

// /api/auth 을 제외한 경로는 authMiddleWare를 거친다.
app.use(/\/api\/(?!auth).*/, require('./middleware/auth.js').apiAuth);

app.use('/api', require('./api/router.js'));

app.use((req, res, next)=>{
    res.status(404).send('Sorry cant find that!');
})

/** userError 핸들러 */
app.use(function(err, req, res, next) {
    if(!err.forUser) next(err);
    else{
        let statusCode = 400;
        if(/5\d{2}/.test(err.errorCode)) statusCode = 402;
        logger.error(err);
        res.status(statusCode).json({
            success: false,
            message: err.message,
            errorCode: err.errorCode
        })
    }
});

/** Internal error 핸들러 */
app.use(function(err, req, res, next) {
    logger.error(err);
    res.status(500).json({
        success: false,
        message: "Something broke!"
    })
});

const server = app.listen(process.env.SERVER_PORT, ()=>{
    logger.info("{INIT} Server is started on "+process.env.SERVER_PORT);
});

process.on('SIGTERM', exitRoutine);
process.on('SIGINT', exitRoutine);

function exitRoutine(){
    logger.info("{SIGINT} Receive SIGINT signal");

    server.close(()=>{
        logger.info("{SIGINT} Http server closed.")
        process.exit(0);
    });
}

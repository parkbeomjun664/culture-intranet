/**
 * 로깅 관련 모듈
 * @module utils/logger
 */

/*
    Logging Level
    { 
        error: 0, 
        warn: 1, 
        info: 2, 
        verbose: 3, 
        debug: 4, 
        silly: 5 
    }
*/

const {createLogger, format, transports} = require("winston");
require('winston-daily-rotate-file');
// require("winston-mail");
const moment = require("moment");

// const filteredCodeList = [520];

const consolePrint = format.printf(({ level, message, timestamp }) => {
    return `${timestamp} [${level}] ${message}`;
});

const timestamp = format((info, opts) => {
    info.timestamp = moment().format("YYYY-MM-DD HH:mm");
    return info;
});

const commonFormat = format.combine(
    format.errors({ stack:true }),
    timestamp(),
    format.prettyPrint()
);

const logger = createLogger({
    format:commonFormat,
    transports:[
        new transports.Console({
            level:'debug',
            format:format.combine(
                format.colorize(),
                consolePrint
            )
        }),
        new transports.DailyRotateFile({
            filename:'combined-%DATE%.log',
            dirname:'./log',
            frequency:'24h',
        }),
        new transports.DailyRotateFile({
            filename:'info-%DATE%.log',
            dirname:'./log',
            frequency:'24h',
            level:'info'
        }),
        new transports.DailyRotateFile({
            filename:'error-%DATE%.log',
            dirname:'./log',
            frequency:'24h',
            level:'error'
        }),
        // Mail 전송 로직
        // new transports.Mail({
        //     to:"<mail>",
        //     from:"<mail>",
        //     host:process.env.SMTP_HOST,
        //     username:process.env.SMTP_USER,
        //     password:process.env.SMTP_PASS,
        //     tls:true,
        //     level:"error",
        //     formatter:function(obj) {
        //         return obj[Symbol.for("message")]
        //     },
        //     filter({ errorCode }){
        //         return false;
        //         // return !filteredCodeList.includes(errorCode);
        //     }
        // })
    ]
})

module.exports = logger;
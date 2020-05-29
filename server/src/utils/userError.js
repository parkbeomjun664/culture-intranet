class userError extends Error{
    /**
     * @param {String} message
     * @param {Number} [errorCode=0]
     */
    constructor(message, errorCode = 0){
        super(message);
        this.errorCode = errorCode;
        this.forUser = true;
    }
}
module.exports = userError;
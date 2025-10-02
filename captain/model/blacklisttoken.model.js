const mongoose = require('mongoose')


const blackListTokenSchema = mongoose.Schema({
    token : {
        type : String,
        required : true
    },
    createdAt : {
        type : Date,
        default : Date.now,
        expires : 3600
    }
},{
    timestamps : true
})


module.exports = mongoose.model('BlackListedToken', blackListTokenSchema)
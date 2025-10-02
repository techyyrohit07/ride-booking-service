
const jwt = require('jsonwebtoken')
const blacklisttokenModel = require('../model/blacklisttoken.model')
const userModel = require('../model/user.model')


module.exports.auth = async (req, res, next) => {
    try {
        
        const token = req.cookies.token || req.headers.authorization.split(' ')[1]
        
        if(!token){
            return res.status(401).json({message : 'Token not present'})
        }

        const isTokenBlackListed = await blacklisttokenModel.find({token})

        if(isTokenBlackListed.length){
            return res.status(401).json({message : 'Invalid token'})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.id)

        if(!user){
            return res.status(401).json({message : "You are not authorised"})
        }

        req.user = user
        
        

        next()

    } catch (error) {
        res.status(500).json({message : error.message})
    }
}
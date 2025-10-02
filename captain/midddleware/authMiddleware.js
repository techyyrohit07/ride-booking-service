
const jwt = require('jsonwebtoken')
const blacklisttokenModel = require('../model/blacklisttoken.model')
const captainModel = require('../model/captain.model')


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

        const captain = await captainModel.findById(decoded.id)

        if(!captain){
            return res.status(401).json({message : "You are not authorised"})
        }

        req.captain = captain
        
        

        next()

    } catch (error) {
        res.status(500).json({message : error.message})
    }
}
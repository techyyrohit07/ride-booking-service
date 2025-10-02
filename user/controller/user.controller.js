const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require('../model/user.model')
const blacklisttokenModel = require('../model/blacklisttoken.model')
const EventEmitter = require('events')
const { subscribeToQueue } = require('../../ride/service/rabbit')
const rideEventEmitter = new EventEmitter()


module.exports.register = async (req, res) => {

    try{

    const {name, email, password} = req.body
    const user = await userModel.findOne({email})

    if(user){
        return res.status(400).json({message : 'User already registered'})
    }

    const hash  = await bcrypt.hash(password, 10)
    const newUser = new userModel({name, email, password:hash})

    await newUser.save()

    const token =  jwt.sign({id : newUser._id }, process.env.JWT_SECRET, {expiresIn : '1h'} )

    res.cookie('token',token)


    delete newUser._doc.password

    res.send({token, newUser})

    }catch(err){

    res.status(500).json({message : err.message})

}}


module.exports.login = async (req, res) => {
    try {
        const {email, password} = req.body

        const user = await userModel.findOne({email}).select('+password')

        if(!user){
            return res.status(500).json({message : 'User not registered'})
        }

        const isMatched = await bcrypt.compare(password , user.password)

        if(!isMatched){
            return res.status(500).json({message : 'Invalid credentials'})
        }

        const token =  jwt.sign({id : user._id}, process.env.JWT_SECRET, {expiresIn : '1h'})

        delete user._doc.password

        res.cookie('token', token)

        res.send({token, user})
        

    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

module.exports.logout = async (req, res) => {
    try {
        
        const token = req.cookies.token

        await blacklisttokenModel.create({token})

        res.clearCookie('token')

        res.send({message : "User logged out successfully"})
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}


module.exports.profile = async (req, res) => {
    try {
        res.send(req.user)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

module.exports.acceptedRide = async(req, res) => {

    rideEventEmitter.once('ride-accepted', (data) => {
        res.send(data)
    })
    
    setTimeout(() => {
        res.status(204).end()
    }, 30000)

}

subscribeToQueue('ride-accepted', async (msg) => {
    const data = JSON.parse(msg)

    rideEventEmitter.emit('ride-accepted', data)
})
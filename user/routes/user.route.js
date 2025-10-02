const express = require('express')
const router = express.Router()
const userController = require('../controller/user.controller')
const userAuth = require('../midddleware/authMiddleware')

router.post('/register', userController.register)
router.post('/login', userController.login)
router.get('/profile', userAuth.auth, userController.profile)
router.get('/logout', userController.logout)
router.get('/accepted-ride', userAuth.auth, userController.acceptedRide)


module.exports = router

const express = require('express')
const router = express.Router()
const captainController = require('../controller/captain.controller')
const captainAuth = require('../midddleware/authMiddleware')

router.post('/register', captainController.register)
router.post('/login', captainController.login)
router.get('/profile', captainAuth.auth, captainController.profile)
router.get('/logout', captainController.logout)
router.patch('/toggle-availability', captainAuth.auth, captainController.toggleAvailability)
router.get('/new-ride', captainAuth.auth, captainController.waitForNewRide)


module.exports = router

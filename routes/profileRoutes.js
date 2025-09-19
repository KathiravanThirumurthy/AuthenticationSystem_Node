const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { userAuth }=require('../middlewares/authMiddleware')
const profileController = require('../controllers/profileController');


// getProfile

router.get('/profile',userAuth,profileController.getuserProfile);

module.exports = router;

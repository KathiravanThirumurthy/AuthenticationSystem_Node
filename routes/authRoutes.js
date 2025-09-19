const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { userAuth }=require('../middlewares/authMiddleware')

// Register
router.post('/register', authController.register);

//Login 

router.post('/login', authController.loginUser);

//Logout

router.post('/logout', authController.logoutUser);

// getProfile

//router.get('/profile',userAuth,authController.getuserProfile);

module.exports = router;



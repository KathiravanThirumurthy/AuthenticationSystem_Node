const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { userAuth }=require('../middlewares/authMiddleware')

// Register
router.post('/register', userController.register);

//Login 

router.post('/login', userController.loginUser);

//Logout

router.post('/logout', userController.logoutUser);

// getProfile

router.get('/profile',userAuth,userController.getuserProfile);

module.exports = router;



const User = require('../models/User');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const config = require("../config/config");
const register = async (req, res) => {
   
   // console.log(newUser);
    try {
         // 1. Extract user data from request body
        const { name, email, password } = req.body;
         // 2. Hash the password with bcrypt (10 salt rounds)
        const passwordHash = await bcrypt.hash(password, 10); 
         // 3. Create a new user object with hashed password
        const newUser = new User({
            name,
            email,
            password: passwordHash,
        });
        // 4. Save user to the database
        await newUser.save();
        // 5. Send success response (without password for security)
      /*  res.status(201).json({
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            message: "User registered successfully"
        });*/
         res.status(201).json(newUser)
      
    } catch (error) {
        // If any error occurs, send error response
        res.status(400).json({ error: error.message });
       
    }
};

//Login user
const loginUser=async(req,res)=>{
        try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });
    // 2. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
    return res.status(400).json({ message: "Invalid Credentials" });
    }
    // Create token
    const token = jwt.sign({ id: user._id }, config.jwtSecret, { expiresIn: "1h" });
    console.log(token);
    // Set cookie (before sending response)
   /* res.cookie("token", token, {
      httpOnly: true,   // prevent JS access
      secure: false,    // set to true in production (HTTPS)
      sameSite: "strict"
    });*/
    res.cookie("token", token);
    res.status(200).json({ message: "Login successful" ,token:token});
   
    } 
    catch (error) 
    {
         res.status(500).json({ message: "Server Error" });
    }
};

// Logout user

const logoutUser = async (req, res) => {
  try {
    // Clear the token cookie
    res.clearCookie("token", {
      httpOnly: true,  // keep consistent with login cookie
      secure: false,   // set to true in production (HTTPS)
      sameSite: "strict"
    });

    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


const getuserProfile =async (req,res)=>{
    try{
        const user=req.user;
       res.send(user);
    }
    catch (err)
    {
        res.status(400).send("Error: "+ err.message)
    }

}

module.exports = { 
    register,
    loginUser,
    logoutUser,
    getuserProfile
   
 };


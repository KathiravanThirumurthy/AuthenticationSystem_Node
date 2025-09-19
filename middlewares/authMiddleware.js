const jwt = require("jsonwebtoken");
const config = require("../config/config"); 
const User=require('../models/User');


const userAuth=async (req, res,next)=>{
    //Read the token from the req cookies
    //Validate the token
    //find the user
        try{
            //const cookies=req.cookies;
            const {token}=req.cookies;
            if(!token)
            {
                throw new Error("Token is not Valid");
            }
            const decodedObj = jwt.verify(token, config.jwtSecret);
             console.log(decodedObj);
            const { id }=decodedObj;
              console.log(id);
            const user=await User.findById(id)
            
            if(!user)
            {
                throw new Error("User not found");
            }
            // passing user to req object to get in other controllers
            req.user=user;
           
            next();
        }
        catch(err)
        {
            res.status(400).send("Error:"+err.message);
        }
            

};
module.exports = {
    userAuth

}
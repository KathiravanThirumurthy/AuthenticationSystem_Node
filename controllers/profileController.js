const User = require('../models/User');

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
   
    getuserProfile
   
 };


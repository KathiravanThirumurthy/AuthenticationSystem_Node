require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 8080,
  mongoURI: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET
};

/*
module.exports={
     PORT:process.env.PORT || 8080 ,
     mongoURI:"mongodb://localhost:27017/auth",
     jwtSecret: process.env.JWT_SECRET || "privatesecretkey"
}

*/

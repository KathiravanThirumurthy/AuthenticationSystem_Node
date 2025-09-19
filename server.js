const app = require("./app");
const config = require("./config/config");
const connectDB = require("./config/db");

// First connect to DB, then start server
connectDB().then(() => {
  app.listen(config.PORT, () => {
    console.log(`🚀 Server running on port ${config.PORT}`);
  });
});

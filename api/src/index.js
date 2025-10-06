const express = require("express");
const { dbConnection } = require("./database");
const cors = require("cors");
require("dotenv").config();

// CREATE SERVER
const app = express();

// CREATE DB CONNECTION
dbConnection();

// CORS
app.use(cors());

// READING REQUEST
app.use(express.json());

//ROUTES
app.use("/auth", require("./routes/auth"));
app.use("/users", require("./routes/users"));

//REQUEST LSITENING
app.listen(4000, () => {
  console.log(`Server running on port 4000`);
});

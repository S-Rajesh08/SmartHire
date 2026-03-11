const express = require("express");
const cors = require("cors");
const app = express();
const loginverify=require("./db/routes/loginverify")
const regverify=require("./db/routes/regverify")
const connect = require("./db/db");
const cookieparser=require("cookie-parser");
const jobdes=require("./db/routes/jobroute")
const logoutRoute = require("./db/routes/logout");
const emailRoutes = require("./db/routes/emailroutes");
require("dotenv").config();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());
app.use(cookieparser());
app.use(loginverify)
app.use(regverify)
app.use(jobdes)
app.use(logoutRoute);
app.use("/email", emailRoutes);

async function startServer() {
  await connect();
  app.listen(3500, () => {
    console.log("Server running on port 3500");
  });
}

startServer();
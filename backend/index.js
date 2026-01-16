const express = require("express");
const app = express();
require("dotenv").config();
const userrouter = require("./route/user.route");
// const productRouter = require("./route/product.route"); 
const connect = require("./database/db.connect");
const cors = require("cors");
const ejs = require("ejs");


app.use(express.json({ limit: "10mb" })); // allow up to 10MB JSON
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// middleware
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/user", userrouter);
app.set("view engine", "ejs");



// connect DB
connect();

const port = 2004;
app.listen(port, () => {
  console.log(`app start at port ${port}`);
});

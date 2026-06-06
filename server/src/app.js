const express = require("express");
require("dotenv").config()
const app = express();

const userRouter = require("./Router/user.Router");
const seedRouter=require('./Router/seedRouter')

const createError=require('http-errors')
const bodyParser = require('body-parser')
const latelimit=require("express-rate-limit");
const morgan = require("morgan");

const latelimiter=latelimit({
    windowMs:1*60*1000,
    max:5,
    message:"the ip in over ,please try agin later"
})
app.use(latelimiter)
app.use(morgan("dev"));

app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
app.use("/seed/user",seedRouter)
app.use("/api/users",userRouter)


app.use((req, res, next) => {

  next(createError(404,'router not found'))
});
app.use((err,req, res, next) => {
  return res.status(err.status||500).json({
    sucess:false,
    message: err.message
  });
  
})


module.exports = app;

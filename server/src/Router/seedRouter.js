const { seedUser } = require("../Controller/seedController");

const seedRouter=require("express").Router();

seedRouter.get("/",seedUser)

module.exports=seedRouter
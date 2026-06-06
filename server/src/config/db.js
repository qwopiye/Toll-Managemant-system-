const mongoose=require("mongoose");
const { mogodb_Url } = require("../secret");



const mongoDatabase=async()=>{
    try {
        await mongoose.connect(mogodb_Url);
        console.log("mongodb database is Connection Sucessfully")
        mongoose.connection.on('error',(error)=>{
            console.error("the mongodb connecction error",error)
        })
        
    } catch (error) {
        console.error("can not the connet Db", error);
        
    }
};

module.exports=mongoDatabase
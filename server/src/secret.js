require("dotenv").config();

const serverPort=process.env.server_Port||3002;
 const mogodb_Url=process.env.Mongo_Url||'mongodb://localhost:27017/Ecommercetoll2025'
 const jwtToken=process.env.JWT_ACTIVATION_KEY||'eqdwasfvdfxbv sdjkjcnio_123@'
 smtp_Username=process.env.SMTP_USERNAME ||'';
 smrt_Password=process.env.SMTP_PASSWORD ||'';
 const serverArg=process.env.clindServer||"";

module.exports={serverPort , mogodb_Url , jwtToken , smtp_Username ,smrt_Password,serverArg}

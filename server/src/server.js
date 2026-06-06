const app=require('./app')
const mongoDatabase = require('./config/db')

const  {serverPort}=require('./secret')

app.listen(serverPort,()=>{
    console.log(`the server is running at http://localhost:${serverPort}`)
    mongoDatabase();
    

})


const jwt = require('jsonwebtoken');

const jsonwebtokens=(payload,expiresIn,sceretKey)=>{

    if(typeof payload!='object'|| !payload){
        throw new Error('payload must be non-Empty')

    }
    if(typeof sceretKey!='string' || sceretKey===''){
        throw  new Error('the scrert key non-Empty')
    }
    try {
    const token = jwt.sign(payload, sceretKey,{expiresIn});
    return token;
        
    } catch (error) {
        console.error('the faile Jwt create',error)
        
    }
}

module.exports={jsonwebtokens}

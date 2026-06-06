const  createError=require('http-errors')
const User=require('../Models/userModel');
const { mongoose } = require('mongoose');
const getUserId = require('../servecs/getUserId');
const { jsonwebtokens } = require('../helper/jsonWebtoken');
const { jwtToken, serverArg } = require('../secret');
const { emailWithNodemailer } = require('../helper/email');


const getAllUser= async(req, res,next) => {
    try {
        
        const search=req.query.search||"";
        const page=req.query.page||1;
        const limit=req.query.limit||5;

        const searchRegExp=new RegExp(".*"+ search + ".*", "i");
        const filter={
            isAdmin:{$ne : true},
            $or:[
                {name:{$regex:searchRegExp}},
                {email:{$regex:searchRegExp}},
                {phone:{$regex:searchRegExp}},
            ]

        }

        const option={password: 0};
     
        const users=await User.find(filter,option)
        .limit(limit)
        .skip((page-1)*limit)

        const count=await User.find(filter).countDocuments();

        if(!users) {throw createError(404,"user not found")};


    res.status(200).json({
    messages:"the test api",
    users,
    pagination :{
        totalPage:Math.ceil(count/limit),
        crrentPage:page,
        preverousPage: page-1 > 0 ? page-1: null,
        nextPage: page+1 <= Math.ceil(count/limit)? page+1:null

    }

    
    })
        
    } catch (error) {
        
        next(error)
    }
}
// const getUser= async(req, res,next) => {
//     try {
//         const id=req.params.id;
//         const user= await getUserId(id);


//     res.status(200).json({
//     messages:"the test api",
//     user,


    
//     })
        
//     } catch (error) {
//         if(error instanceof mongoose.error)
//             next(createError(400,"user not found"))
        
//         next(error)
//     }
// }
const getUser = async (req, res, next) => {
    try {
        const id = req.params.id;
        
         const option={password:0}
   
         const user=await User.findById(id,option)

        if (!user) {
            return next(createError(404, "User not found"));
        }

        res.status(200).json({
            message: "The test API",
            user,
        });

    } catch (error) {

        if (error instanceof mongoose.Error.CastError) {
            return next(createError(400, "Invalid user ID format"));
        }

        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const id = req.params.id;

         const option={password:0}

         const user=await User.findByIdAndDelete(id,option)

        if (!user) {
            return next(createError(404, "User not found"));
        }

        res.status(200).json({
            message: "The test API",
            user,
        });

    } catch (error) {

        if (error instanceof mongoose.Error.CastError) {
            return next(createError(400, "Invalid user ID format"));
        }

        next(error);
    }
};


const registerUser=async(req,res,next)=>{
  try {
    const name=req.body;
    const email=req.body;
    const password=req.body;
    const phone=req.body;
    const address=req.body;

    //  const emailExit=await User.exists({email:email})

    //  if(!emailExit){
    //      throw createError(404,'the EmailNot a Exit please try Agin')
    //  }
    //gjex doun gugv tbyc

    const token=jsonwebtokens({name,email,password,phone,address },"20m",jwtToken)
    // const newUser={
    //   name,
    //   email,
    //   password,
    //   phone,
    //   address
    // };
    const mailDate={
        email,
        subject: 'Activated the Account',
        html:`
         <h1> >please click the link <a href="${serverArg}"/api/user/activated/${token}>
         activated the account </a></h1>
        `
    }
     
     try {
           emailWithNodemailer(mailDate)
        
     } catch (emailerror) {
        console.log("the please sent the Email",emailerror)
        
     }
    
        res.status(200).json({
            message: `please sent the ${email} amd complete the Registration  `,
            payload:{token}
        });
    
  } catch (error) {
    next(error)
  }

}
module.exports={getAllUser,getUser,deleteUser,registerUser}

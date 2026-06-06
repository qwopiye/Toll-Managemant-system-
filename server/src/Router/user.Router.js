const { getAllUser, getUser, deleteUser, registerUser } = require("../Controller/userController");

const userRouter=require("express").Router()



userRouter.post('/register',registerUser)
userRouter.get("/" ,  getAllUser);
userRouter.get('/:id',getUser )
userRouter.delete('/:id',deleteUser )

module.exports=userRouter;
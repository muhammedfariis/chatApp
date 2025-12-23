import authentication from "../models/auth.js";

export const getuser = async (req , res)=>{
   try{

    const user = await authentication.find({} , "username phone _id")
    res.json(user)

   }catch{
    return res.status(500).json({messege : "INTERNAL SERVER ERROR - 500"})
   }
}

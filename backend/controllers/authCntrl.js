import authentication from "../models/auth.js";
import bcrycpt from "bcrypt"
import jwt from "jsonwebtoken"

// register for entry 

export const register = async (req , res)=>{
    try{

      
        const {
          username ,
          password ,
          phone ,
          email
        } = req.body

        if(!username || !password || !phone || !email){
            return res.status(400).json({messege : "input field must required"})
        }

        const findRegister = await authentication.findOne({phone})
        if(findRegister){
            return res.status(401).json({messege  : "Phone number already exist change PHONE NUMBER to continue"})
        }

        console.log("phone number finding succeed");
        

        const hash = await bcrycpt.hash(password , 10)

        console.log("password hashed succeed");
        
        
        const creatRegister = await authentication.create(
            {
                username,
                phone,
                email ,
                password : hash
            }
        )

        await creatRegister.save()

        if (!creatRegister){
            return res.status(401).json({messege :"registration failed"})
        }
       console.log("register completed");
       
        const token = jwt.sign(
            {userId : creatRegister._id},
             process.env.JWTTOKEN ,
            {expiresIn : "90d"}
        )
       console.log("token validation succeed");
       
       return res.status(201).json({
        messege : "registration completed",
        token,
        creatRegister
       })

    }catch(err){
        return res.status(500).json({messege : "INTERNAL SERVER ERROR - 500" ,err})
    }
}


// login for entry 
export const loginAndOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "phone number required" });
    }

    const user = await authentication.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "phone number not registered" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000; 
    await user.save();

    console.log("OTP:", otp);

    return res.status(200).json({
      message: "OTP sent successfully",
      otp  
    });

  } catch (err) {
    return res.status(500).json({ message: "INTERNAL SERVER ERROR - 500", err });
  }
};


// verifying the otp and login 

export const verifyOtp = async (req , res)=>{
    try{
        const {phone , otp}=req.body

        if(!phone || !otp ){
            return res.status(401).json({messege : "phone and otp must required"})
        }

        const user = await authentication.findOne({phone})
        if(!user){
            return res.status(404).json({messege : "phone not found"})
        }

        if(!user.otp === otp){
            return res.status(400).json({messege : "invalid otp"})
        }

        if(user.otpExpires < Date.now()){
             return res.status(400).json({messege : "otp expired"})
        }

        const token = jwt.sign(
            {userId : user._id},
            process.env.JWTTOKEN,
            {expiresIn : "90d"}
        )

        user.otp = null
        user.otpExpires = null
        await user.save()

        return res.status(200).json({
            messege : "otp verified",
            token,
            user
        })

 
    }catch(err){
        return res.status(500).json({messege : "INTERNAL SERVER ERROR - 500",err})
    }
}
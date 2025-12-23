import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
   username : {
     type : String ,
     required : true,
   },
   phone : {
    type : String,
    required : true,
    match : [/^[0-9]{10}$/ , "Invalid Phone Number"]
   },
   email : {
    type : String ,
    required : true ,
    match : [/^[a-zA-Z0-9_-]+@gmail\.com$/ , "NOT ACCEPT SYMBOLS"]
   },
   password : {
    required : true,
    type : String
   },
   otp : {
    type : String ,
    default : null
   },
   otpExpires : {
    type : Date,
    default : null
   }

},{timestamps : true})

const authentication = mongoose.model("authentication" , authSchema)

export default authentication
import mongoose from "mongoose";

const msgSchema = new mongoose.Schema({
    senderId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "authentication",
        required : true
    },

    recieverId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "authentication",
        required : true
    },

    text : {
        type : String,
        required : true,
        trim : true
    }
},{timestamps : true})

const msg = mongoose.model("messege" , msgSchema)

export default msg


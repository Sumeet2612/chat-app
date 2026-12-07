import mongoose from "mongoose";
// How message model will work 

// Consider you are in an application 
/* A is sender => senderId and B is Receiver => receiverId
content , image (not mandetory but yeah it is better to keep )
*/

const messageSchema = new mongoose.Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required : true
    },
    recieverId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required : true
    },
    text:{
        type:String,
    },
    image:{
        type:String,
    }
} , {timestamps : true});

const Message = mongoose.model("Message" , messageSchema);

export default Message ;
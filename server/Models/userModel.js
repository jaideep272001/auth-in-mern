import mongoose from "mongoose";

const schema = new mongoose.Schema({
        name : {
            type : String, 
            required : true
        },
        email : {
            type : String, 
            required : true, 
            unique : true
        },
        password : {
            type : String, 
            required : true
        },
        username : {
            type : String, 
            required : true
        },
        verifyOtp : {
            type : String, 
            default : ""
        },
        verifyOtpExpireTime : {
            type : Number, 
            default : 0
        }, 
        isVerified : {
            type : Boolean, 
            default : false
        },
        resetOtp : {
            type : String, 
            default : ""
        },
        resetOtpExpireTime : {
            type : Number, 
            default : 0
        }
})

const userModel = mongoose.model.user || mongoose.model('user', schema)

export default userModel;
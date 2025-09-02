import userModel from "../Models/userModel.js";

export const getUserDetails = async (req, res) =>{
    try {   
        const userId = req.body.id;
        console.log(userId)
        const user = await userModel.findById(userId);
        if(!user) { 
            return res.json({success : false, message : "User Not Found"});
        }

        return res.json({
            success : true, 
            data : {
            name : user.name, 
            verificationStatus : user.isVerified
            }
        })
        
    } catch (error) {
        return res.json({success : false, message : error.message})
    }
}

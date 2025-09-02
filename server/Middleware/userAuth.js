import jwt from "jsonwebtoken";
import "dotenv/config"

const jwt_secret = process.env.JWT_SECRET || "Jaideep&Daswani" 

const userAuth = (req, res, next) =>{
    const {token} = req.cookies;

    if(!token){
        return res.json({success : false, message : "Not Authorized, Login Again"}); 
    }

    try {

        const tokenDecoded = jwt.verify(token, jwt_secret);
        if(tokenDecoded.id){
            req.body = { ...req.body, id: tokenDecoded.id };
        }
        else{
            return res.json({success : false, message : "Not Authorized, Login Again"}); 
        }

        next();
        
    } catch (error) {
        return res.json({success : false, message : error.message})
        
    }
} 

export default userAuth;
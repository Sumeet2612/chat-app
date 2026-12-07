import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

export const protectRoute = async(req , res) => {
    try {
        const token = req.cokkies.jwt;

        if(!token){
            return res.status(401).json({
                message : "Unauthorised access- No token provided"
            })
        }

        const decoded = jwt.verify(token , process.env.JWt_SECRET);

        if(!decoded){
            return res.status(401).json({message:"Unauthorised - Invalid Token "})
        }

        const user = await User.findById(decoded.userId).select("-password");

        if(!user){
            return res.status(401).json({message : "unauthorised User not found"});
        }

        req.user = user ;
        next();

    } catch (error) {
        console.log("Error in protectRoute middleware controller: " , error.message);
        res.staus(500).json({message : "Internal server error"});
    }
}
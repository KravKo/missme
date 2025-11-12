import USER from "../models/users.js";
import {createHmac} from "node:crypto"

export const handelSignupRequest = async(req, res)=>{
    const {username, phone, password} = req.body;
    if (!username || !phone || !password) {
        return(res.status(400).json({message: "Please fill all the filds!"}))
    }

    const existingUser = await USER.findOne({ phone})

    if(existingUser){
        return(res.status(404).json({message:"User already exist!"}))
    }
    await USER.create({username, phone, password});
    return(res.status(200).json({message: "user created successfull!"}));
}


export const handelLoginRequest = async(req, res)=>{
    const {phone, password} = req.body;

    const existingUser = await USER.findOne({phone})

    if(!existingUser){
        return(res.status(404).json({message:"wrong details"}))
    }

    const salt = existingUser.salt;

    const hashedPassword = createHmac("sha256", salt).update(password).digest("hex")

    if(hashedPassword != existingUser.password){
        return(res.status(401).json({message:"Password do not match!"}))
    }

    return(res.status(200).json({message:"logged in successfull!"}))
}
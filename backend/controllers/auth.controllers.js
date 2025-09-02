import User from "../db/models/userModel.js";
import gentoken from "./token.js";
import bcrypt from "bcrypt";

export const signup=async(req,res)=>{
    try {
        const {name,email,password}=req.body;
        console.log(name,email,password);
        const existEmail=await User.findOne({email});
        if(existEmail){
            return res.status(400).json({message:"User already exist"});
        }
        if(password.length<6){
            return res.status(400).json({message:"Password length is less than 6"});
        }
        const saltRounds = 10;
        const hashedpassword = await bcrypt.hash(password, saltRounds);
        const user=await User.create({
            name,
            email,
            password:hashedpassword,
        })
        const token=await gentoken(email);
        
        // Option 1: Send token in cookie (more secure)
        res.cookie('token', token, {
            httpOnly: true, // Can't be accessed by JavaScript
            // secure: process.env.NODE_ENV === 'production', // HTTPS only in production
            sameSite: 'strict', // CSRF protection
            secure:'false',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        
        res.status(201).json({message:"User Created Successfully"})
        
        // Option 2: Send token in response body (current approach)
        // res.status(200).json({message:"User Created Successfully", token})
    } catch (error) {
        console.log(error,"Error while Signup");
        res.status(500).json({message:"Internal server Signup error"});
    }
}

export const login=async (req,res)=>{
    try {
        const {email,password}=req.body;
        const userexist = await User.findOne({email});
        if(!userexist) return res.status(400).json({message:"User Not exists"});
        const verify=await bcrypt.compare(password,userexist.password);
        if(!verify) return res.status(401).json({message:"Unauthorized access"});
        
        const token=await gentoken(email);
        
        // Option 1: Send token in cookie (more secure)
        res.cookie('token', token, {
            httpOnly: true,
            // secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            secure:'false',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        
        res.status(200).json({message:"Successfully logged in"});
 
    } catch (error) {
        console.log(error,"Error while login");
        res.status(500).json({message:`Internal server Login error ${error}`});
    }
}
export const logout= async (req,res)=>{
    try {
        res.clearCookie('token');
        res.status(200).json({message:"Successfully logout"});        
    } catch (error) {
        console.log(error,"Error while logout");
        res.status(500).json({message:`Internal server logut error ${error}`});
    }
}
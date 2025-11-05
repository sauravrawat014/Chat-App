import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs'

export const signup = async(req,res)=>{
    const {fullName, email, password, bio} = req.body;

    try{
        if(!fullName || !email || !password || !bio){
            return res.json({success:false, message: "Field is empty"});
        }

        const user = await User.findOne({email});

        if(user){
            return res.json({success: false, message: "User already exist"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            fullName, email, password:hashPassword, bio
        });

        const token = generateToken(newUser._id);
        res.json({success: true, userData: newUser, token, message: "Account succesfully created"});

    }

    catch(error){
        console.log(error.message);
        res.json({success: false, message: error.message});

    }
}

export const login = async(req,res)=>{

    try{
    const {email, password} = req.body;

    const userData = await User.findOne({email});

    if(!userData){
        return res.json({success:false, message: "User does not exist"});
    }

    const isCorrectPass = await bcrypt.compare(password, userData.password);

    if(!isCorrectPass){
        res.json({success: false, message: "Invalid credentials"});
    }

     const token = generateToken(userData._id);
        res.json({success: true, userData, token, message: "Login succesfully"});

} catch(error){

     console.log(error.message);
        res.json({success: false, message: error.message});


}
}

export const checkAuth = (req,res)=>{
    res.json({success: true, user: req.user})
}

// controller to update user profile
export const updateProfile = async(req,res)=>{

    try{
    const {fullName, bio, profilePic} = req.body;
    const userId = req.User._id;
    let updatedProfile;

    if(!profilePic){
        updatedProfile = await User.findByIdAndUpdate(userId, {bio, fullName}, {new:true});

    } else{
        const upload = await cloudinary.uploader.upload(profilePic);
        updatedProfile = await User.findByIdAndUpdate(userId, {profilePic: upload.secure_url, bio, fullName}, {new:true});

    }

    res.json({success: true, user: updatedProfile});
} catch(error){
    console.log(error.message);
    res.json({message:false, message: error.message});
}
}

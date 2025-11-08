import { generateToken } from "../jsonwebtoken/jwt.js";
import { User } from "../models/user.model.js";

export const register = async(req, res) => {
    try {
        const {fullname, email, phoneNumber, role, password} = req.body;

        if(!fullname || !email || !phoneNumber || !role || !password){
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        }

        const user = await User.findOne({email});

        if(user){
            return res.status(400).json({
                message: "User already exist with this email",
                success: false
            });
        }

        // file
        const file = req.file;

        const newUser = await new User({fullname, email, phoneNumber, role, password, 
            profile: {
                profilePhoto: file ? file.path : ""
            }
        });

        const userResponse = await newUser.save();

        if(!userResponse) return res.status(400).json({
            message: "Something went wrong while saving.",
            success: false});
            
        return res.status(200).json({
            message: "Account Created Successfully",
            success: true
        })
    } catch (error) {
        console.log(error);
        
    }
}

export const login = async(req, res) => {
    try {
        const {email, password, role} = req.body;
        
        if(!email || !role || !password){
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        }

        let user = await User.findOne({email});
        
        if(!user){
            return res.status(400).json({
                message: "Incorrect email and password",
                success: false
            });
        }

        const isPasswordMatch = await user.comparePassword(password);
       
        if(!isPasswordMatch){
            return res.status(400).json({
                message: "Wrong Password",
                success: false
            });
        }

        // Check role is correct or not

        if(role !== user.role){
            return res.status(400).json({
                message: "Account doesn't exist with current role.",
                success: false
            });
        }

        const userData = {
            userId: user._id,
        }

        const token = await generateToken(userData);

        if(!token){
            return res.status(400).json({
                message: "Something went wrong.",
                success: false
            });
        }

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).cookie('token', token, {maxAge: 1*24*60*60*1000, httpOnly: true, sameSite: 'strict'}).json({
            message: `Welcome back ${user.fullname}`,
            user,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const logout = async(req, res) => {
    try {
        return res.status(200).cookie('token', '', {maxAge: 0}).json({
            message: "Logged out successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const updateprofile = async(req, res) => {
    try {
        // const file = req.file;
        const {bio, skill} = req.body;
        const pdfUri = req.file;

        let skillsArray=[];

        const userId = req.id;

        let user = await User.findById(userId);

        if(skill){
            let isExist = skill.split(",");
            for(let i=0; i<isExist.length; i++){
                if(!user.profile.skills.includes(isExist[i])){
                    skillsArray.push(isExist[i]);
                }else{
                    return res.status(404).json({
                        message: "Skill is already exist",
                        success: false
                    })
                }
            }
        }
        let newSkill = skillsArray ? [...user.profile.skills, ...skillsArray] : null;
        let newResume = pdfUri ? pdfUri.filename : user.profile.resume;
        let newResumeOriginalName = pdfUri ? pdfUri.originalname : user.profile.resumeOriginalName;

        const response = await User.findByIdAndUpdate({_id: user._id}, {...req.body, profile: {
            bio: bio ? bio : "",
            resume: newResume,
            resumeOriginalName: newResumeOriginalName,
            skills: newSkill
        }} , {new: true});
        
        user = {    
            _id: response._id,
            fullname: response.fullname,
            email: response.email,
            phoneNumber: response.phoneNumber,
            role: response.role,
            profile: response.profile,
            resume: pdfUri ? pdfUri.path : ""
        }

        return res.status(200).json({
            message: "Profile updated successfully.",
            user,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}
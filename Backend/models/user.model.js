import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNumber: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['student', 'recruiter'],
        required: true
    },
    profile: {
        bio: {type: String, default: ""},
        skills: [{type: String}],
        resume: {type: String, default: ""}, //Url
        resumeOriginalName: {type: String, default: ""},
        company: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Company' 
        },
        profilePhoto: {
            type: String,
            default: ""
        }
    }
}, {timestamps: true});



// Hashing the password
userSchema.pre('save', async function(next) {

    if(!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);

        let hashPassword = await bcrypt.hash(this.password, salt);

        this.password = hashPassword;
        next();
    
    } catch (error) {
        console.log(error);
        return error;
    }
});

// Verify password
userSchema.methods.comparePassword = async function(password) {
    
    try {
        const isMatched = await bcrypt.compare(password, this.password);    
        return isMatched;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const User = mongoose.model("User", userSchema);
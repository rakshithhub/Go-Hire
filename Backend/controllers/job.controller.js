import { Job } from "../models/job.model.js";

export const register = async(req, res) => {
    try {
        const {title, description, salary, location, jobType, position, company, experienceLevel} = req.body;

        if(!title || !description || !salary || !location || !jobType || !position || !company || !experienceLevel){
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        }

        const job = await new Job({...req.body, created_by: req.id});

        const newJobResponse = await job.save();

        return res.status(200).json({
            message: "New Job Created Successfully",
            newJobResponse,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const getAllJobs = async(req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                {title: {$regex: keyword, $options: "i"}},
                {description: {$regex: keyword, $options: "i"}}
            ]
        }

        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({createdAt: -1});

        if(!jobs){
            return res.status(400).json({
                message: "Jobs are not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Successfully get",
            jobs,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const getJobById = async(req, res) => {
    try {
        const id = req.params.id;

        const job = await Job.findById({_id: id}).populate({
            path: "company"
        }).populate({
            path: "applications"
        });

        if(!job){
            return res.status(400).json({
                message: "Job are not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Successfully get",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const getAdminJob = async(req, res) => {
    try {
        const userId = req.id;

        const jobs = await Job.find({created_by: userId}).populate({
            path: "company"
        }).populate({
            path: "created_by"
            
        }).populate({
            path: "applications"
        });

        if(!jobs){
            return res.status(400).json({
                message: "Jobs are not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Successfully get",
            jobs,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
}


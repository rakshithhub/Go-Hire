import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

export const applyJob = async (req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id;

        if(!jobId){
            return res.status(400).json({
                message: "Job Id is required",
                success: false
            });
        }

        const isExist = await Application.findOne({applicant: userId, job: jobId});

        if(isExist){
            return res.status(400).json({
                message: "You'r already applied for this job.",
                success: false
            });
        }

        // check if the job exist

        const job = await Job.findById({_id: jobId});

        if(!job){
            return res.status(400).json({
                message: "Job not found.",
                success: false
            });
        }

        // Create a new application
        const newApplication = await new Application({job: jobId, applicant: userId})
        const newApplicationResponse = await newApplication.save();

        job.applications.push(newApplicationResponse._id);
        console.log(newApplicationResponse._id);
        
        await job.save();

        return res.status(200).json({
            message: "Job Applied Successfully.",
            success: true
        });

    } catch (error) {
        console.log(error);
    }
}

export const getAppliedJob = async(req, res) => {
    try {
        const userId = req.id;

        const application = await Application.find({ applicant: userId })
        .sort({ createdAt: -1 })
        .populate({
            path: "job",
            options: { sort: { createdAt: -1 } },
            populate: {
                path: "company",
                options: { sort: { createdAt: -1 } }
            }
        })


        if(!application){
            return res.status(404).json({
                message: "Application not found.",
                success: false
            });
        }        

        return res.status(200).json({
            message: "Applications get Successfully.",
            application,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const getApplicant = async(req, res) => {
    try {
        const jobId = req.params.id;

        const job = await Job.findById({_id: jobId}).populate({
            path: "applications",
            options: {sort: {createdAt: -1}},
            populate: {
                path: "applicant",
                options: {sort: {createdAt: -1}}
            }
        });

        if(!job){
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        return res.status(200).json({
            message: "Jobs get Successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const updateStatus = async(req, res) => {
    try {
        const {status} = req.body;
        const applicationId = req.params.id;

        if(!status){
            return res.status(404).json({
                message: "Status is required.",
                success: false
            });
        }

        const application = await Application.findOne({_id: applicationId});

        if(!application){
            return res.status(404).json({
                message: "Application not found.",
                success: false
            });
        }

        application.status = status.toLowerCase();
        application.save();

        return res.status(200).json({
            message: "Status updated Successfully.",
            application,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
    
}
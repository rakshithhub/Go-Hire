import { Company } from "../models/company.model.js";

export const companyRegister = async(req, res) => {
    try {
        const {name} = req.body;

        if(!name){
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }

        let company = await Company.findOne({name});

        if(company){
            return res.status(400).json({
                message: "Company already exists.",
                success: false
            });
        }

        const companyResponse = await new Company({...req.body,userId: req.id});

        const response = await companyResponse.save();

        return res.status(200).json({
            message: "Company registerd successfully.",
            response,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const getCompany = async(req, res) => {
    try {
        const userId = req.id; //Logged in
        const companies = await Company.find({userId});

        if(!companies){
             return res.status(400).json({
                message: "Company not found.",
                success: false
            });
        }
        return res.status(200).json({
            message: "Successfully Get.",
            companies,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

// Get Company by id
export const getCompanyById = async(req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById({_id: companyId});

         if(!company){
             return res.status(400).json({
                message: "Company not found.",
                success: false
            });
        }

        return res.status(200).json({
            message: "Successfully Get.",
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const companyUpdate = async(req, res) => {
    try {
        const {name} = req.body;
        const file = req.file;

        // const isExist = await Company.findOne({name});

        // if(isExist){
        //     return res.status(404).json({
        //         message: "Company already exist.",
        //         success: false
        //     });
        // }

        // Cloudinary function

        const newFile = file ? file.path : "";
        const updateDataResponse = await Company.findByIdAndUpdate({_id: req.params.id}, {...req.body, logo: newFile}, {new: true});

        if(!updateDataResponse){
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }

        return res.status(200).json({
            message: "Company data updated Successfully.",
            updateDataResponse,
            success: true
        });
    } catch (error) {
        console.log(error);
        
    }
}
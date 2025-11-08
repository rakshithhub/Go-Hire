import express from 'express';
import { companyRegister, companyUpdate, getCompany, getCompanyById } from '../controllers/company.controller.js';
import { isAuthenticated } from '../jsonwebtoken/jwt.js';
import upload from '../multer/multer.js';

const router = express.Router();

router.post("/register", isAuthenticated, companyRegister);
router.get("/get", isAuthenticated, getCompany);
router.get("/get/:id", isAuthenticated, getCompanyById);
router.post("/update/:id", isAuthenticated, upload.single('logo'), companyUpdate);

export default router;
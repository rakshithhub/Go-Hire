import express from 'express';
import { isAuthenticated } from '../jsonwebtoken/jwt.js';
import { getAdminJob, getAllJobs, getJobById, register } from '../controllers/job.controller.js';

const router = express.Router();

router.post("/register", isAuthenticated, register);
router.get("/gets", isAuthenticated, getAllJobs);
router.get("/get/:id", isAuthenticated, getJobById);
router.get("/get", isAuthenticated, getAdminJob);

export default router;

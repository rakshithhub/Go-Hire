import express from 'express';
import { isAuthenticated } from '../jsonwebtoken/jwt.js';
import { applyJob, getApplicant, getAppliedJob, updateStatus } from '../controllers/applicantion.controller.js';

const router = express.Router();

router.post("/apply/:id", isAuthenticated, applyJob);
router.get("/getjobs", isAuthenticated, getAppliedJob);
router.get("/:id/applicants", isAuthenticated, getApplicant);
router.post("/status/:id/update", isAuthenticated, updateStatus);

export default router;
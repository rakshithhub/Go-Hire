import express from 'express';
import { login, logout, register, updateprofile } from '../controllers/user.controller.js';
import { isAuthenticated } from '../jsonwebtoken/jwt.js';
import upload from "../multer/multer.js";

const router = express.Router();

router.post("/register", upload.single("profilePhoto"), register);
router.post("/login", login);
router.post("/profile/update", isAuthenticated, upload.single("resume"), updateprofile);
router.get("/logout", logout);

export default router;
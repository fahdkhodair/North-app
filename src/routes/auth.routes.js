import { Router } from "express";
import * as authServices from '../services/auth.services.js';
const router = Router();
router.post('/signup', authServices.signup);
router.post('/login', authServices.login);
router.post('/verify-otp', authServices.verifyOtp);
router.post('/forgot-password', authServices.forgotPassword);
export default router;
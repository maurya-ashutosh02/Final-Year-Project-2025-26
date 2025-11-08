import express from 'express'
import { registerUser } from "../controllers/auth.controller.js";
import { loginUser } from "../controllers/auth.controller.js";
import { logoutUser } from "../controllers/auth.controller.js";
import { getProfile } from "../controllers/auth.controller.js";
import { verifyToken } from '../middlewares/auth.middleware.js';
const router =express.Router();

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/logout', logoutUser)
router.get('/profile',verifyToken,getProfile);
export default router;
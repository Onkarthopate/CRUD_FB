import express from "express";
import {changePasswordController, forgetPasswordController, loginController , registerController, resetPasswordController } from "../controllers/authControllers.js";
import errorwrapper from "../errorWrapper/errorWrapper.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login",errorwrapper(loginController));
router.post("/register",errorwrapper(registerController));
router.post("/forget-password",errorwrapper(forgetPasswordController));
router.post("/reset-password",errorwrapper(resetPasswordController));
router.post("/change-password", authMiddleware ,errorwrapper(changePasswordController));

export default router;
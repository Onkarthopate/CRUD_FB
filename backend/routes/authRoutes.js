import express from "express";
import {forgetPasswordController, loginController , registerController, resetPasswordController } from "../controllers/authControllers.js";
import errorwrapper from "../errorWrapper/errorWrapper.js";

const router = express.Router();

router.post("/login",errorwrapper(loginController));
router.post("/register",errorwrapper(registerController));
router.post("/forget-password",errorwrapper(forgetPasswordController));
router.post("/reset-password",errorwrapper(resetPasswordController));

export default router;
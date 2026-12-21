import express from "express";
import {loginController , registerController } from "../controllers/authControllers.js";
import errorwrapper from "../errorWrapper/errorWrapper.js";

const router = express.Router();

router.post("/login",errorwrapper(loginController));
router.post("/register",errorwrapper(registerController));

export default router;
import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import errorwrapper from "../errorWrapper/errorWrapper.js";
import upload from "../middleware/upload.js";
import { createCategories, getAllCategory } from "../controllers/categoryController.js";

const router = express.Router();

router.get("/category",authMiddleware , errorwrapper(getAllCategory));
router.post("/category",authMiddleware , upload.single("Image") ,errorwrapper(createCategories));

export default router;
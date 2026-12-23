import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import errorwrapper from "../errorWrapper/errorWrapper.js";
import upload from "../middleware/upload.js";
import { createCategories, getAllCategory ,updateCategories , deleteCategories} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/category",authMiddleware , errorwrapper(getAllCategory));
router.post("/category",authMiddleware , upload.single("Image") ,errorwrapper(createCategories));
router.put("/category/:id",authMiddleware , upload.single("Image") ,errorwrapper(updateCategories));
router.delete("/category/:id",authMiddleware ,errorwrapper(deleteCategories));

export default router;
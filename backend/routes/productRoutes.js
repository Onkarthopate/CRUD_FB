import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import errorwrapper from "../errorWrapper/errorWrapper.js";
import { createProducts, deleteProducts, getAllproducts, updateProducts } from "../controllers/productController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/products",authMiddleware , errorwrapper(getAllproducts))
router.post("/products",authMiddleware , upload.single("Image") ,errorwrapper(createProducts))
router.put("/products/:id",authMiddleware , upload.single("Image") ,errorwrapper(updateProducts))
router.delete("/products/:id",authMiddleware ,errorwrapper(deleteProducts))

export default router;
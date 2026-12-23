import mongoose from "mongoose";
import CustomError from "../errorWrapper/customError.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

export const getAllproducts = async (req, res) => {

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);

    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments();

    const products = await Product.find().skip(skip).limit(limit);

    const totalPages = Math.ceil(totalProducts / limit);

    res.status(200).json({
        success: true,
        message: "Product fetched successfully",
        page: page,
        limit: limit,
        totalPages,
        totalProducts,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        products,

    })
}

export const createProducts = async (req, res) => {
    const { productName, description, Quantity, categoryId } = req.body;

    const Image = req.file?.path;

    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        throw new CustomError(400,"Invalid Category ID");
    }

    if (!productName || !description || !Image || !Quantity || !categoryId) {
        throw new CustomError(400,"All field are necessary");
    }

    const isCategoryIdValid = await Category.findById({ _id: categoryId });

    if (!isCategoryIdValid) {
        throw new CustomError(404 , "category id is not valid");
    }

    const isExist = await Product.findOne({ productName, categoryId });

    if (isExist) {
        throw new CustomError(400 , "product name already exist in this category");
    }

    const products = await Product.create({
        productName,
        description,
        Image,
        Quantity,
        categoryId,
    });

    console.log(products);

    res.status(200).json({
        success: true,
        message: "Product created successfully",
    })
}
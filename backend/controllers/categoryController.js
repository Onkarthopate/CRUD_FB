import CustomError from "../errorWrapper/customError.js";
import Category from "../models/Category.js";

export const getAllCategory = async (req, res) => {

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);

    const skip = (page - 1) * limit;

    const totalCategories = await Category.countDocuments();

    const Categories = await Category.find().skip(skip).limit(limit);

    const totalPages = Math.ceil(totalCategories / limit);

    res.status(200).json({
        success: true,
        message: "Category fetched successfully",
        page: page,
        limit: limit,
        totalPages,
        totalCategories,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        Categories,

    })
}

export const createCategories = async (req, res) => {
    const {  categoryName , description , totalQuantity } = req.body;
    const Image = req.file?.path;
    const Image1 = req.file;
    console.log("Image1",Image1);
    console.log("Image",Image);
    

    if (!categoryName || !description  || !Image ) {
        throw new CustomError("All field are necessary");
    }

    const isExist = await Category.findOne({ categoryName });

    if (isExist) {
        throw new CustomError("Category already exist");
    }

    const Categories = await Category.create({
        categoryName,
        description,
        Image,
        totalQuantity
    });

    res.status(200).json({
        success : true,
        message : "Category created successfully",
        results : Categories
    })
}
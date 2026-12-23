import CustomError from "../errorWrapper/customError.js";
import Category from "../models/Category.js";

export const getAllCategoryService = async ({ page, limit }) => {

    const skip = (page - 1) * limit;

    const totalCategories = await Category.countDocuments();

    const Categories = await Category.find()
        .skip(skip)
        .limit(limit);

    const totalPages = Math.ceil(totalCategories / limit);

    return {
        page,
        limit,
        totalPages,
        totalCategories,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        Categories
    };
}

export const createCategoryService = async ({
    categoryName,
    description,
    totalQuantity,
    Image
}) => {

    if (!categoryName || !description || !Image) {
        throw new CustomError("All fields are necessary");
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

    return Categories;
};
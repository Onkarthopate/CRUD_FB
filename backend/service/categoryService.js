import { mongo } from "mongoose";
import CustomError from "../errorWrapper/customError.js";
import Category from "../models/Category.js";
import mongoose from "mongoose";
import Product from "../models/Product.js";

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
    });

    return Categories;
};

export const updateCategoriesService = async ({ description, Image, categoryName, id }) => {

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new CustomError("Invalid category ID");
    }

    if (!categoryName || !description) {
        throw new CustomError(400, "All field are necessary");
    }

    const updateData = {
        categoryName,
        description
    };

    const category = await Category.findByIdAndUpdate(id,
        {
            $set: {
                updateData,
            }
        }, {
        new: true,
        runValidators: true,
    }
    );

    if (Image) {
        updateData.Image = Image;
    }

    if (!category) {
        throw new CustomError(404, "Category not found");
    }

    return category;

}

export const deleteCategoriesService = async ({ id }) => {

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new CustomError(400, "Category Id invalid");
    }

    const categoryExist = await Category.findById(id);

    if (!categoryExist) {
        throw new CustomError("Category id is not found");
    }

    const productExist = await Product.countDocuments({ categoryId: id });

    if (productExist > 0) {
        throw new CustomError(
            400,"Cannot delete category. Products are associated with this category."
        );
    }

    const deleteCategory = await Category.findByIdAndDelete(id);

    if (!deleteCategory) {
        throw new CustomError(404, "category not found");
    }
    return deleteCategory;
}
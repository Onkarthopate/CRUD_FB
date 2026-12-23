import { createCategoryService, getAllCategoryService } from "../service/categoryService.js";

export const getAllCategory = async (req, res) => {

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);

    const result = await getAllCategoryService({ page, limit });

    res.status(200).json({
        success: true,
        message: "Category fetched successfully",
        ...result
    });
}

export const createCategories = async (req, res) => {

    const { categoryName, description, totalQuantity } = req.body;

    const Image = req.file?.path;

    const result = await createCategoryService({
        categoryName,
        description,
        totalQuantity,
        Image
    });

    res.status(201).json({
        success: true,
        message: "Category created successfully",
        results: result
    });
};
import { createCategoryService, deleteCategoriesService, getAllCategoryService, updateCategoriesService } from "../service/categoryService.js";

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

    const { categoryName, description } = req.body;

    const Image = req.file?.path;

    const result = await createCategoryService({
        categoryName,
        description,
        Image
    });

    res.status(201).json({
        success: true,
        message: "Category created successfully",
        results: result
    });
};

export const updateCategories = async (req, res) => {
    const { categoryName, description } = req.body;
    const { id } = req.params;

    const Image = req.file?.path;

    const results = await updateCategoriesService({ categoryName, description, Image, id });

    res.status(201).json({
        success: true,
        message: "Category updated successfully",
        result: results
    })
};

export const deleteCategories = async (req, res) => {

    const {id} = req.params;

    const result = await deleteCategoriesService({ id });

    res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        result,
    });
}
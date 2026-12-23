import { createProductService, deleteProductsService, getAllproductsService } from "../service/productsService.js";

export const getAllproducts = async (req, res) => {

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);

    const { categoryId } = req.query;

    const result = await getAllproductsService({ page, limit, categoryId });

    res.status(200).json({
        success: true,
        message: "Product fetched successfully",
        ...result,
    })
}

export const createProducts = async (req, res) => {
    const { productName, description, Quantity, categoryId } = req.body;

    const Image = req.file?.path;

    const product = await createProductService({ productName, description, Quantity, categoryId, Image });

    res.status(201).json({
        success: true,
        message: "Product created successfully",
        products: product,
    })
}

export const deleteProducts = async (req, res) => {
    const { id } = req.params;

    const result = await deleteProductsService({ id });

    res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        result,
    });
}


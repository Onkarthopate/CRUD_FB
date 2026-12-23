import { createProductService, deleteProductsService, getAllproductsService, updateProductService } from "../service/productsService.js";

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

export const updateProducts = async (req, res) => {
    const { description, productName, Quantity, categoryId } = req.body;

    const Image = req.file?.path;
    const {id} = req.params;

    const result = await updateProductService({ description, productName, Quantity, categoryId, Image, id });
    

    res.status(200).json({
        sucess: false,
        message: "Product updated successfully",
        results: result,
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


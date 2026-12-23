import mongoose from "mongoose";
import CustomError from "../errorWrapper/customError.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

export const getAllproductsService = async ({ page, limit, categoryId }) => {
    const skip = (page - 1) * limit;

    const filter = {};

    if (categoryId) {

        if (!mongoose.Types.ObjectId.isValid(categoryId)) {
            throw new CustomError("Invalid category ID");
        }

        filter.categoryId = categoryId;
    }

    const totalProducts = await Product.countDocuments(filter);

    const products = await Product.find(filter).skip(skip).limit(limit);

    const totalPages = Math.ceil(totalProducts / limit);


    return {
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        products
    };
}

export const createProductService = async ({ productName, description, Quantity, categoryId, Image }) => {

    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        throw new CustomError(400, "Invalid Category ID");
    }

    if (!productName || !description || !Image || !Quantity || !categoryId) {
        throw new CustomError(400, "All field are necessary");
    }

    const isCategoryIdValid = await Category.findById({ _id: categoryId });

    if (!isCategoryIdValid) {
        throw new CustomError(404, "category id is not valid");
    }

    const isExist = await Product.findOne({ productName, categoryId });

    if (isExist) {
        throw new CustomError(400, "product name already exist in this category");
    }

    const products = await Product.create({
        productName,
        description,
        Image,
        Quantity,
        categoryId,
    });

    console.log(products);

    await Category.findByIdAndUpdate(categoryId, { $inc: { totalQuantity: Quantity } })

    return products;
}

// export const deleteProductsService = async ({ id }) => {

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//         throw new CustomError(400, "Category Id invalid");
//     }

//     const product = await Product.findById(id).populate({
//         path: "categoryId",
//         select: "categoryName totalQuantity"
//     });

//     if (!product) {
//         throw new CustomError(404, "Product id not found");
//     }

//     if (!product.categoryId) {
//         throw new CustomError(404, "Category not found");
//     }

//     // const QuantityCategory = product.categoryId.totalQuantity - product.Quantity;
//     // console.log(QuantityCategory);

//     await Category.findByIdAndUpdate(product.categoryId._id, {
//         $inc: {
//             totalQuantity: -product.Quantity
//             // totalQuantity: QuantityCategory
//         }
//     });

//     await Product.findByIdAndDelete(id);

//     return product;
// }

export const updateProductService = async ({ description, Image, productName, id, Quantity, categoryId }) => {

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new CustomError("Invalid product ID");
    }

    if (!productName || !description || !Quantity || !categoryId) {
        throw new CustomError(400, "All field are necessary");
    }

    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        throw new CustomError(400, "Invalid category ID");
    }

    const newQuantity = Number(Quantity);

    if (!Number.isFinite(newQuantity) || newQuantity <= 0) {
        throw new CustomError(400, "Invalid product quantity");
    }

    const category = await Category.findById(categoryId);

    if (!category) {
        throw new CustomError(404, "Category not found");
    }

    const updateData = {
        productName,
        description,
        Quantity: newQuantity,
        categoryId
    };

    if (Image) {
        updateData.Image = Image;
    }

    const product = await Product.findByIdAndUpdate(id,
        {
            $set: {
                updateData
            }
        }, {
        new: true,
        runValidators: true,
    }
    );

    if (!product) {
        throw new CustomError(404, "Product not found");
    }

    return product;

}

export const deleteProductsService = async ({ id }) => {

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new CustomError(400, "Product Id invalid");
    }

    const product = await Product.findById(id);

    if (!product) {
        throw new CustomError(404, "Product not found");
    }

    const category = await Category.findById(product.categoryId);

    if (!category) {
        throw new CustomError(404, "Category not found");
    }

    await Category.findByIdAndUpdate(
        product.categoryId,
        {
            $inc: {
                totalQuantity: -product.Quantity
            }
        }
    );

    await Product.findByIdAndDelete(id);

    return product;
};
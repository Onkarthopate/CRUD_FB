import CustomError from "../errorWrapper/customError.js";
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

export const createProducts = async (req,res) =>{
    const {productName , description , Quantity } = req.body;

    const Image = req.file;

    if(!productName || !description || !Image || !Quantity) {
        throw new CustomError("All field are necessary");
    }

    const products = await Product.create({
        
    })


}
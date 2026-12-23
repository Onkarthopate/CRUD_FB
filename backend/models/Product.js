import mongoose from "mongoose";

const ProductTable = mongoose.Schema({
    productName: {
        type: String,
        required: true,
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CategoryTable",
        required : true,
    },
    description: {
        type: String,
        required: true,
    },
    Image: {
        type: String,
        required: true,
    },
    Quantity: {
        type: String,
        required: true,
    },

});

ProductTable.index({_id : 1 , categoryId : 1 } , {unique : true }) ;

const Product = mongoose.model("ProductTable", ProductTable);
export default Product;
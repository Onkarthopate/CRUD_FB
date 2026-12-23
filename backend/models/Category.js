import mongoose from "mongoose";

const CategoryTable = mongoose.Schema({
    categoryName: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    totalQuantity: {
        type: Number,
        default : 0,
    },
    Image: {
        type: String,
        required: true,
    }
});

const Category = mongoose.model("CategoryTable", CategoryTable);
export default Category;
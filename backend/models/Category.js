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
        type: String,
        // required: true,
    },
    Image: {
        type: String,
        required: true,
    }
});

const Category = mongoose.model("CategoryTable", CategoryTable);
export default Category;
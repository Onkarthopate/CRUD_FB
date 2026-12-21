import mongoose from "mongoose";
import User from "./User";

const OtpTable = mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: User,
    },
    otp: {
        type: String,
        required: true,
    },
    purpose: {
        type: String,
        enum: ["LOGIN", "FORGET_PASS"],
        required: true,
    },
    attempts: {
        type: Number,
        default: 0,
    },

    verified: {
        type: Boolean,
        default: false,
    },

}, {
    timestamps: true
});

const Otp = mongoose.model("OtpTable",OtpTable);
export default Otp;
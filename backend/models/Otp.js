import mongoose from "mongoose";

const otpTable = mongoose.Schema({
    email: {
        type: String,
        required: true,
        index: true,
    },
    otp: {
        type: String,
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    }
},
    {
        timestamps: true
    }
);

// MongoDB removes the document automatically once expiresAt has passed
otpTable.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Otp = mongoose.model("Otp", otpTable);
export default Otp;

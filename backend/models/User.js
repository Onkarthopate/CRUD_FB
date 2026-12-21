import mongoose from "mongoose";

const userTable = mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    mobileNum: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    }
},
    {
        timeStamps: true
    }
);

userTable.index(
    { email: 1, mobileNum: 1 },
    { unique: true }
);

const User = mongoose.model("UserTable", userTable);
export default User;
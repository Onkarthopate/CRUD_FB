import User from "../models/User.js";
import CustomError from "../errorWrapper/customError.js";
import tokenGenrate from "../utils/tokenGenrate.js";
import { comparePassword, hashPassword } from "../utils/commonUtils.js";


export const loginController = async (req, res) => {
    const { email, mobileNum, password, } = req.body;

    if (
        (!email || typeof email !== "string") &&
        (!mobileNum || typeof mobileNum !== "string")
    ) {
        throw new CustomError(400, "Email or mobile number is required");
    }

    if (email && mobileNum) {
        throw new CustomError(400, "Please provide either email or mobile number");
    }

    if (!password || typeof password !== "string") {
        throw new CustomError(400, "Password is required");
    }

    const loginCred = email ? { email: email.trim().toLowerCase() } : { mobileNum: mobileNum.trim() };

    const isExist = await User.findOne(
        loginCred
    ).select("+password");

    if (!isExist) {
        throw new CustomError(401, "Invalid credentials");
    }

    const isPasswordMatch = await comparePassword(
        password,
        isExist.password
    );

    if (!isPasswordMatch) {
        throw new CustomError(401, "Invalid credentials");
    }

    const token = tokenGenrate(isExist.email, isExist._id);

    const userResponse = isExist.toObject();
    delete userResponse.password;

    return res.status(200).json({
        success: true,
        token,
        message: "Login Successfully",
        user: userResponse
    });
};


export const registerController = async (req, res) => {

    const { firstname, lastname, email, mobileNumber, password } = req.body;

    if (!firstname || !lastname || !email || !mobileNumber || !password) {
        throw new CustomError(400, "All fields are required");
    }

    const normalizeEmail = email.trim().toLowerCase();
    const normalizeMobile = String(mobileNumber).trim();


    const isExist = await User.findOne({
        $or: [
            { email: normalizeEmail },
            { mobileNum: normalizeMobile }
        ]
    });

    if (isExist) {
        if (isExist.email === normalizeEmail) {
            throw new CustomError(400, "Email already registered");
        }

        if (isExist.mobileNum === normalizeMobile) {
            throw new CustomError(400, "Mobile number already registered");
        }
    }

    const hashPass = await hashPassword(password, 10);

    const userData = await User.create({
        firstname: firstname.trim(),
        lastname: lastname.trim(),
        email: normalizeEmail,
        mobileNum: mobileNumber,
        password: hashPass
    });

    const userResponse = userData.toObject();
    delete userResponse.password;

    return res.status(201).json({
        success: true,
        message: "Registered successfully",
        user: userResponse
    });
};


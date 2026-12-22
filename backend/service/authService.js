import CustomError from "../errorWrapper/customError.js";
import User from "../models/User.js";
import Otp from "../models/Otp.js";
import { comparePassword, getOtp, hashPassword } from "../utils/commonUtils.js";
import { sendMailService } from "../utils/sendMail.js";
import tokenGenrate from "../utils/tokenGenrate.js";

export const registerService = async ({ firstname, lastname, email, mobileNumber, password }) => {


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
        mobileNum: normalizeMobile,
        password: hashPass
    });

    const userResponse = userData.toObject();
    delete userResponse.password;

    return userResponse;
}

export const loginService = async ({ email, mobileNum, password }) => {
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

    return { userResponse, token }
}

export const forgetPasswordService = async ({ email }) => {

    if (!email) {
        throw new CustomError(400, "Email is required");
    }

    const normalizeMail = email.trim().toLowerCase();

    const emailExist = await User.findOne({ email: normalizeMail });

    if (!emailExist) {
        throw new CustomError(404, "email not exists");
    }

    const otp = getOtp;

    await Otp.deleteMany({ email: normalizeMail });

    await Otp.create({
        email: normalizeMail,
        otp: await hashPassword(otp, 10),
        expiresAt: new Date(Date.now() + 1 * 60 * 1000)
    });

    await sendMailService({
        email: normalizeMail,
        subject: "Password Reset OTP Request",
        html: `
            <h2>Password Reset</h2>
            <p>Hello ${emailExist.firstname || "User"},</p>
            <p>Your OTP to reset your password is:</p>
            <h1>${otp}</h1>
            <p>It is valid for 10 minutes. If you didn't request this, ignore this email.</p>
        `
    });

    return {
        message: "Password reset email sent successfully"
    };
};

export const resetPasswordService = async ({ email, otp, newPassword }) => {
    if (!email || !otp || !newPassword) {
        throw new CustomError(400, "Email, OTP and new password are required");
    }

    const normalizeMail = email.trim().toLowerCase();

    const otpRecord = await Otp.findOne({ email: normalizeMail }).sort({ createdAt: -1 });

    if (!otpRecord || otpRecord.expiresAt < new Date()) {
        throw new CustomError(400, "Invalid or expired OTP");
    }

    const isMatch = await comparePassword(String(otp), otpRecord.otp);
    if (!isMatch) {
        throw new CustomError(400, "Invalid or expired OTP");
    }

    const user = await User.findOne({ email: normalizeMail });
    if (!user) {
        throw new CustomError(404, "email not exists");
    }

    user.password = await hashPassword(newPassword, 10);
    await user.save();

    await Otp.deleteMany({ email: normalizeMail });

    return { message: "Password reset successfully" };
};

export const changePasswordService = async ({ email, newPass, confirmPass }) => {


    if (!email || !newPass || !confirmPass) {
        throw new CustomError("All field are required");
    }

    if (newPass !== confirmPass) {
        throw new CustomError("Password not match");
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if (!user) {
        throw new CustomError(404, "User not found");
    }

    const hashPass = await hashPassword(newPass, 10);

    if (!hashPass) {
        throw new CustomError("Invalid Password");
    }

    user.password = hashPass;
    await user.save();

    return true;
}
import User from "../models/User.js";
import CustomError from "../errorWrapper/customError.js";
import tokenGenrate from "../utils/tokenGenrate.js";
import { comparePassword } from "../utils/commonUtils.js";
import { forgetPasswordService, loginService, registerService, resetPasswordService } from "../service/authService.js";


export const loginController = async (req, res) => {
    const { email, mobileNum, password } = req.body;

   const {userResponse , token} = await loginService({email , mobileNum , password});


    return res.status(200).json({
        success: true,
        accessToken : token,
        message: "Login Successfully",
        user: userResponse
    });
};


export const registerController = async (req, res) => {

    const { firstname, lastname, email, mobileNumber, password } = req.body;

    const userResponse = await registerService({firstname, lastname, email, mobileNumber, password});
    console.log(userResponse);
    
    return res.status(201).json({
        success: true,
        message: "Registered successfully",
        user: userResponse
    });
};

export const forgetPasswordController = async (req,res)=>{
    const { email } = req.body;

    if(!email){
        throw new CustomError(400,"Email is required");
    }

    await forgetPasswordService({email});

    res.status(200).json({
        success : true,
        message : "OTP send on mail successfully"
    });

}

export const resetPasswordController = async (req, res) => {
    const { email, otp, newPassword } = req.body;

    const result = await resetPasswordService({ email, otp, newPassword });

    res.status(200).json({
        success: true,
        message: result.message
    });
}
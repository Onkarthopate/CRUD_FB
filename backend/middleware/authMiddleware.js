import CustomError from "../errorWrapper/customError.js";
import jwt from "jsonwebtoken";

export const authMiddleware = async (req, res , next) => {
    const authToken = req.headers.authorization;
    console.log(authToken);

    if (!authToken || !authToken.includes("Bearer ")) {
        throw new CustomError(401, "Token is invalid");
    }

    const token = authToken.split(" ")[1];
    console.log(token);

    if (!token) {
        throw new CustomError(401, "Unauthorized access");
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.SECRETE_KEY
        );

        req.user = decoded;
        console.log(req.user);
        
        next();

    } catch (error) {
        throw new CustomError(401, "Invalid or expired token");
    }

}
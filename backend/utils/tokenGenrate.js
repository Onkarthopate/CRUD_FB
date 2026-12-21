
import jwt from "jsonwebtoken";

const tokenGenrate = (value, id) => {
    return jwt.sign(
        {
            value,
            id,
        },
        process.env.SECRETE_KEY,
        {
            expiresIn: process.env.SECRET_EXPIRE_TIME
        }
    );
};

export default tokenGenrate;

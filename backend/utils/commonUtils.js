import bcrypt from "bcrypt";
import crypto from "crypto";

export const comparePassword = (password, dbPassword) => {
    return bcrypt.compare(
        password,
        dbPassword
    );
};

export const hashPassword = (password, saltValue) => {
    return bcrypt.hash(
        password,
        saltValue
    );
}

export const getOtp = String(crypto.randomInt(100000, 1000000));

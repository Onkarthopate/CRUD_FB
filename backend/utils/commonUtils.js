import bcrypt from "bcrypt";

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

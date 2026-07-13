import jwt from 'jsonwebtoken';
export const generateToken = ({
    id,
    secret,
    expiresIn
}) => {
    return jwt.sign({ id }, secret, { expiresIn });
};
export const verifyToken = (token, secret) => {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
}
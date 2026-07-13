import jwt from 'jsonwebtoken';
import { verifyToken  } from '../utils/index.js';
export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token, process.env.JWT_SECRET);
    if (!decoded) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    req.user = decoded;
    next();
};

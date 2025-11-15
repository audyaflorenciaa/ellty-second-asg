import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: { id: string; username: string };
}

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication invalid: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  const JWT_SECRET = process.env.JWT_SECRET || 'YOUR_SECRET_KEY_REPLACE_ME';

  try {
    const payload = jwt.verify(token, JWT_SECRET) as { id: string; username: string };
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Authentication invalid: Token is not valid' });
  }
};

export default authMiddleware;
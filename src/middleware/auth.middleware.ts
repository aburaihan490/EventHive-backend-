import type { NextFunction, Request, Response } from 'express';
import type { Role } from '../types';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import env from '../config/env';
import { AppError } from '../utils/AppError';
import { pool } from '../config/db';
import { asyncHandler } from '../utils/asyncHandler';

const auth = (...roles: Role[]) => {
    return asyncHandler(
        async (req: Request, res: Response, next: NextFunction) => {
            const token = req.headers.authorization;

            // 401 - Missing token
            if (!token) {
                throw new AppError(
                    'Unauthorized: Access token is required',
                    401,
                );
            }

            // 401 - Invalid Bearer format
            if (!token.startsWith('Bearer ')) {
                throw new AppError(
                    'Unauthorized: Invalid authorization format',
                    401,
                );
            }

            const jwtToken = token.split(' ')[1]?.trim();

            if (!jwtToken) {
                throw new AppError('Unauthorized: Token is missing', 401);
            }

            // Verify JWT
            let decoded: JwtPayload;

            try {
                decoded = jwt.verify(
                    jwtToken,
                    env.jwt_secret as string,
                ) as JwtPayload;
            } catch (error) {
                throw new AppError(
                    'Unauthorized: Invalid or expired token',
                    401,
                );
            }

            // Find user
            const user = await pool.query(
                `SELECT * FROM users WHERE email = $1`,
                [decoded.email],
            );

            if (user.rowCount === 0) {
                throw new AppError('Unauthorized: User not found', 401);
            }

            const currentUser = user.rows[0];

            // console.log('Allowed Roles:', roles);
            // console.log('Database User Role:', currentUser.role);
            // console.log('JWT Role:', decoded.role);

            // 403 - Insufficient permission
            if (roles.length && !roles.includes(currentUser.role)) {
                throw new AppError(
                    'Forbidden: You do not have permission to access this resource',
                    403,
                );
            }

            // Attach user to request
            req.user = decoded;

            next();
        },
    );
};

export default auth;

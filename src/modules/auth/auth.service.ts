import jwt, { type JwtPayload, type SignOptions } from 'jsonwebtoken';
import { pool } from '../../config/db';
import { AppError } from '../../utils/AppError';
import type { IUser } from './user.interface';
import bcrypt from 'bcrypt';
import env from '../../config/env';

const userCreateIntoDB = async (payload: IUser) => {
    try {
        const { name, email, password, role } = payload;

        // Validation
        if (!name || !email || !password) {
            throw new AppError('Name, email, and password are required', 400);
        }

        const hash = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `
        INSERT INTO users (name,email,password,role) VALUES
        ($1,$2,$3,COALESCE($4, 'attendee')) RETURNING id, name, email, role,created_at,updated_at
        `,
            [name, email, hash, role],
        );

        return result.rows[0];
    } catch (error: any) {
        console.log(error);
        // PostgreSQL unique violation error code
        if (error?.code === '23505') {
            throw new AppError('Email is already registered', 409);
        }

        if (error instanceof AppError) {
            throw error;
        }

        throw new AppError('Failed to create user', 500);
    }
};

const loginUser = async (payload: { email: string; password: string }) => {
    const { email, password } = payload;

    if (!email || !password) {
        throw new AppError('Email and password are required', 400);
    }

    // Find user by email
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
        email,
    ]);

    // Same error message for invalid email
    if (result.rowCount === 0) {
        throw new AppError('Invalid email or password', 401);
    }

    const user = result.rows[0];

    // Compare password
    const matchPassword = await bcrypt.compare(password, user.password);

    // Same error message for invalid password
    if (!matchPassword) {
        throw new AppError('Invalid email or password', 401);
    }

    // JWT payload
    const jwtPayload = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };

    // Generate access token
    const accessToken = jwt.sign(jwtPayload, env.jwt_secret as string, {
        expiresIn: '5m',
    });

    // Generate refresh token
    const refreshToken = jwt.sign(jwtPayload, env.refresh_secret as string, {
        expiresIn: '10d',
    });

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        accessToken,
        refreshToken,
    };
};

export const authService = {
    userCreateIntoDB,
    loginUser,
};

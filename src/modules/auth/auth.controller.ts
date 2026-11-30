import type { Request, Response } from 'express';
import { authService } from './auth.service';
import sendResponse from '../../utils/sendResponse';
import { asyncHandler } from '../../utils/asyncHandler';
import env from '../../config/env';

const createUser = asyncHandler(async (req: Request, res: Response) => {
    const response = await authService.userCreateIntoDB(req.body);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: 'User registered successfully',
        data: response,
    });
});

const loginUser = async (req: Request, res: Response) => {
    const result = await authService.loginUser(req.body);

    const { refreshToken, ...response } = result;

    res.cookie('refreshToken', refreshToken, {
        secure: env.node_env === 'production',
        httpOnly: true,
        sameSite: env.node_env === 'production' ? 'none' : 'lax',
        maxAge: 10 * 24 * 60 * 60 * 1000,
        path: '/',
    });
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'Login successful',
        data: {
            token: response.accessToken,
            user: response.user,
        },
    });
};

export const authCtroller = {
    createUser,
    loginUser,
};

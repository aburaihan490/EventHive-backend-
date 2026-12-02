import type { IUser } from './user.interface';
declare const userCreateIntoDB: (payload: IUser) => Promise<any>;
declare const loginUser: (payload: {
    email: string;
    password: string;
}) => Promise<{
    user: {
        id: any;
        name: any;
        email: any;
        role: any;
    };
    accessToken: string;
    refreshToken: string;
}>;
export declare const authService: {
    userCreateIntoDB: typeof userCreateIntoDB;
    loginUser: typeof loginUser;
};
export {};
//# sourceMappingURL=auth.service.d.ts.map
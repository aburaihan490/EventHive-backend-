import type { Request, Response } from 'express';
declare const loginUser: (req: Request, res: Response) => Promise<void>;
export declare const authCtroller: {
    createUser: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    loginUser: typeof loginUser;
};
export {};
//# sourceMappingURL=auth.controller.d.ts.map
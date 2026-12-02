import express from 'express';
import { authCtroller } from './auth.controller';
const authRouter = express.Router();
authRouter.post('/signup', authCtroller.createUser);
authRouter.post('/login', authCtroller.loginUser);
export default authRouter;
//# sourceMappingURL=auth.route.js.map
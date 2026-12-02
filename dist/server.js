import app from './app';
import { connetDB } from './config/db';
import env from './config/env';
const conneciton = async () => {
    await connetDB();
    app.listen(env.port, () => {
        console.log(`Server is running at http://localhost:${env.port}`);
    });
};
conneciton();
//# sourceMappingURL=server.js.map
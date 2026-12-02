import dotenv from 'dotenv';
import path from 'path';
dotenv.config({
    path: path.join(process.cwd(), '.env'),
});
function get_env(name) {
    const value = process.env[name];
    if (!value) {
        console.log(`Missing env variable: ${name}`);
    }
    return value;
}
const env = {
    port: get_env('PORT'),
    database_url: get_env('DATABASE_URL'),
    database_url_pooled: get_env('DATABASE_URL_POOLED'),
    jwt_secret: get_env('JWT_SECRET'),
    refresh_secret: get_env('JWT_REFRESH_SECRET'),
    node_env: get_env('NODE_ENV'),
};
export default env;
//# sourceMappingURL=env.js.map
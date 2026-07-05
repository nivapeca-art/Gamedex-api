import pg from "pg"; //Para que node se pueda comunicar con postgradeSQL
import dotoenv from "dotenv";

dotoenv.config();

const {Pool} = pg; //Pool es un administrador de conexiones
const conexion = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

export default conexion;
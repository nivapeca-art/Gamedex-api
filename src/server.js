import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const puerto = process.env.PORT || 3000;

app.listen(puerto, () => {
    console.log(`Servidor ejecutándose en puerto ${puerto}`);
});
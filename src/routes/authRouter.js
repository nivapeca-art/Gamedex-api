//Recibe la petición y decide qué hacer

import { Router } from "express";
import { register,login } from "../controllers/authController.js";
import { validar } from "../middleware/validate.js";
import { registerShema,loginShema } from "../shemas/authShema.js"; //falta login shema

const router = Router();
router.post("/register", validar(registerShema),register);
router.post("/login", validar(loginShema),login);
export default router;
import { Router } from "express";
import { validar } from "../middleware/validate.js";
import { actualizarGame, crearGame, eliminarGame, getAllGame, getGameById } from "../controllers/gameController.js";
import { gameShema } from "../shemas/gameShema.js";
import auth from "../middleware/auth.js";

const router = Router();
router.get("/", getAllGame);
router.get("/:id",getGameById);
router.post("/", auth,validar(gameShema),crearGame);
router.put("/:id",auth,validar(gameShema),actualizarGame);
router.delete("/:id",auth,eliminarGame);
export default router;
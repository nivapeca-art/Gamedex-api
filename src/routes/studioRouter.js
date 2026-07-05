import { Router } from "express";
import { getAllStudios, getStudioById,crearStudio,actualizarStudio, eliminarStudio } from "../controllers/studioController.js";
import { getGamesByStudio } from "../controllers/gameController.js";
import { studioShema } from "../shemas/studioShema.js";
import { validar } from "../middleware/validate.js";
import auth from "../middleware/auth.js";

const router = Router();
router.get ("/", getAllStudios);
router.get ("/:id", getStudioById);
router.get("/:id/games", getGamesByStudio);
router.post ("/", auth,validar(studioShema), crearStudio);
router.put("/:id", auth,validar(studioShema),actualizarStudio);
router.delete("/:id", auth,eliminarStudio);
export default router;
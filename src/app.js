import express from "express";
import cors from "cors";

import authRouter from "./routes/authRouter.js";
import gameRouter from "./routes/gameRouter.js";
import studioRouter from "./routes/studioRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/studios", studioRouter);
app.use("/api/games", gameRouter);
app.use(errorHandler);

export default app;
import express from "express";
import cors from "cors";
import professoresRoutes from "./routes/professoresRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/professores", professoresRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
import "dotenv/config";
import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import mangaRoutes from "./routes/mangas.js";
import favoritoRoutes from "./routes/favoritos.js";

const app = express();

app.use(cors());
app.use(express.json());

// requisição sem corpo: garante um objeto vazio em vez de undefined
app.use((req, _res, next) => {
  req.body ??= {};
  next();
});

app.get("/", (req, res) => {
  res.json({ mensagem: "API de mangás funcionando" });
});

app.use("/auth", authRoutes);
app.use("/mangas", mangaRoutes);
app.use("/favoritos", favoritoRoutes);

// rota que não existe
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada" });
});

// qualquer erro que escapar das rotas
app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON inválido" });
  }
  console.error(err);
  res.status(500).json({ erro: "Erro interno do servidor" });
});

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
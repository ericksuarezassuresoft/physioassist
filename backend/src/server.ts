import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import chatRoutes from "./routes/chat.routes";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "PhysioAssist AI",
  });
});

app.use(chatRoutes);

app.listen(port, () => {
  console.log(`PhysioAssist backend listening on port ${port}`);
});

import dotenv from "dotenv";
import { indexDocuments } from "../ai/rag/indexDocuments";

dotenv.config();

indexDocuments()
  .then(() => {
    console.log("Documents indexed successfully.");
  })
  .catch((error) => {
    console.error("Indexing failed:", error);
    process.exit(1);
  });

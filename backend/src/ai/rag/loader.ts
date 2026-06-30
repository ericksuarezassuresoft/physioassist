import fs from "fs/promises";
import path from "path";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { Document } from "@langchain/core/documents";

const DEFAULT_RAG_DATA_PATH = path.resolve(process.cwd(), "../rag-data");

export async function loadPDFs(
  dataPath: string = process.env.RAG_DATA_PATH ?? DEFAULT_RAG_DATA_PATH
): Promise<Document[]> {
  const entries = await fs.readdir(dataPath);
  const pdfFiles = entries.filter((file) => file.toLowerCase().endsWith(".pdf"));

  const documents: Document[] = [];

  for (const file of pdfFiles) {
    const filePath = path.join(dataPath, file);
    const loader = new PDFLoader(filePath);
    const docs = await loader.load();
    documents.push(...docs);
  }

  return documents;
}

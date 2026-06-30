import { Chroma } from "@langchain/community/vectorstores/chroma";
import { OpenAIEmbeddings } from "@langchain/openai";

const COLLECTION_NAME = "physioassist";

function getChromaUrl(): string {
  return process.env.CHROMA_URL ?? "http://localhost:8000";
}

export async function getVectorStore(
  embeddings: OpenAIEmbeddings
): Promise<Chroma> {
  return new Chroma(embeddings, {
    collectionName: COLLECTION_NAME,
    url: getChromaUrl(),
  });
}

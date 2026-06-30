import { BaseRetriever } from "@langchain/core/retrievers";
import { createEmbeddings } from "./embeddings";
import { getVectorStore } from "./vectorStore";

const TOP_K = 4;

export async function createRetriever(): Promise<BaseRetriever> {
  const embeddings = createEmbeddings();
  const vectorStore = await getVectorStore(embeddings);

  return vectorStore.asRetriever({ k: TOP_K });
}

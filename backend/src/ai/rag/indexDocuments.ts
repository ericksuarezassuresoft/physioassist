import { loadPDFs } from "./loader";
import { splitDocuments } from "./splitter";
import { createEmbeddings } from "./embeddings";
import { getVectorStore } from "./vectorStore";

export async function indexDocuments(): Promise<void> {
  const documents = await loadPDFs();
  const chunks = await splitDocuments(documents);
  const embeddings = createEmbeddings();
  const vectorStore = await getVectorStore(embeddings);

  await vectorStore.addDocuments(chunks);
}

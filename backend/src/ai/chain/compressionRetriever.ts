import { ContextualCompressionRetriever } from "langchain/retrievers/contextual_compression";
import { LLMChainExtractor } from "langchain/retrievers/document_compressors/chain_extract";
import { ChatOpenAI } from "@langchain/openai";
import { createRetriever } from "../rag/retriever";

function createChatModel(): ChatOpenAI {
  return new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature: 0.2,
    openAIApiKey: process.env.OPENAI_API_KEY,
  });
}

export async function createCompressionRetriever(): Promise<ContextualCompressionRetriever> {
  const baseRetriever = await createRetriever();
  const llm = createChatModel();
  const compressor = LLMChainExtractor.fromLLM(llm);

  return new ContextualCompressionRetriever({
    baseCompressor: compressor,
    baseRetriever,
  });
}

import { OpenAIEmbeddings } from "@langchain/openai";

export function createEmbeddings(): OpenAIEmbeddings {
  return new OpenAIEmbeddings({
    model: "text-embedding-3-small",
    openAIApiKey: process.env.OPENAI_API_KEY,
  });
}

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableLambda, RunnableSequence } from "@langchain/core/runnables";
import { ChatOpenAI } from "@langchain/openai";
import { formatDocumentsAsString } from "langchain/util/document";
import { createCompressionRetriever } from "./compressionRetriever";
import { outputParser, RagOutput } from "./outputParser";
import { SYSTEM_PROMPT } from "./systemPrompt";

function createChatModel(): ChatOpenAI {
  return new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature: 0.2,
    openAIApiKey: process.env.OPENAI_API_KEY,
  });
}

type ChainInput = { question: string };

async function buildRagChain() {
  const compressionRetriever = await createCompressionRetriever();
  const llm = createChatModel();

  const prompt = await ChatPromptTemplate.fromMessages([
    ["system", SYSTEM_PROMPT],
    [
      "human",
      "Retrieved context:\n{context}\n\nQuestion: {question}\n\n{format_instructions}",
    ],
  ]).partial({
    format_instructions: outputParser.getFormatInstructions(),
  });

  const retrieveContext = RunnableLambda.from(async (input: ChainInput) => {
    const documents = await compressionRetriever.invoke(input.question);
    return formatDocumentsAsString(documents);
  });

  return RunnableSequence.from([
    {
      context: retrieveContext,
      question: (input: ChainInput) => input.question,
    },
    prompt,
    llm,
    outputParser,
  ]);
}

let chainInstance: Awaited<ReturnType<typeof buildRagChain>> | null = null;

async function getChain() {
  if (!chainInstance) {
    chainInstance = await buildRagChain();
  }
  return chainInstance;
}

export async function askQuestion(question: string): Promise<RagOutput> {
  const chain = await getChain();
  const result = await chain.invoke({ question });
  return result as unknown as RagOutput;
}

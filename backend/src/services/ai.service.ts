import { askQuestion as runRagChain } from "../ai/chain/ragChain";
import { RagOutput } from "../ai/chain/outputParser";

export async function askQuestion(question: string): Promise<RagOutput> {
  return runRagChain(question);
}

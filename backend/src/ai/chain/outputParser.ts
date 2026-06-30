import { StructuredOutputParser } from "@langchain/core/output_parsers";

export interface RagOutput {
  summary: string;
  recommendedExercises: string;
  redFlags: string;
  sources: string;
  confidence: string;
}

export const outputParser = StructuredOutputParser.fromNamesAndDescriptions({
  summary: "Concise answer based solely on retrieved context",
  recommendedExercises:
    "Recommended exercises from context, or 'None' if not applicable",
  redFlags:
    "Red flags or contraindications from context, or 'None' if not applicable",
  sources: "Document names cited from context metadata, comma-separated",
  confidence: "Confidence level: high, medium, or low",
});

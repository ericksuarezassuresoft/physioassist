import { Request, Response } from "express";
import { askQuestion } from "../services/ai.service";

export async function postChat(req: Request, res: Response): Promise<void> {
  const { question } = req.body;

  if (
    question === null ||
    question === undefined ||
    typeof question !== "string" ||
    question.trim() === ""
  ) {
    res.status(400).json({
      error: "Question is required and must be a non-empty string.",
    });
    return;
  }

  try {
    const result = await askQuestion(question.trim());
    res.json(result);
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: "An error occurred while processing your question.",
    });
  }
}

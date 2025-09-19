console.log("Hello via Bun!");
import { generateText } from "ai";
import { google } from "@ai-sdk/google";  // Import the google module from the ai-sdk package 
import { stepCountIs, streamText } from "ai";
import { SYSTEM_PROMPT } from "./prompts";
import { getFileChangesInDirectoryTool } from "./tools";

// Specify the model to use for generating text and a prompt`
const { text } = await generateText({
  model: google("models/gemini-2.5-flash"),   
  prompt: "What is an AI agent?", 
});

console.log(text);

const codeReviewAgent = async (prompt: string) => {
  try {
    const MAX_AGENT_STEPS = 10;
    const result = streamText({
      model: google("models/gemini-2.5-flash"),
      prompt,
      system: SYSTEM_PROMPT,
      tools: {
        getFileChangesInDirectoryTool: getFileChangesInDirectoryTool,
      },
      stopWhen: stepCountIs(MAX_AGENT_STEPS),
    });
  
    for await (const chunk of result.textStream) {
      process.stdout.write(chunk);
    }
  } catch (error) {
      console.error("An error occurred during code review:", error);
      // Handle the error appropriately, e.g., return a fallback message
    }
};

await codeReviewAgent(
  "Review the code changes in '../my-agent' directory, make your reviews and suggestions file by file",
);
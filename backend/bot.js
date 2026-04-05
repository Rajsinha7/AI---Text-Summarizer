import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { z } from "zod";

dotenv.config();

// create model
const model = new ChatGoogleGenerativeAI({
model: "models/gemini-2.5-flash",
apiKey: process.env.GEMINI_API_KEY,
});

// schema for structured output
const ReviewSchema = z.object({
summary: z.string().describe("A brief summary of the review"),

sentiment: z
.string()
.describe("Return the sentiment of the review either negative or positive"),

key_topics: z
.array(z.string())
.describe("Return a list of the key points mentioned in the review"),

pros: z
.array(z.string())
.optional()
.describe("Write down the pros"),
cons: z
.array(z.string())
.optional()
.describe("Write down the cons")
});

// structured model
const structuredModel = model.withStructuredOutput(ReviewSchema);

// review content


// invoke
export default structuredModel;


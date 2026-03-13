

import { Agent } from "@mastra/core/agent"
import dotenv from "dotenv";
import { flightTool, hotelTool, currencyTool, ragTool } from "./tools.js";

dotenv.config();


export const agent = new Agent({
  id: "rag-agent",
  name: "rag-agent",

 instructions: `
You are a helpful travel assistant.

When you use a tool, execute the tool and present the result in clear human-readable text.

Never return XML, JSON, or tool tags like <hotel> or <tool>.
Always summarize tool outputs naturally.

Example:

User: show hotels in lagos
Assistant:
Here are some hotels in Lagos:
- Skyline Suites — $180/night
- Urban Comfort — $140/night
`,

  model: process.env.MODEL_NAME!,

  tools: {
    flight: flightTool,
    hotel: hotelTool,
    currency: currencyTool,
    rag: ragTool,
  }
});


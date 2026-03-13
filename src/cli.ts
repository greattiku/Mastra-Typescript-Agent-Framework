

import readline from "readline";
import { agent } from "./agent.js";
import { saveMessage, getMemory } from "./memory.js";

// Graceful Ctrl+C exit
process.on("SIGINT", () => {
  console.log("\nGoodbye!");
  process.exit(0);
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🤖 Mastra CLI Agent");
console.log("Type 'exit' to quit\n");

// Convert stored memory to Mastra message format
function buildContext() {
  return getMemory().map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));
}

async function ask() {
  rl.question("You: ", async (input) => {

    if (input.toLowerCase() === "exit") {
      rl.close();
      process.exit(0);
    }

    try {

      // Save user message
      saveMessage("user", input);

      const messages = [
  ...buildContext(),
  { role: "user" as const, content: input }
];

const result = await agent.stream(messages as any);

process.stdout.write("Agent: ");

for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}

console.log();

const finalText = await result.text;
saveMessage("assistant", finalText ?? "");
    } catch (err) {
      console.error("❌ Error:", err);
    }

    ask();
  });
}

ask();
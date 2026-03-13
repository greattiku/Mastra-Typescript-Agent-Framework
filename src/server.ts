

import { Mastra } from "@mastra/core";
import { createServer } from "http";
import { agent } from "./agent.js";
import { workspace } from "./workspace.js";

await workspace.init();
export const mastra = new Mastra({
  workspace,
  agents: {
    agent
  }
});

const server = createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/agent/rag-agent/run") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", async () => {
      try {
        const { input } = JSON.parse(body);

        // Run Mastra agent
        const result = await agent.generate([
  {
    role: "user",
    content: input
  }
]);

        const output = result.text;

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ output }));

      } catch (err) {
        console.error(err);
        res.writeHead(500);
        res.end(JSON.stringify({ error: "Agent error" }));
      }
    });

  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(5000, () => {
  console.log("🚀 Mastra server running on http://localhost:5000");
});




import { Tool } from "@mastra/core/tools";
import { searchDocs } from "./rag.js";

// Flight
export const flightTool: Tool<{ fromCity: string; toCity: string }, string> = {
  id: "flight",
  description: "Get flight duration and price. Explain in human language",
  execute: async ({ fromCity, toCity }) => {
    return `Flight from ${fromCity} to ${toCity}: duration 5.5 hours, price $620`;
  },
};


// Hotel
export const hotelTool: Tool<{ city: string }, string> = {
  id: "hotel",
  description: "Get hotels and prices",
  execute: async ({ city }) => {
    if (!city) return "Please provide a city name!";

    return `Hotels in ${city}:
- Skyline Suites — $180/night
- Urban Comfort — $140/night`;
  },
};

// Currency
export const currencyTool: Tool<{ amount: number; from: string; to: string }, string> = {
  id: "currency",
  description: "Convert currencies",
  execute: async ({ amount, from, to }) => {
    const rates: Record<string, number> = { "USD->NGN": 1400 };
    const rate = rates[`${from}->${to}`] ?? 1;
    return `${amount} ${from} = ${amount * rate} ${to}`;
  },
};

// RAG
export const ragTool: Tool<{ question: string }, string> = {
  id: "rag",
  description: "Query internal knowledge base",
  execute: async ({ question }) => {
    const docs = searchDocs(question);

    if (!docs.length) {
      return "No relevant information found.";
    }

    return docs.join("\n\n");
  }
};



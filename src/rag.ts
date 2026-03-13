

import fs from "fs";
import path from "path";

const DATA_DIR = "data";

let documents: string[] = [];

export function loadDocuments() {
  if (!fs.existsSync(DATA_DIR)) return;

  const files = fs.readdirSync(DATA_DIR);

  documents = files.map(file =>
    fs.readFileSync(path.join(DATA_DIR, file), "utf8")
  );
}

export function searchDocs(query: string) {
  if (documents.length === 0) return [];

  return documents
    .filter(doc => doc.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 4);
}


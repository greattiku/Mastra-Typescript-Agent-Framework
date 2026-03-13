


const memory: { role: string; content: string }[] = [];

export function saveMessage(role: string, content: string) {
  memory.push({ role, content });
}

export function getMemory() {
  return memory;
}
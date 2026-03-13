 import { Workspace ,LocalFilesystem } from "@mastra/core/workspace";

import { agent } from "./agent.js";


export const workspace = new Workspace({
  filesystem: new LocalFilesystem({
    basePath: "./workspace"
  })
});


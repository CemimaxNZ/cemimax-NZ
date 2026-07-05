import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { structure } from "./sanity/deskStructure";
import { dataset, projectId, studioTitle } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "cemimax-studio",
  title: studioTitle,
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure
    })
  ],
  schema: {
    types: schemaTypes
  }
});

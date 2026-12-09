"use client";

/*
  Sanity Studio, served by this site at /studio.
  Editors sign in with their Sanity account (invite them at sanity.io/manage).
*/
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "default",
  title: "Vetted MD CMS",
  basePath: "/studio",
  projectId: projectId || "missing",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("pageCopy").title("Page text"),
            S.divider(),
            S.documentTypeListItem("post").title("Blog posts"),
            S.documentTypeListItem("category").title("Blog categories"),
            S.divider(),
            S.documentTypeListItem("badge").title("Badges"),
            S.documentTypeListItem("productReview").title("Product reviews"),
            S.documentTypeListItem("person").title("People & reviewers"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});

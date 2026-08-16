import { ApiType, shopifyApiProject } from "@shopify/api-codegen-preset";

export default {
  schema: "https://shopify.dev/storefront-graphql-direct-proxy",
  documents: [
    "./src/**/*.{ts,tsx}", 
    "!./node_modules/**"
  ],
  projects: {
    default: shopifyApiProject({
      apiType: ApiType.Storefront,
      apiVersion: "2026-04",
      outputDir: "./src/types",
    }),
  },
};

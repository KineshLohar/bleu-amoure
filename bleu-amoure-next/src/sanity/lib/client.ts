import {
    createClient,
  } from "next-sanity";
  
  const projectId =
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  
  const dataset =
    process.env.NEXT_PUBLIC_SANITY_DATASET;
  
  if (!projectId || !dataset) {
    throw new Error(
      "Missing Sanity configuration",
    );
  }
  
  export const sanityClient =
    createClient({
      projectId,
      dataset,
      apiVersion:
        process.env.SANITY_API_VERSION ??
        "2026-08-24",
      useCdn: true,
    });
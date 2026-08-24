import {
    createImageUrlBuilder,
    SanityImageSource,
  } from "@sanity/image-url";
  
  
  const projectId =
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  
  const dataset =
    process.env.NEXT_PUBLIC_SANITY_DATASET;
  
  if (!projectId || !dataset) {
    throw new Error(
      "Missing Sanity configuration",
    );
  }
  
  const builder =
    createImageUrlBuilder({
      projectId,
      dataset,
    });
  
  export function urlFor(
    source: SanityImageSource,
  ) {
    return builder.image(source);
  }
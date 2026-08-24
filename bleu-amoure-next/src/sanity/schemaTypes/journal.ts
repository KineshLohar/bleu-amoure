import {
    defineField,
    defineType,
  } from "sanity";
  
  export const journal = defineType({
    name: "journal",
    title: "Journal",
    type: "document",
    fields: [
      defineField({
        name: "title",
        title: "Title",
        type: "string",
        validation: (rule) =>
          rule.required().max(160),
      }),
      defineField({
        name: "slug",
        title: "Slug",
        type: "slug",
        options: {
          source: "title",
          maxLength: 160,
        },
        validation: (rule) =>
          rule.required(),
      }),
      defineField({
        name: "excerpt",
        title: "Excerpt",
        type: "text",
        rows: 4,
        validation: (rule) =>
          rule.required().max(400),
      }),
      defineField({
        name: "coverImage",
        title: "Cover Image",
        type: "image",
        options: {
          hotspot: true,
        },
        fields: [
          defineField({
            name: "alt",
            title: "Alt text",
            type: "string",
            validation: (rule) =>
              rule.max(180),
          }),
        ],
      }),
      defineField({
        name: "author",
        title: "Author",
        type: "string",
      }),
      defineField({
        name: "publishedAt",
        title: "Published At",
        type: "datetime",
        validation: (rule) =>
          rule.required(),
      }),
      defineField({
        name: "body",
        title: "Body",
        type: "blockContent",
        validation: (rule) =>
          rule.required().min(1),
      }),
    ],
    preview: {
      select: {
        title: "title",
        media: "coverImage",
        publishedAt: "publishedAt",
      },
      prepare({
        title,
        media,
        publishedAt,
      }) {
        return {
          title,
          media,
          subtitle: publishedAt
            ? new Date(
                publishedAt,
              ).toLocaleDateString()
            : "Unpublished",
        };
      },
    },
  });
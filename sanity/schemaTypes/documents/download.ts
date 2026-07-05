import { defineField, defineType } from "sanity";

export const downloadType = defineType({
  name: "download",
  title: "Download",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title"
      }
    }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "description", title: "Description", type: "richText" }),
    defineField({
      name: "file",
      title: "File",
      type: "file",
      options: {
        accept: ".pdf"
      }
    }),
    defineField({
      name: "relatedProduct",
      title: "Related product",
      type: "reference",
      to: [{ type: "product" }]
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" })
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category"
    }
  }
});

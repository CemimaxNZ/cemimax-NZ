import { defineArrayMember, defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Product name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title"
      }
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "productCategory" }],
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "image",
      title: "Product image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })]
    }),
    defineField({ name: "shortDescription", title: "Short description", type: "richText" }),
    defineField({ name: "applicationUse", title: "Application use", type: "richText" }),
    defineField({ name: "specifications", title: "Specifications", type: "richText" }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({
      name: "downloads",
      title: "Downloadable PDFs",
      type: "array",
      of: [defineArrayMember({ type: "downloadItem" })]
    }),
    defineField({ name: "sortOrder", title: "Sort order", type: "number", initialValue: 0 })
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category.title",
      media: "image"
    }
  }
});

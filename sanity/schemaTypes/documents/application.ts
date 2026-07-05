import { defineArrayMember, defineField, defineType } from "sanity";

export const applicationType = defineType({
  name: "application",
  title: "Application",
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
    defineField({
      name: "iconKey",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "House", value: "House" },
          { title: "Building", value: "Building2" },
          { title: "Factory", value: "Factory" },
          { title: "Hammer", value: "Hammer" }
        ]
      },
      initialValue: "Building2"
    }),
    defineField({ name: "description", title: "Description", type: "richText" }),
    defineField({
      name: "details",
      title: "Details",
      type: "array",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({ name: "sortOrder", title: "Sort order", type: "number", initialValue: 0 })
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "iconKey"
    }
  }
});

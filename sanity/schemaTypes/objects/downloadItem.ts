import { defineField, defineType } from "sanity";

export const downloadItemType = defineType({
  name: "downloadItem",
  title: "Download item",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "file",
      title: "File",
      type: "file",
      options: {
        accept: ".pdf"
      }
    }),
    defineField({
      name: "externalUrl",
      title: "External URL",
      type: "url"
    })
  ],
  preview: {
    select: {
      title: "label",
      subtitle: "externalUrl"
    }
  }
});

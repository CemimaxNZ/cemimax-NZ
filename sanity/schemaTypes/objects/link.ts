import { defineField, defineType } from "sanity";

export const linkType = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "href",
      title: "URL or path",
      description:
        "Use internal paths like /contact or full URLs like https://example.com.",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "style",
      title: "Button style",
      type: "string",
      initialValue: "primary",
      options: {
        list: [
          { title: "Primary", value: "primary" },
          { title: "Secondary", value: "secondary" },
          { title: "Accent", value: "accent" }
        ],
        layout: "radio"
      }
    }),
    defineField({
      name: "openInNewTab",
      title: "Open in new tab",
      type: "boolean",
      initialValue: false
    })
  ],
  preview: {
    select: {
      title: "label",
      subtitle: "href"
    }
  }
});

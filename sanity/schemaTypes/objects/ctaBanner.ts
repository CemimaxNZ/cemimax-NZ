import { defineField, defineType } from "sanity";

export const ctaBannerType = defineType({
  name: "ctaBanner",
  title: "CTA banner",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string"
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "richText"
    }),
    defineField({
      name: "primaryCta",
      title: "Primary button",
      type: "link"
    }),
    defineField({
      name: "secondaryCta",
      title: "Secondary button",
      type: "link"
    })
  ]
});

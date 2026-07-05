import { defineField, defineType } from "sanity";

export const featureCardType = defineType({
  name: "featureCard",
  title: "Feature card",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "richText"
    }),
    defineField({
      name: "iconKey",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "Clock", value: "clock" },
          { title: "Shield", value: "shield" },
          { title: "Bolt", value: "bolt" },
          { title: "Layers", value: "layers" },
          { title: "Check", value: "check" },
          { title: "Hammer", value: "hammer" },
          { title: "Building", value: "building" },
          { title: "Factory", value: "factory" },
          { title: "Arrow", value: "arrow" }
        ]
      },
      initialValue: "check"
    })
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "iconKey"
    }
  }
});

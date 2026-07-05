import { defineField, defineType } from "sanity";

export const downloadsPageType = defineType({
  name: "downloadsPage",
  title: "Downloads page",
  type: "document",
  fields: [
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "richText" })
  ],
  preview: {
    prepare() {
      return {
        title: "Downloads page"
      };
    }
  }
});

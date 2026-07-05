import { defineField, defineType } from "sanity";

export const applicationsPageType = defineType({
  name: "applicationsPage",
  title: "Applications page",
  type: "document",
  fields: [
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "richText" }),
    defineField({ name: "ctaBanner", title: "CTA banner", type: "ctaBanner" })
  ],
  preview: {
    prepare() {
      return {
        title: "Applications page"
      };
    }
  }
});

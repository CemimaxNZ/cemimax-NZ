import { defineField, defineType } from "sanity";

export const productsPageType = defineType({
  name: "productsPage",
  title: "Products page",
  type: "document",
  fields: [
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "richText" }),
    defineField({ name: "categoriesIntroTitle", title: "Categories intro title", type: "string" }),
    defineField({ name: "categoriesIntroDescription", title: "Categories intro description", type: "richText" }),
    defineField({ name: "ctaBanner", title: "CTA banner", type: "ctaBanner" })
  ],
  preview: {
    prepare() {
      return {
        title: "Products page"
      };
    }
  }
});

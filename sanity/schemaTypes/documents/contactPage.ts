import { defineField, defineType } from "sanity";

export const contactPageType = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "richText" }),
    defineField({ name: "sidebarTitle", title: "Sidebar title", type: "string" }),
    defineField({ name: "sidebarNoteTitle", title: "Sidebar note title", type: "string" }),
    defineField({ name: "sidebarNoteDescription", title: "Sidebar note description", type: "richText" })
  ],
  preview: {
    prepare() {
      return {
        title: "Contact page"
      };
    }
  }
});

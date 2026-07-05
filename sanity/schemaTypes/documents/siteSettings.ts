import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "companyName", title: "Company name", type: "string" }),
    defineField({ name: "shortName", title: "Short name", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({
      name: "logo",
      title: "Logo",
      description: "Upload the official Cemimax logo used in the site header and footer.",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })]
    }),
    defineField({ name: "companyDescription", title: "Company description", type: "richText" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "string" }),
    defineField({ name: "address", title: "Address", type: "richText" }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [defineArrayMember({ type: "socialLink" })]
    }),
    defineField({ name: "seo", title: "Default SEO", type: "seo" })
  ],
  preview: {
    prepare() {
      return {
        title: "Site settings"
      };
    }
  }
});

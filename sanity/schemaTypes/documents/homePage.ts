import { defineArrayMember, defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "eyebrow", title: "Hero eyebrow", type: "string" }),
    defineField({ name: "heroTitle", title: "Hero title", type: "string" }),
    defineField({ name: "heroSubtitle", title: "Hero subtitle", type: "richText" }),
    defineField({
      name: "heroBackgroundImage",
      title: "Hero background image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })]
    }),
    defineField({
      name: "heroVisual",
      title: "Hero visual image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })]
    }),
    defineField({
      name: "heroCtas",
      title: "Hero buttons",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(2)
    }),
    defineField({
      name: "benefits",
      title: "Benefits",
      type: "array",
      of: [defineArrayMember({ type: "featureCard" })]
    }),
    defineField({ name: "whyTitle", title: "Why title", type: "string" }),
    defineField({ name: "whyDescription", title: "Why description", type: "richText" }),
    defineField({
      name: "whyItems",
      title: "Why cards",
      type: "array",
      of: [defineArrayMember({ type: "featureCard" })]
    }),
    defineField({ name: "categoriesTitle", title: "Categories title", type: "string" }),
    defineField({ name: "categoriesDescription", title: "Categories description", type: "richText" }),
    defineField({ name: "applicationsTitle", title: "Applications title", type: "string" }),
    defineField({ name: "applicationsDescription", title: "Applications description", type: "richText" }),
    defineField({ name: "projectsTitle", title: "Projects title", type: "string" }),
    defineField({ name: "projectsDescription", title: "Projects description", type: "richText" }),
    defineField({
      name: "supportItems",
      title: "Support highlight items",
      type: "array",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({ name: "ctaBanner", title: "Bottom CTA banner", type: "ctaBanner" }),
    defineField({
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [defineArrayMember({ type: "testimonial" })]
    })
  ],
  preview: {
    prepare() {
      return {
        title: "Homepage"
      };
    }
  }
});

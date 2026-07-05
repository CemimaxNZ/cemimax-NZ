import type { StructureResolver } from "sanity/structure";
import {
  BookOpen,
  Boxes,
  Building2,
  Download,
  FileText,
  FolderKanban,
  Home,
  Mail,
  Package,
  Settings
} from "lucide-react";

const singletonTypes = new Set([
  "siteSettings",
  "homePage",
  "productsPage",
  "applicationsPage",
  "projectsPage",
  "blogPage",
  "downloadsPage",
  "contactPage"
]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Cemimax content")
    .items([
      S.listItem()
        .title("Site settings")
        .icon(Settings)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.listItem()
        .title("Homepage")
        .icon(Home)
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.divider(),
      S.listItem()
        .title("Products page")
        .icon(Boxes)
        .child(S.document().schemaType("productsPage").documentId("productsPage")),
      S.listItem()
        .title("Applications page")
        .icon(Building2)
        .child(S.document().schemaType("applicationsPage").documentId("applicationsPage")),
      S.listItem()
        .title("Projects page")
        .icon(FolderKanban)
        .child(S.document().schemaType("projectsPage").documentId("projectsPage")),
      S.listItem()
        .title("Blog page")
        .icon(BookOpen)
        .child(S.document().schemaType("blogPage").documentId("blogPage")),
      S.listItem()
        .title("Downloads page")
        .icon(Download)
        .child(S.document().schemaType("downloadsPage").documentId("downloadsPage")),
      S.listItem()
        .title("Contact page")
        .icon(Mail)
        .child(S.document().schemaType("contactPage").documentId("contactPage")),
      S.divider(),
      S.listItem()
        .title("Product categories")
        .icon(Package)
        .child(S.documentTypeList("productCategory").title("Product categories")),
      S.listItem()
        .title("Products")
        .icon(Package)
        .child(S.documentTypeList("product").title("Products")),
      S.listItem()
        .title("Applications")
        .icon(Building2)
        .child(S.documentTypeList("application").title("Applications")),
      S.listItem()
        .title("Projects")
        .icon(FolderKanban)
        .child(S.documentTypeList("project").title("Projects")),
      S.listItem()
        .title("Blog posts")
        .icon(FileText)
        .child(S.documentTypeList("post").title("Blog posts")),
      S.listItem()
        .title("Downloads")
        .icon(Download)
        .child(S.documentTypeList("download").title("Downloads")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !singletonTypes.has(listItem.getId() || "")
      )
    ]);

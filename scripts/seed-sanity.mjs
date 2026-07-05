import fs from "node:fs";
import { promises as fsp } from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

import { createClient } from "@sanity/client";
import ts from "typescript";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-07-03";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  console.error(
    "Missing Sanity environment variables. Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_WRITE_TOKEN before running the seed script."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false
});

const workspaceRoot = process.cwd();
const contentPath = path.join(workspaceRoot, "content", "site-content.json");
const content = JSON.parse(await fsp.readFile(contentPath, "utf8"));

async function importTsModule(modulePath) {
  const source = await fsp.readFile(modulePath, "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2020
    },
    fileName: modulePath
  }).outputText;

  const tempDir = await fsp.mkdtemp(path.join(os.tmpdir(), "cemimax-sanity-seed-"));
  const tempFile = path.join(tempDir, `${path.basename(modulePath, ".ts")}.mjs`);
  await fsp.writeFile(tempFile, transpiled, "utf8");
  const imported = await import(`${pathToFileURL(tempFile).href}?v=${Date.now()}`);
  await fsp.rm(tempDir, { recursive: true, force: true });
  return imported;
}

const {
  productCatalogBrochurePath,
  productCatalogCategories,
  productCatalogDownloads,
  productCatalogProducts
} = await importTsModule(path.join(workspaceRoot, "content", "product-catalog.ts"));

const imageAssetCache = new Map();
const fileAssetCache = new Map();

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function toPortableText(text) {
  if (!text) {
    return [];
  }

  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => ({
      _type: "block",
      _key: `block-${index}`,
      style: "normal",
      children: [
        {
          _type: "span",
          _key: `span-${index}`,
          text: line,
          marks: []
        }
      ],
      markDefs: []
    }));
}

function publicPathToLocalPath(publicPath) {
  return path.join(workspaceRoot, "public", publicPath.replace(/^\//, ""));
}

async function uploadImage(relativePublicPath, filename) {
  if (!relativePublicPath) {
    return null;
  }

  if (imageAssetCache.has(relativePublicPath)) {
    return imageAssetCache.get(relativePublicPath);
  }

  const localPath = publicPathToLocalPath(relativePublicPath);

  if (!fs.existsSync(localPath)) {
    return null;
  }

  const stream = fs.createReadStream(localPath);
  const asset = await client.assets.upload("image", stream, {
    filename: filename || path.basename(localPath)
  });

  const value = {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id
    }
  };

  imageAssetCache.set(relativePublicPath, value);
  return value;
}

async function uploadFile(relativePublicPath, filename) {
  if (!relativePublicPath) {
    return null;
  }

  if (fileAssetCache.has(relativePublicPath)) {
    return fileAssetCache.get(relativePublicPath);
  }

  const localPath = publicPathToLocalPath(relativePublicPath);

  if (!fs.existsSync(localPath)) {
    return null;
  }

  const stream = fs.createReadStream(localPath);
  const asset = await client.assets.upload("file", stream, {
    filename: filename || path.basename(localPath)
  });

  const value = {
    _type: "file",
    asset: {
      _type: "reference",
      _ref: asset._id
    }
  };

  fileAssetCache.set(relativePublicPath, value);
  return value;
}

async function createDownloadItem(download, index) {
  const item = {
    _key: `download-${index + 1}`,
    _type: "downloadItem",
    label: download.label
  };

  if (download.fileUrl?.startsWith("/")) {
    const file = await uploadFile(download.fileUrl);
    if (file) {
      item.file = file;
      return item;
    }
  }

  if (download.externalUrl) {
    item.externalUrl = download.externalUrl;
  }

  return item;
}

async function createSingletons() {
  const logo = await uploadImage("/brand/cemimax-logo.jpg", "cemimax-logo.jpg");
  const heroVisual = await uploadImage("/hero-flooring-system.svg", "hero-flooring-system.svg");

  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    companyName: content.company.name,
    shortName: content.company.shortName,
    tagline: content.company.tagline,
    logo,
    companyDescription: toPortableText(content.company.description),
    email: content.company.email,
    phone: content.company.phone,
    whatsapp: content.company.whatsapp,
    address: toPortableText(content.company.address),
    socialLinks: [],
    seo: {}
  });

  await client.createOrReplace({
    _id: "homePage",
    _type: "homePage",
    eyebrow: content.home.eyebrow,
    heroTitle: content.home.heroTitle,
    heroSubtitle: toPortableText(content.home.heroDescription),
    heroVisual,
    heroCtas: [
      { _key: "contact", _type: "link", label: "Contact Us", href: "/contact", style: "accent" },
      { _key: "products", _type: "link", label: "View Products", href: "/products", style: "secondary" }
    ],
    benefits: content.home.benefits.map((item, index) => ({
      _key: `benefit-${index}`,
      _type: "featureCard",
      title: item.title,
      body: toPortableText(item.description),
      iconKey: ["clock", "shield", "bolt"][index] || "check"
    })),
    whyTitle: content.home.whyTitle,
    whyDescription: toPortableText(content.home.whyDescription),
    whyItems: content.home.whyItems.map((item, index) => ({
      _key: `why-${index}`,
      _type: "featureCard",
      title: item.title,
      body: toPortableText(item.copy),
      iconKey: ["layers", "check", "hammer"][index] || "check"
    })),
    categoriesTitle: content.home.categoriesTitle,
    categoriesDescription: toPortableText(content.home.categoriesDescription),
    applicationsTitle: content.home.applicationsTitle,
    applicationsDescription: toPortableText(content.home.applicationsDescription),
    projectsTitle: content.home.projectsTitle,
    projectsDescription: toPortableText(content.home.projectsDescription),
    supportItems: content.home.supportItems,
    ctaBanner: {
      _type: "ctaBanner",
      eyebrow: "Need project support?",
      title: content.home.ctaTitle,
      description: toPortableText(content.home.ctaDescription),
      primaryCta: { _type: "link", label: "Contact Us", href: "/contact", style: "accent" },
      secondaryCta: { _type: "link", label: "View Products", href: "/products", style: "secondary" }
    },
    testimonials: []
  });

  await client.createOrReplace({
    _id: "productsPage",
    _type: "productsPage",
    eyebrow: content.productsPage.eyebrow,
    title: content.productsPage.title,
    description: toPortableText(content.productsPage.description),
    categoriesIntroTitle: content.productsPage.categoriesIntroTitle,
    categoriesIntroDescription: toPortableText(content.productsPage.categoriesIntroDescription),
    ctaBanner: {
      _type: "ctaBanner",
      eyebrow: "Need product support?",
      title: content.productsPage.ctaTitle,
      description: toPortableText(content.productsPage.ctaDescription),
      primaryCta: { _type: "link", label: "Contact Us", href: "/contact", style: "accent" },
      secondaryCta: { _type: "link", label: "View Applications", href: "/applications", style: "secondary" }
    }
  });

  await client.createOrReplace({
    _id: "applicationsPage",
    _type: "applicationsPage",
    eyebrow: content.applicationsPage.eyebrow,
    title: content.applicationsPage.title,
    description: toPortableText(content.applicationsPage.description),
    ctaBanner: {
      _type: "ctaBanner",
      eyebrow: "Need project support?",
      title: content.applicationsPage.ctaTitle,
      description: toPortableText(content.applicationsPage.ctaDescription),
      primaryCta: { _type: "link", label: "Contact Us", href: "/contact", style: "accent" },
      secondaryCta: { _type: "link", label: "View Products", href: "/products", style: "secondary" }
    }
  });

  await client.createOrReplace({
    _id: "projectsPage",
    _type: "projectsPage",
    eyebrow: content.projectsPage.eyebrow,
    title: content.projectsPage.title,
    description: toPortableText(content.projectsPage.description),
    ctaBanner: {
      _type: "ctaBanner",
      eyebrow: "Need project support?",
      title: content.projectsPage.ctaTitle,
      description: toPortableText(content.projectsPage.ctaDescription),
      primaryCta: { _type: "link", label: "Contact Us", href: "/contact", style: "accent" },
      secondaryCta: { _type: "link", label: "View Products", href: "/products", style: "secondary" }
    }
  });

  await client.createOrReplace({
    _id: "blogPage",
    _type: "blogPage",
    eyebrow: content.blogPage.eyebrow,
    title: content.blogPage.title,
    description: toPortableText(content.blogPage.description)
  });

  await client.createOrReplace({
    _id: "downloadsPage",
    _type: "downloadsPage",
    eyebrow: "Downloads",
    title: "Technical data sheets, BPIR files, and brochure downloads",
    description: toPortableText(
      "Editors can manage brochures, TDS, BPIR files, and other technical support documents here for the New Zealand market."
    )
  });

  await client.createOrReplace({
    _id: "contactPage",
    _type: "contactPage",
    eyebrow: content.contactPage.eyebrow,
    title: content.contactPage.title,
    description: toPortableText(content.contactPage.description),
    sidebarTitle: content.contactPage.sidebarTitle,
    sidebarNoteTitle: content.contactPage.sidebarNoteTitle,
    sidebarNoteDescription: toPortableText(content.contactPage.sidebarNoteDescription)
  });
}

async function createCategoriesAndProducts() {
  const categoryIdMap = new Map();
  const productIdMap = new Map();

  for (const [index, category] of productCatalogCategories.entries()) {
    const categoryId = `product-category-${slugify(category.title)}`;
    categoryIdMap.set(category.title, categoryId);

    await client.createOrReplace({
      _id: categoryId,
      _type: "productCategory",
      title: category.title,
      slug: { _type: "slug", current: slugify(category.title) },
      description: toPortableText(category.description),
      sortOrder: index
    });
  }

  for (const [index, product] of productCatalogProducts.entries()) {
    const productId = `product-${slugify(product.name)}`;
    productIdMap.set(product.name, productId);

    const image = await uploadImage(product.image, path.basename(product.image));
    const downloads = [];

    for (const [downloadIndex, download] of product.downloads.entries()) {
      downloads.push(await createDownloadItem(download, downloadIndex));
    }

    await client.createOrReplace({
      _id: productId,
      _type: "product",
      title: product.name,
      slug: { _type: "slug", current: slugify(product.name) },
      category: {
        _type: "reference",
        _ref: categoryIdMap.get(product.category)
      },
      image,
      shortDescription: toPortableText(product.description),
      applicationUse: toPortableText(product.application),
      specifications: toPortableText(product.specifications),
      highlights: product.highlights,
      downloads,
      sortOrder: index
    });
  }

  for (const [index, download] of productCatalogDownloads.entries()) {
    const file =
      download.fileUrl?.startsWith("/") ? await uploadFile(download.fileUrl, path.basename(download.fileUrl)) : null;

    await client.createOrReplace({
      _id: `download-${slugify(download.title)}`,
      _type: "download",
      title: download.title,
      slug: { _type: "slug", current: slugify(download.title) },
      category: download.category,
      description: toPortableText(download.description),
      file,
      relatedProduct: download.relatedProductTitle
        ? {
            _type: "reference",
            _ref: productIdMap.get(download.relatedProductTitle)
          }
        : undefined,
      seo: {}
    });
  }

  if (productCatalogBrochurePath) {
    await uploadFile(productCatalogBrochurePath, path.basename(productCatalogBrochurePath));
  }
}

async function createApplications() {
  for (const [index, application] of content.applications.entries()) {
    await client.createOrReplace({
      _id: `application-${index + 1}`,
      _type: "application",
      title: application.title,
      slug: { _type: "slug", current: slugify(application.title) },
      iconKey: application.icon,
      description: toPortableText(application.description),
      details: application.details,
      sortOrder: index
    });
  }
}

async function createProjects() {
  for (const [index, project] of content.projects.entries()) {
    const beforeImage = await uploadImage(project.beforeImage, `${project.name}-before.svg`);
    const afterImage = await uploadImage(project.afterImage, `${project.name}-after.svg`);

    await client.createOrReplace({
      _id: `project-${index + 1}`,
      _type: "project",
      title: project.name,
      slug: { _type: "slug", current: slugify(project.name) },
      location: project.location,
      sector: project.sector,
      problem: toPortableText(project.problem),
      solution: toPortableText(project.solution),
      result: toPortableText(project.result),
      beforeImage,
      afterImage,
      sortOrder: index
    });
  }
}

async function main() {
  console.log("Seeding Sanity content...");
  await createSingletons();
  await createCategoriesAndProducts();
  await createApplications();
  await createProjects();
  console.log("Sanity content seed complete.");
}

await main();

import { applicationType } from "./documents/application";
import { applicationsPageType } from "./documents/applicationsPage";
import { blogPageType } from "./documents/blogPage";
import { contactPageType } from "./documents/contactPage";
import { downloadType } from "./documents/download";
import { downloadsPageType } from "./documents/downloadsPage";
import { homePageType } from "./documents/homePage";
import { postType } from "./documents/post";
import { productType } from "./documents/product";
import { productCategoryType } from "./documents/productCategory";
import { productsPageType } from "./documents/productsPage";
import { projectType } from "./documents/project";
import { projectsPageType } from "./documents/projectsPage";
import { siteSettingsType } from "./documents/siteSettings";
import { ctaBannerType } from "./objects/ctaBanner";
import { downloadItemType } from "./objects/downloadItem";
import { featureCardType } from "./objects/featureCard";
import { linkType } from "./objects/link";
import { richTextType } from "./objects/richText";
import { seoType } from "./objects/seo";
import { socialLinkType } from "./objects/socialLink";
import { testimonialType } from "./objects/testimonial";

export const schemaTypes = [
  seoType,
  richTextType,
  linkType,
  featureCardType,
  ctaBannerType,
  socialLinkType,
  downloadItemType,
  testimonialType,
  siteSettingsType,
  homePageType,
  productsPageType,
  applicationsPageType,
  projectsPageType,
  blogPageType,
  downloadsPageType,
  contactPageType,
  productCategoryType,
  productType,
  applicationType,
  projectType,
  postType,
  downloadType
];

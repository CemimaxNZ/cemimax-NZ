export type ProductCategory = "Self-leveling compounds" | "Floor repair mortars" | "Primers & bonding agents";

export type Product = {
  name: string;
  category: ProductCategory;
  description: string;
  application: string;
  highlights: string[];
};

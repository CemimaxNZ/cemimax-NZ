type ProductDownload = {
  label: string;
  fileUrl: string;
};

type ProductCatalogItem = {
  name: string;
  category: string;
  description: string;
  application: string;
  specifications: string;
  highlights: string[];
  image: string;
  downloads: ProductDownload[];
};

type DownloadCatalogItem = {
  title: string;
  category: string;
  description: string;
  fileUrl: string;
  relatedProductTitle?: string;
};

export const productCatalogBrochurePath = "/downloads/brochures/cemimax-brochure-2026-nz.pdf";

const brochureDownload: ProductDownload = {
  label: "NZ Brochure",
  fileUrl: productCatalogBrochurePath
};

function withBrochure(...downloads: ProductDownload[]) {
  return [...downloads, brochureDownload];
}

export const productCatalogCategories = [
  {
    title: "Leveling Compound",
    description:
      "Self-smoothing and self-leveling compounds covering fast-track prep, direct-stick builds, heavy-traffic overlays, and flexible timber applications."
  },
  {
    title: "Primers & Moisture Retarders",
    description:
      "Surface preparation products that improve adhesion, strengthen substrates, and help manage moisture before floor coverings are installed."
  },
  {
    title: "Adhesive",
    description:
      "High-bond flooring adhesives and hybrid installation systems for resilient finishes, timber flooring, and demanding site conditions."
  },
  {
    title: "Patching Compound",
    description:
      "Rapid patching and repair mortars for filling holes, feathering edges, and correcting localized substrate issues before final finishes."
  },
  {
    title: "Decorative Finishes",
    description:
      "Decorative flooring systems for polished, architectural, and feature surface finishes."
  },
  {
    title: "Tiling",
    description:
      "Tile and wet-area systems including tile adhesives, screed, and waterproofing products for internal and external construction work."
  },
  {
    title: "Others",
    description:
      "Specialty decorative overlays, repair mortars, and grout systems from the New Zealand brochure that support structural and finishing work."
  }
] as const;

export const productCatalogProducts: ProductCatalogItem[] = [
  {
    name: "A300",
    category: "Adhesive",
    description:
      "Very low emission dispersion adhesive for almost all textile coverings, giving reliable interior adhesion across common floor coverings.",
    application:
      "Suitable for textile backings, woven goods, needlepunch carpets, natural fibre carpets, and felt-backed PVC or cushioned vinyl up to 2 mm.",
    specifications:
      "Pack sizes: 5kg and 15kg\nWorking temperature: +5C to +35C\nConsumption: 160-200 g/m2\nOpen time: 5-30 minutes\nSet to traffic: 24-48 hours",
    highlights: [
      "Very high initial tack",
      "Good water resistance",
      "Low VOC",
      "High coverage rate"
    ],
    image: "/products/a300.png",
    downloads: withBrochure()
  },
  {
    name: "A2000",
    category: "Adhesive",
    description:
      "High-strength, solvent-free acrylic dispersion adhesive for resilient floor and wall coverings in interior environments.",
    application:
      "Used for PVC sheet and tile, rubber floor coverings, textile coverings, design floors, linoleum, and acoustic or foam underlay systems.",
    specifications:
      "Pack sizes: 5kg and 15kg\nWorking temperature: +5C to +35C\nCoverage: 3.75m2 per litre\nOpen time: 5-30 minutes\nFinal strength: 5-7 days",
    highlights: [
      "Semi-pressure sensitive",
      "Durable resilient bond",
      "Very high final bond strength",
      "Low VOC"
    ],
    image: "/products/a2000.jpg",
    downloads: withBrochure()
  },
  {
    name: "Ultramax MS",
    category: "Adhesive",
    description:
      "One-component hybrid polymer adhesive sealant combining polyurethane strength with strong weathering resistance and fast curing.",
    application:
      "Designed for timber flooring installation and demanding building or engineering applications where primerless adhesion, moisture barrier performance, and acoustic control are needed.",
    specifications:
      "Working temperature: +5C to +35C\nOpening time: 30-40 minutes\nWorking time: 60 minutes\nWalk on: 6-8 hours\nCoverage: 1.2-1.4m2 per litre",
    highlights: [
      "Built-in moisture barrier",
      "Acoustic properties",
      "Highly flexible",
      "Suitable for underfloor heating"
    ],
    image: "/products/ultramax-ms.png",
    downloads: withBrochure()
  },
  {
    name: "DP70",
    category: "Primers & Moisture Retarders",
    description:
      "Low-emission multi-purpose dispersion primer for interior and exterior use across a wide range of substrate preparation jobs.",
    application:
      "Best on surfaces with well-bonded waterproof adhesive and smoothing compound residues before leveling products are applied.",
    specifications:
      "Pack sizes: 20kg and 5kg\nConsumption: approx. 12m2 per litre\nTouch dry: 15-20 minutes\nDrying time: 4-6 hours",
    highlights: [
      "Ready to use",
      "Excellent bond",
      "Rapid drying",
      "High coverage"
    ],
    image: "/products/dp70.png",
    downloads: withBrochure()
  },
  {
    name: "DP80",
    category: "Primers & Moisture Retarders",
    description:
      "Low-emission film-forming primer with carbon fibre technology for non-absorbent surfaces and refurbishment work.",
    application:
      "Suitable over ceramic and natural stone tiles, terrazzo, epoxy coatings, metal surfaces, and non-water-soluble adhesive residues including cutback adhesive.",
    specifications:
      "Pack sizes: 20kg and 5kg\nConsumption: approx. 12m2 per litre\nTouch dry: 15-20 minutes\nDrying time: approx. 1 hour",
    highlights: [
      "Very fast drying",
      "Carbon fibre technology",
      "Excellent bond",
      "Solvent-free"
    ],
    image: "/products/dp80.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dp80-tds.pdf"
    })
  },
  {
    name: "DP90",
    category: "Primers & Moisture Retarders",
    description:
      "Low-emission multi-purpose dispersion primer with carbon fibre technology for non-absorbent substrates.",
    application:
      "Used on dense or smooth surfaces such as ceramic tile, terrazzo, water-resistant coatings, epoxy coatings, and metal surfaces in refurbishment work.",
    specifications:
      "Pack sizes: 20kg and 5kg\nConsumption: approx. 12m2 per litre\nTouch dry: 15-20 minutes\nDrying time: approx. 1 hour",
    highlights: [
      "Ready to use",
      "Rapid drying",
      "Carbon fibre technology",
      "Suitable for interior and exterior use"
    ],
    image: "/products/dp90.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dp90-tds.pdf"
    })
  },
  {
    name: "DP200",
    category: "Primers & Moisture Retarders",
    description:
      "Pure polyurethane resin developed for subfloors that must be rapidly brought to a condition ready for floor covering installation.",
    application:
      "Used as a low moisture vapour retarder on concrete and cement-based subfloors, plus ceramic, terrazzo, timber floor installs, and surfaces with well-bonded residues.",
    specifications:
      "Pack size: 10kg\nDrying time: 60-150 minutes depending on surface\nApplication rate: 100-150 g/m2\nMoisture barrier: up to 98 percent RH for one coat",
    highlights: [
      "Fast drying",
      "Moisture barrier",
      "Strengthens substrate",
      "Solvent-free"
    ],
    image: "/products/dp200.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dp200-tds.pdf"
    })
  },
  {
    name: "DP400",
    category: "Primers & Moisture Retarders",
    description:
      "Two-component solvent-free epoxy primer used for moisture control, crack repair, and improving substrate strength.",
    application:
      "Suitable on low-damp substrates, ceramic, terrazzo, stone subfloors, and cracked slabs where a repair resin or moisture vapour retarder is required.",
    specifications:
      "Pack size: 12kg set\nConsumption: approx. 0.7m2 per litre\nPot life: 25-30 minutes\nDrying time: 12-24 hours\nMoisture control: up to 100 percent RH",
    highlights: [
      "Bridges cracks",
      "Surface hardening primer",
      "Chemical resistance",
      "Solvent-free"
    ],
    image: "/products/dp400.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dp400-tds.pdf"
    })
  },
  {
    name: "DL24",
    category: "Leveling Compound",
    description:
      "Economic quick-setting cement and polymer based leveling compound for universal interior surface preparation.",
    application:
      "Best for standard construction and normal traffic areas before vinyl, carpet, tile, or timber installation.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 1.7kg powder per mm per m2\nWorking time: 20-30 minutes\nDrying time: 2 hours\nNot suitable for direct stick",
    highlights: [
      "Quick setting",
      "Superior flow",
      "Hand mix or pump application",
      "Very economical"
    ],
    image: "/products/dl24.png",
    downloads: withBrochure(
      {
        label: "TDS",
        fileUrl: "/downloads/tds/dl24-tds.pdf"
      },
      {
        label: "BPIR",
        fileUrl: "/downloads/bpir/dl24-bpir.pdf"
      }
    )
  },
  {
    name: "DL33",
    category: "Leveling Compound",
    description:
      "Advanced self-smoothing compound formulated for experienced commercial contractors handling large retail and commercial areas.",
    application:
      "Used to smooth and level large commercial floors before vinyl, carpet, and tile finishes, including direct-stick applications.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 6m2 at 3mm thick\nDrying time: 2 hours\nSuitable for direct stick",
    highlights: [
      "Super smooth finish",
      "Rapid hardening",
      "1.5mm to 100mm application range",
      "Fast commercial installation"
    ],
    image: "/products/dl33.jpg",
    downloads: withBrochure(
      {
        label: "TDS",
        fileUrl: "/downloads/tds/dl33-tds.pdf"
      },
      {
        label: "BPIR",
        fileUrl: "/downloads/bpir/dl33-bpir.pdf"
      }
    )
  },
  {
    name: "DL33 Flex",
    category: "Leveling Compound",
    description:
      "Fiber-reinforced smoothing compound with enhanced flexural strength for timber substrates in residential and commercial projects.",
    application:
      "Suitable over timber and acoustic underlays where crack resistance, smooth finish, and fast turnaround are important.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 4-5m2 at 3mm thick\nDrying time: 2 hours\nApplication thickness: 1.5mm to 100mm",
    highlights: [
      "Fiber-reinforced",
      "Resists cracking and shrinking",
      "Radiant floor heating compatible",
      "Superior flow"
    ],
    image: "/products/dl33-flex.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dl33-flex-tds.pdf"
    })
  },
  {
    name: "DL59",
    category: "Leveling Compound",
    description:
      "Cement-based leveling compound with very high compressive strength for high traffic and heavy wear locations.",
    application:
      "Used as an overlay for polished concrete floors and other areas where a durable high-strength finish is required.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 4m2 at 3mm thick\nOpen time: 20-30 minutes\nDrying time: 8-12 hours\nSuitable for direct stick",
    highlights: [
      "Compressive strength to C40",
      "Can be polished",
      "Interior and exterior use",
      "Suitable for timber direct stick"
    ],
    image: "/products/dl59.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dl59-tds.pdf"
    })
  },
  {
    name: "DL59 Flex",
    category: "Leveling Compound",
    description:
      "Fiber-reinforced self-leveling smoothing compound with enhanced flexural strength and crack resistance.",
    application:
      "Designed for timber substrate preparation, acoustic underlays, and residential or commercial areas needing a hard smooth finish.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 4m2 at 3mm thick\nOpen time: 20-30 minutes\nDrying time: 8-12 hours",
    highlights: [
      "Fiber-reinforced",
      "Extremely high strength",
      "Interior and exterior use",
      "Suitable for acoustic underlays"
    ],
    image: "/products/dl59-flex.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dl59-flex-tds.pdf"
    })
  },
  {
    name: "DL59 BI TURBO",
    category: "Leveling Compound",
    description:
      "Highly polymer-modified fast-setting self-leveling compound that can accept floor coverings in approximately 60 minutes.",
    application:
      "Ideal for complete renovations in a single day, including heavy-traffic areas, plywood underlayments, and standard concrete slabs.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 4-5m2 at 3mm thick\nDrying time: 1 hour\nApplication thickness: 1.5mm to 100mm\n2 hour compressive strength: approx. 30MPa",
    highlights: [
      "Very fast drying",
      "Ready for covering in as little as 1 hour",
      "Pumpable",
      "Interior and exterior use"
    ],
    image: "/products/dl59-bi-turbo.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/dl59-bi-turbo-tds.pdf"
    })
  },
  {
    name: "PP4",
    category: "Patching Compound",
    description:
      "Advanced cement and polymer based patching compound for repair, filling, and patching up to 13mm depth.",
    application:
      "Used across a wide range of substrates before installing most flooring products, including leveling compounds, tile, plywood underlayments, and heavy traffic areas.",
    specifications:
      "Pack size: 5kg\nCoverage: approx. 2.8m2 at 3mm per bag\nWalkable: approx. 10 minutes\nReady for floor covering: approx. 15 minutes",
    highlights: [
      "Fast dry formula",
      "High strength",
      "Very fine aggregates",
      "Priming not required for most applications"
    ],
    image: "/products/pp4.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/pp4-tds.pdf"
    })
  },
  {
    name: "PP8",
    category: "Patching Compound",
    description:
      "Low-slump cementitious repair mortar for patching, repair, and filling holes as part of subfloor preparation.",
    application:
      "Suitable where a smooth high-strength repair is needed before leveling and final floor installation.",
    specifications:
      "Pack size: 20kg\nWater add: 4.6-5.4 litres per bag\nReady for foot traffic: 40-50 minutes\nReady for covering: 60 minutes",
    highlights: [
      "Rapid strength gain",
      "Apply up to 100mm in one application",
      "Impact resistant",
      "Smooth fine-grain finish"
    ],
    image: "/products/pp8.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/pp8-tds.pdf"
    })
  },
  {
    name: "DT85",
    category: "Tiling",
    description:
      "Cementitious polymer-modified mortar adhesive with excellent bond strength for stone, porcelain, and ceramic tiles.",
    application:
      "Suitable for internal and external tile installation on walls and floors, including moisture-sensitive stone.",
    specifications:
      "Pack size: 20kg\nOpen time: 5-10 minutes\nWorking time: approx. 30 minutes\nCoverage: 3.5-8m2 depending on notch trowel",
    highlights: [
      "Easy to mix and apply",
      "High bond strength",
      "Long-term durability",
      "Internal and external use"
    ],
    image: "/products/dt85.jpg",
    downloads: withBrochure()
  },
  {
    name: "DT88",
    category: "Tiling",
    description:
      "Polymer-modified cement-based mortar for quarry, ceramic, porcelain, and most natural stone tile installations.",
    application:
      "Recommended for most tile sizes across common interior surfaces and exterior horizontal concrete or masonry surfaces.",
    specifications:
      "Pack size: 20kg\nOpen time: 5-10 minutes\nWorking time: approx. 30 minutes\nCoverage: 3.5-8m2 depending on notch trowel\nRating: C2TES1",
    highlights: [
      "Water resistant",
      "High bonding strength",
      "Interior and exterior floors and walls",
      "Easy to mix and apply"
    ],
    image: "/products/dt88.jpg",
    downloads: withBrochure()
  },
  {
    name: "Cemi Screed",
    category: "Tiling",
    description:
      "Ready-to-use eco-friendly normal-setting and rapid-drying engineered screed for internal and external work.",
    application:
      "Suitable for renovation work and screeds under ceramic tile, porcelain, natural stone, hardwood floors, and resilient materials installed with adhesives.",
    specifications:
      "Pack size: 20kg\nWorking time: more than 1 hour\nCoverage: 16-18 kg per m2 per cm thickness\nMoisture content after 24 hours: below 3 percent",
    highlights: [
      "Ready to use",
      "High dimensional stability",
      "Heavy traffic screed performance",
      "Internal and external use"
    ],
    image: "/products/cemi-screed.png",
    downloads: withBrochure({
      label: "TDS",
      fileUrl: "/downloads/tds/cemi-screed-tds.pdf"
    })
  },
  {
    name: "Bicomax",
    category: "Others",
    description:
      "Bi-component high-performance self leveling compound for wet areas, high moisture vapour control, and difficult refurbishment substrates.",
    application:
      "Suitable over old adhesive residues, damp concrete, steel decks, terrazzo, asphalt, epoxy, waterproof membranes, and other challenging subfloors.",
    specifications:
      "Pack size: 20kg bag plus 4kg liquid\nCoverage: approx. 5-6m2 at 3mm thick\nFill depth: up to 100mm",
    highlights: [
      "Moisture tolerant",
      "Fast setting and drying",
      "Can be filled up to 100mm",
      "Suitable for wet areas and exterior use"
    ],
    image: "/products/bicomax.png",
    downloads: withBrochure()
  },
  {
    name: "Cemi Monotop",
    category: "Others",
    description:
      "Polymer modified lightweight fibre-reinforced concrete repair mortar for restoration, strengthening, and structural repair work.",
    application:
      "Used on spalling or damaged concrete in buildings, bridges, infrastructure, and superstructure repairs where Class R3 performance is required.",
    specifications:
      "Layer thickness: 3-100mm\nInitial set: 2 hours\nFinal set: 6 hours\nDensity: 1.3kg/L\nShelf life: 12 months",
    highlights: [
      "Class R3 performance",
      "Hand or machine application",
      "Low shrinkage",
      "Contains corrosion inhibitor"
    ],
    image: "/products/cemi-monotop.png",
    downloads: withBrochure()
  },
  {
    name: "Ecotaz",
    category: "Decorative Finishes",
    description:
      "Decorative cementitious overlay designed with terrazzo quartz and sand granular components for polished or feature finishes.",
    application:
      "Used as a decorative overlay where a smooth cementitious finish with color and aggregate variation is desired.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 20kg per m2 at 10mm\nWalkable: from 2 hours",
    highlights: [
      "Decorative overlay finish",
      "Can be polished",
      "Different colors and aggregates available",
      "Rapid hardening"
    ],
    image: "/products/ecotaz.png",
    downloads: withBrochure(
      {
        label: "Auckland Stock",
        fileUrl: "/downloads/stock/tm-ecotaz-akl-stock.pdf"
      },
      {
        label: "Ecotaz Colour Collection",
        fileUrl: "/downloads/stock/ecotaz-colour-collection.pdf"
      }
    )
  },
  {
    name: "Tarramax",
    category: "Decorative Finishes",
    description:
      "Cement-based surface decoration self-leveling compound designed with terrazzo quartz sand components.",
    application:
      "Suitable where a polished decorative self-leveling cement finish is required at thicker build depths.",
    specifications:
      "Pack size: 20kg\nCoverage: approx. 1m2 at 10mm thick\nApplication thickness: 10mm to 40mm\nVOC level: below 0.5 mg/m3",
    highlights: [
      "Decorative self-leveling finish",
      "Can be polished",
      "Different colors and aggregates available",
      "Rapid hardening"
    ],
    image: "/products/terramax.png",
    downloads: withBrochure(
      {
        label: "Auckland Stock",
        fileUrl: "/downloads/stock/tm-ecotaz-akl-stock.pdf"
      }
    )
  },
  {
    name: "GP GROUT",
    category: "Others",
    description:
      "High-performance Class A construction grout for general purpose grouting, anchor bolts, cavities, and precast support work.",
    application:
      "Used under precast panels and concrete sections, for anchor bolt filling, base infills, core holes, and unlimited-depth grouting work.",
    specifications:
      "Pack size: 20kg\nCoverage: 2.0 kg per m2 per mm\nWater add: 3-3.4 litres\nInitial set: 2-4 hours\nFinal set: 3-6 hours",
    highlights: [
      "Shrinkage compensated",
      "Resistant to impact and vibration",
      "Pumpable for larger applications",
      "Non-metallic iron content"
    ],
    image: "/products/gp-grout.png",
    downloads: withBrochure()
  },
  {
    name: "CEMIpatch HB100",
    category: "Others",
    description:
      "High-build, high-strength, polymer modified structural repair mortar with shrinkage-compensated performance.",
    application:
      "Engineered for vertical and horizontal concrete or masonry repair where abrasion resistance, strong adhesion, and high-build repair depth are required.",
    specifications:
      "Pack size: 20kg\nCoverage: 2.2 kg per m2 per mm\nWater add: 3.6 litres per 20kg\nAfter 28 days compressive strength: approx. 70MPa",
    highlights: [
      "Up to 100mm in one layer",
      "Low permeability",
      "High abrasion resistance",
      "Suitable for internal and external use"
    ],
    image: "/products/cemipatch-hb100.png",
    downloads: withBrochure()
  }
];

type ProductDocumentSeed = {
  product: string;
  fileUrl: string;
};

const technicalDataSheets: ProductDocumentSeed[] = [
  { product: "DL24", fileUrl: "/downloads/tds/dl24-tds.pdf" },
  { product: "DL33", fileUrl: "/downloads/tds/dl33-tds.pdf" },
  { product: "DL33 Flex", fileUrl: "/downloads/tds/dl33-flex-tds.pdf" },
  { product: "DL59", fileUrl: "/downloads/tds/dl59-tds.pdf" },
  { product: "DL59 Flex", fileUrl: "/downloads/tds/dl59-flex-tds.pdf" },
  { product: "DL59 BI TURBO", fileUrl: "/downloads/tds/dl59-bi-turbo-tds.pdf" },
  { product: "DP70", fileUrl: "/downloads/tds/dp70-tds.pdf" },
  { product: "DP80", fileUrl: "/downloads/tds/dp80-tds.pdf" },
  { product: "DP90", fileUrl: "/downloads/tds/dp90-tds.pdf" },
  { product: "DP200", fileUrl: "/downloads/tds/dp200-tds.pdf" },
  { product: "DP400", fileUrl: "/downloads/tds/dp400-tds.pdf" },
  { product: "PP4", fileUrl: "/downloads/tds/pp4-tds.pdf" },
  { product: "PP8", fileUrl: "/downloads/tds/pp8-tds.pdf" },
  { product: "Cemi Screed", fileUrl: "/downloads/tds/cemi-screed-tds.pdf" },
  { product: "Bicomax", fileUrl: "/downloads/tds/bicomax-tds.pdf" },
  { product: "Cemi Monotop", fileUrl: "/downloads/tds/cemi-monotop-tds.pdf" },
  { product: "DT88", fileUrl: "/downloads/tds/dt88-tds.pdf" },
  { product: "DT85", fileUrl: "/downloads/tds/dt85-tds.pdf" },
  { product: "A300", fileUrl: "/downloads/tds/a300-tds.pdf" },
  { product: "A2000", fileUrl: "/downloads/tds/a2000-tds.pdf" },
  { product: "Ecotaz", fileUrl: "/downloads/tds/ecotaz-tds.pdf" },
  { product: "GP GROUT", fileUrl: "/downloads/tds/gp-grout-tds.pdf" },
  { product: "Tarramax", fileUrl: "/downloads/tds/tarramax-tds.pdf" },
  { product: "Ultramax MS", fileUrl: "/downloads/tds/ultramax-ms-tds.pdf" }
];

const safetyDataSheets: ProductDocumentSeed[] = [
  { product: "DL24", fileUrl: "/downloads/sds/dl24-sds.pdf" },
  { product: "DL33", fileUrl: "/downloads/sds/dl33-sds.pdf" },
  { product: "DL33 Flex", fileUrl: "/downloads/sds/dl33-flex-sds.pdf" },
  { product: "DL59", fileUrl: "/downloads/sds/dl59-sds.pdf" },
  { product: "DL59 Flex", fileUrl: "/downloads/sds/dl59-flex-sds.pdf" },
  { product: "DL59 BI TURBO", fileUrl: "/downloads/sds/dl59-bi-turbo-sds.pdf" },
  { product: "DP70", fileUrl: "/downloads/sds/dp70-sds.pdf" },
  { product: "DP80", fileUrl: "/downloads/sds/dp80-sds.pdf" },
  { product: "DP200", fileUrl: "/downloads/sds/dp200-sds.pdf" },
  { product: "DP400", fileUrl: "/downloads/sds/dp400-sds.pdf" },
  { product: "PP4", fileUrl: "/downloads/sds/pp4-sds.pdf" },
  { product: "PP8", fileUrl: "/downloads/sds/pp8-sds.pdf" },
  { product: "Cemi Screed", fileUrl: "/downloads/sds/cemi-screed-sds.pdf" },
  { product: "Bicomax", fileUrl: "/downloads/sds/bicomax-sds.pdf" },
  { product: "Cemi Monotop", fileUrl: "/downloads/sds/cemi-monotop-sds.pdf" },
  { product: "DT85", fileUrl: "/downloads/sds/dt85-sds.pdf" },
  { product: "A300", fileUrl: "/downloads/sds/a300-sds.pdf" },
  { product: "A2000", fileUrl: "/downloads/sds/a2000-sds.pdf" },
  { product: "DP90", fileUrl: "/downloads/sds/dp90-sds.pdf" },
  { product: "Ecotaz", fileUrl: "/downloads/sds/ecotaz-sds.pdf" },
  { product: "GP GROUT", fileUrl: "/downloads/sds/gp-grout-sds.pdf" },
  { product: "Tarramax", fileUrl: "/downloads/sds/tarramax-sds.pdf" },
  { product: "Ultramax MS", fileUrl: "/downloads/sds/ultramax-ms-sds.pdf" }
];

const bpirDocuments: ProductDocumentSeed[] = [
  { product: "DL24", fileUrl: "/downloads/bpir/dl24-bpir.pdf" },
  { product: "DL33", fileUrl: "/downloads/bpir/dl33-bpir.pdf" },
  { product: "DL33 Flex", fileUrl: "/downloads/bpir/dl33-flex-bpir.pdf" },
  { product: "DL59", fileUrl: "/downloads/bpir/dl59-bpir.pdf" },
  { product: "DL59 Flex", fileUrl: "/downloads/bpir/dl59-flex-bpir.pdf" },
  { product: "DL59 BI TURBO", fileUrl: "/downloads/bpir/dl59-bi-turbo-bpir.pdf" },
  { product: "DP70", fileUrl: "/downloads/bpir/dp70-bpir.pdf" },
  { product: "DP80", fileUrl: "/downloads/bpir/dp80-bpir.pdf" },
  { product: "DP90", fileUrl: "/downloads/bpir/dp90-bpir.pdf" },
  { product: "DP200", fileUrl: "/downloads/bpir/dp200-bpir.pdf" },
  { product: "DP400", fileUrl: "/downloads/bpir/dp400-bpir.pdf" },
  { product: "PP4", fileUrl: "/downloads/bpir/pp4-bpir.pdf" },
  { product: "PP8", fileUrl: "/downloads/bpir/pp8-bpir.pdf" },
  { product: "Cemi Screed", fileUrl: "/downloads/bpir/cemi-screed-bpir.pdf" }
];

function buildDownloadItems(
  category: "TDS" | "SDS" | "BPIR",
  label: string,
  descriptionLabel: string,
  items: ProductDocumentSeed[]
): DownloadCatalogItem[] {
  return items.map((item) => ({
    title: `${item.product} ${label}`,
    category,
    description: `${descriptionLabel} for ${item.product}.`,
    fileUrl: item.fileUrl,
    relatedProductTitle: item.product
  }));
}

export const productCatalogDownloads: DownloadCatalogItem[] = [
  {
    title: "New Zealand Product Brochure 2026",
    category: "Brochure",
    description:
      "Full Cemimax New Zealand product brochure covering adhesives, primers, leveling compounds, patching products, tiling systems, and specialty solutions.",
    fileUrl: productCatalogBrochurePath
  },
  ...buildDownloadItems("TDS", "Technical Data Sheet", "Technical data sheet", technicalDataSheets),
  ...buildDownloadItems("SDS", "Safety Data Sheet", "Safety data sheet", safetyDataSheets),
  ...buildDownloadItems("BPIR", "BPIR", "Building product information requirements document", bpirDocuments)
];

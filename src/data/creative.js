export const creativeFilters = ["All", "Posters", "Social", "UI", "Brand"];

export const featuredCreativeWork = {
  id: "befit-behit-brand-system",
  labels: ["Real Client", "Brand System"],
  title: "Befit Behit — Recovery Brand System",
  description:
    "Complete visual identity and multilingual marketing campaign for a sports recovery centre. Designed to convert, not just look good.",
  deliverables: ["11-Page Brochure", "Outdoor Banner", "Hindi Campaign", "Marathi Campaign"],
  proof:
    "Audience segmentation. Conversion copywriting. Localized messaging. Service laddering.",
  tools: ["Figma", "Canva"],
  images: [
    {
      id: "featured-brochure",
      title: "Brochure Cover",
      category: "Brand",
      src: "/creative/befit-brochure-cover.png",
      alt: "Befit Behit brochure cover design",
      description: "Cover system for the full Befit Behit brochure deck.",
      fullWork: "/creative-docs/befit-brochure.pdf",
    },
    {
      id: "featured-banner",
      title: "Outdoor Banner",
      category: "Posters",
      src: "/creative/befit-outdoor-banner.png",
      alt: "Befit Behit outdoor banner design",
      description: "Large-format outdoor banner built for high-distance readability and recall.",
      fullWork: "/creative-docs/befit-outdoor-banner.pdf",
    },
    {
      id: "featured-hindi",
      title: "Hindi Campaign",
      category: "Social",
      src: "/creative/befit-hindi-campaign.png",
      alt: "Befit Behit Hindi campaign visual",
      description: "Hindi campaign execution tuned for local resonance and fast attention capture.",
      fullWork: "/creative-docs/befit-hindi-campaign.pdf",
    },
    {
      id: "featured-marathi",
      title: "Marathi Campaign",
      category: "Social",
      src: "/creative/befit-marathi-campaign.png",
      alt: "Befit Behit Marathi campaign visual",
      description: "Marathi adaptation of the same campaign system with regional nuance.",
      fullWork: "/creative-docs/befit-marathi-campaign.pdf",
    },
  ],
};

export const creativeGallery = [
  {
    id: "gallery-hindi-campaign",
    title: "Hindi Campaign",
    category: "Social",
    image: "/creative/befit-hindi-campaign.png",
    alt: "Hindi campaign artwork for Befit Behit",
    layout: "wide",
    description: "Hindi campaign visual designed to hold attention quickly and communicate the core offer clearly.",
    fullWork: "/creative-docs/befit-hindi-campaign.pdf",
  },
  {
    id: "gallery-brochure-cover",
    title: "Brochure Cover",
    category: "Brand",
    image: "/creative/befit-brochure-cover.png",
    alt: "Brochure cover for Befit Behit brand system",
    layout: "tall",
    description: "Brochure cover opening the full visual system and service narrative for the brand.",
    fullWork: "/creative-docs/befit-brochure.pdf",
  },
  {
    id: "gallery-outdoor-banner",
    title: "Outdoor Banner",
    category: "Posters",
    image: "/creative/befit-outdoor-banner.png",
    alt: "Outdoor banner design for Befit Behit",
    layout: "wide",
    description: "Outdoor banner built to work at scale, distance, and in fast real-world viewing conditions.",
    fullWork: "/creative-docs/befit-outdoor-banner.pdf",
  },
  {
    id: "gallery-banner-variant",
    title: "Banner Variant",
    category: "Brand",
    image: "/creative/befit-banner-variant.png",
    alt: "Alternate banner system visual for Befit Behit",
    layout: "panorama",
    description: "Alternate banner treatment extending the same visual system into a wider promotional format.",
    fullWork: "/creative-docs/befit-banner-variant.pdf",
  },
];

export const creativeShowcases = [
  ...featuredCreativeWork.images,
  ...creativeGallery,
];

const assetRoot = "/images/companies/a-moment-in-time";

const stockImage = ({ id, title, file, alt, sourcePage, photographer, intendedUsage }) => ({
  id,
  imageId: id,
  title,
  src: `${assetRoot}/${file}`,
  localPath: `public${assetRoot}/${file}`,
  alt,
  sourcePage,
  photographer,
  license: "Unsplash License",
  intendedUsage,
  isStock: true,
});

const inspirationImages = [
  stockImage({
    id: "residential-lawn",
    title: "Manicured lawn and hedge inspiration",
    file: "hero/residential-lawn.avif",
    alt: "Long green lawn bordered by clipped hedges and a garden building.",
    sourcePage: "https://unsplash.com/photos/a-long-green-lawn-with-hedges-and-a-building-in-the-background-BoVg3wUOJ_g",
    photographer: "Paul Arky",
    intendedUsage: "Modern Hardscape hero and Gallery design card; illustrative landscaping image.",
  }),
  stockImage({
    id: "lawn-maintenance",
    title: "Lawn maintenance inspiration",
    file: "services/lawn-maintenance.avif",
    alt: "Push mower on a sunny green lawn with a flowering garden border.",
    sourcePage: "https://unsplash.com/photos/a-lawnmower-sits-on-a-grassy-lawn-ZmcOLTGdMbQ",
    photographer: "Marc Pell",
    intendedUsage: "Gallery presentation image and Modern Hardscape Design Inspiration; illustrative only.",
  }),
  stockImage({
    id: "irrigation-sprinkler",
    title: "Sprinkler and irrigation inspiration",
    file: "services/irrigation-sprinkler.avif",
    alt: "A sprinkler casting water over plants and a mulched garden bed.",
    sourcePage: "https://unsplash.com/photos/a-sprinkler-is-spraying-water-on-a-plant--aoS5-3k060",
    photographer: "Benjamin Lehman",
    intendedUsage: "Modern Hardscape Design Inspiration; irrigation-service visual, not a company project.",
  }),
  stockImage({
    id: "sod-installation",
    title: "Sod installation inspiration",
    file: "services/sod-installation.avif",
    alt: "Close-up of hands pressing fresh green sod into soil.",
    sourcePage: "https://unsplash.com/photos/person-pressing-fresh-sod-into-soil-5xML_2EClnA",
    photographer: "FRAEM GmbH",
    intendedUsage: "Warm Natural Design Inspiration; illustrative sod installation visual.",
  }),
  stockImage({
    id: "garden-bed-planting",
    title: "Garden bed planting inspiration",
    file: "services/gardening-planting.avif",
    alt: "Hands planting small flowers in a garden planter with a trowel.",
    sourcePage: "https://unsplash.com/photos/hands-planting-flowers-in-a-garden-bed-f9Qxo-bhXU4",
    photographer: "Erwin Bosman",
    intendedUsage: "Luxury Landscape hero; illustrative planting-bed visual.",
  }),
  stockImage({
    id: "shrub-tree-care",
    title: "Shrub and tree care inspiration",
    file: "services/shrub-tree-care.avif",
    alt: "Green residential shrub with mature tree trunks and a house in the background.",
    sourcePage: "https://unsplash.com/photos/a-bush-with-green-leaves-in-front-of-a-house-7dIhU1CykpU",
    photographer: "Polo Jonkh",
    intendedUsage: "Luxury Landscape Design Inspiration; illustrative shrub and tree-care visual.",
  }),
  stockImage({
    id: "arizona-desert-garden",
    title: "Arizona desert garden inspiration",
    file: "services/arizona-desert-garden.avif",
    alt: "Path through an Arizona desert garden with saguaro cacti and distant mountains.",
    sourcePage: "https://unsplash.com/photos/a-path-in-the-desert-with-cactus-trees-and-mountains-in-the-background-S-z1SImcTuI",
    photographer: "James A. Molnar",
    intendedUsage: "Warm Natural hero and Arizona drought-tolerant planting inspiration.",
  }),
  stockImage({
    id: "midnight-forest-concept",
    title: "Night desert agave concept visual",
    file: "inspiration/midnight-forest-concept.avif",
    alt: "Agave plants at dusk with warm bokeh lights in the background.",
    sourcePage: "https://unsplash.com/photos/agave-plants-in-low-light-with-glowing-background-bokeh-4nSjHyl1oo4",
    photographer: "Emily Irene Photo Co.",
    intendedUsage: "Midnight Forest hero mood concept only; not a claim that the company offers landscape lighting.",
  }),
  stockImage({
    id: "night-garden-pathway",
    title: "Night garden pathway concept visual",
    file: "inspiration/night-garden-pathway.avif",
    alt: "Solar lights line a stone garden path among low plants at night.",
    sourcePage: "https://unsplash.com/photos/garden-pathway-illuminated-by-solar-lights-at-night-6ZU-pdtdelE",
    photographer: "Fotografia Lui Vlad",
    intendedUsage: "Midnight Forest Design Inspiration; evening-garden concept only, not a company service or project.",
  }),
];

const serviceNames = [
  "Lawn Maintenance",
  "Irrigation & Drip Systems",
  "Sprinkler Systems",
  "Sod Installation",
  "Gardening & Planting Beds",
  "Shrub and Tree Care",
  "Yard Cleanup",
];

const serviceIcons = ["🌿", "💧", "💦", "🌱", "🌼", "🌳", "🧹"];

const aMomentInTime = {
  companyId: "a-moment-in-time",
  companyName: "A Moment In Time Landscaping",
  phone: "+1 602-497-6812",
  email: "vs6950@outlook.com",
  about:
    "Services include lawn maintenance, irrigation and drip systems, sprinkler systems, sod installation, gardening and planting beds, shrub and tree care, and yard cleanup.",
  formEndpoint: null,
  heroImage: inspirationImages.find((image) => image.id === "residential-lawn").src,
  galleryHeroImage: inspirationImages.find((image) => image.id === "lawn-maintenance").src,
  templateImageIds: {
    "modern-hardscape": { hero: "residential-lawn", inspiration: "irrigation-sprinkler" },
    "luxury-landscape": { hero: "garden-bed-planting", inspiration: "shrub-tree-care" },
    "warm-natural": { hero: "arizona-desert-garden", inspiration: "sod-installation" },
    "midnight-forest": { hero: "midnight-forest-concept", inspiration: "night-garden-pathway" },
  },
  services: serviceNames.map((name, index) => ({
    id: `service-${index + 1}`,
    name,
    icon: serviceIcons[index],
  })),
  inspirationImages,
  projectImages: [],
};

export default aMomentInTime;

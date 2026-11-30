const imageRoot = "/images/companies";

const genericImages = {
  "modern-hardscape": {
    hero: `${imageRoot}/ajs-landscape-demolition/hero/residential-lawn.avif`,
    inspiration: `${imageRoot}/ajs-landscape-demolition/services/lawn-mowing.avif`,
  },
  "luxury-landscape": {
    hero: `${imageRoot}/arizona-living-landscape-design/services/outdoor-kitchen.avif`,
    inspiration: `${imageRoot}/arizona-living-landscape-design/services/stone-pavers.avif`,
  },
  "warm-natural": {
    hero: `${imageRoot}/landscaping-unlimited-az/hero/sonoran-wildflowers.avif`,
    inspiration: `${imageRoot}/landscaping-unlimited-az/services/rocky-desert-garden.avif`,
  },
  "midnight-forest": {
    hero: `${imageRoot}/a-moment-in-time/inspiration/midnight-forest-concept.avif`,
    inspiration: `${imageRoot}/a-moment-in-time/inspiration/night-garden-pathway.avif`,
  },
};

const genericImage = (id, src, title) => ({
  id,
  imageId: id,
  src,
  title,
  alt: `${title}. Stock inspiration image, not a verified company project.`,
  isStock: true,
  intendedUsage: "Generic design inspiration only; not a company project.",
});

export function getGenericConceptImages(designId) {
  return genericImages[designId] || null;
}

export function getGenericPreviewData(designId) {
  const images = getGenericConceptImages(designId);
  if (!images) return null;

  return {
    companyName: "Website Design Concept",
    imageDisclosure: "The images shown are stock/inspiration imagery used to illustrate this website design concept. They are not presented as completed projects by any specific company. Actual company project photos can be added when the website is customized.",
    about: "This is a generic website design concept and does not represent a specific business.",
    phone: null,
    phoneHref: null,
    email: null,
    emailHref: null,
    services: [],
    serviceAreas: [],
    heroImage: images.hero,
    galleryHeroImage: images.hero,
    inspirationImages: [genericImage(`${designId}-inspiration`, images.inspiration, "Design inspiration")],
    projectImages: [],
    formEndpoint: null,
  };
}

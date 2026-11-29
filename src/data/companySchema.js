const asText = (value) => (typeof value === "string" ? value.trim() : "");
const asOptionalText = (value) => {
  if (value === null || value === undefined) return null;
  return asText(value) || null;
};

function normalizeImages(images, fallbackPrefix) {
  if (!Array.isArray(images)) return [];

  return images.flatMap((image, index) => {
    if (!image || typeof image !== "object") return [];
    const src = asText(image.src || image.url);
    if (!src) return [];

    return [{
      ...image,
      id: asText(image.id) || `${fallbackPrefix}-${index + 1}`,
      title: asText(image.title) || "Design Inspiration",
      src,
      alt: asText(image.alt) || "Illustrative image; not a confirmed company project.",
    }];
  });
}

export function normalizeCompanyData(company = {}) {
  const companyName = asText(company.companyName || company.name);
  const phone = asOptionalText(company.phone);
  const email = asOptionalText(company.email);
  const inspirationImages = normalizeImages(company.inspirationImages, "inspiration");
  const projectImages = normalizeImages(company.projectImages, "project");
  const heroImage = asText(company.heroImage)
    || inspirationImages.find((image) => image.id === "inspiration-03")?.src
    || inspirationImages[0]?.src
    || null;
  const galleryHeroImage = asText(company.galleryHeroImage)
    || inspirationImages[1]?.src
    || heroImage;
  const services = Array.isArray(company.services)
    ? company.services.flatMap((service, index) => {
        const value = typeof service === "string" ? { name: service } : service;
        if (!value || typeof value !== "object" || !asText(value.name)) return [];
        return [{ ...value, id: asText(value.id) || `service-${index + 1}`, name: asText(value.name) }];
      })
    : [];

  return {
    ...company,
    companyId: asText(company.companyId),
    companyName,
    name: companyName,
    about: asOptionalText(company.about),
    phone,
    phoneHref: phone
      ? asOptionalText(company.phoneHref) || `tel:${phone.replace(/[^\d+]/g, "")}`
      : null,
    email,
    emailHref: email ? asOptionalText(company.emailHref) || `mailto:${email}` : null,
    websiteUrl: asOptionalText(company.websiteUrl),
    formEndpoint: asOptionalText(company.formEndpoint),
    heroImage,
    galleryHeroImage,
    services,
    serviceAreas: Array.isArray(company.serviceAreas) ? company.serviceAreas.filter(Boolean) : [],
    inspirationImages,
    projectImages,
    verificationNotes: Array.isArray(company.verificationNotes)
      ? company.verificationNotes.map(asText).filter(Boolean)
      : [],
  };
}

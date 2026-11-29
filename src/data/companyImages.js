export function getCompanyTemplateImages(data, designId) {
  const images = Array.isArray(data?.inspirationImages) ? data.inspirationImages : [];
  const legacyImage = images.find((image) => image.id === "inspiration-03") || images[0] || null;
  const assignment = data?.templateImageIds?.[designId];

  if (!assignment) {
    const heroImage = data?.heroImage || legacyImage?.src || null;
    return {
      heroImage,
      heroImageRecord: images.find((image) => image.src === heroImage) || null,
      inspirationImages: legacyImage ? [legacyImage] : [],
    };
  }

  const findImage = (imageId) => images.find((image) => image.id === imageId || image.imageId === imageId) || null;
  const heroImageRecord = findImage(assignment.hero) || legacyImage;
  const inspirationImage = findImage(assignment.inspiration)
    || images.find((image) => image.id !== heroImageRecord?.id)
    || legacyImage;

  return {
    heroImage: heroImageRecord?.src || data?.heroImage || null,
    heroImageRecord,
    inspirationImages: inspirationImage ? [inspirationImage] : [],
  };
}

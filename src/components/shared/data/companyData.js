const companyName = "A Moment In Time Landscaping";

export const inspirationImages = [
  {
    id: "inspiration-01",
    title: "Inspiration 01",
    src: "https://images.unsplash.com/photo-1605810756778-9e1e24748121?auto=format&fit=crop&q=80&w=800",
    alt: "Illustrative outdoor design image; not a confirmed company project.",
  },
  {
    id: "inspiration-02",
    title: "Inspiration 02",
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    alt: "Illustrative garden design image; not a confirmed company project.",
  },
  {
    id: "inspiration-03",
    title: "Inspiration 03",
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800",
    alt: "Illustrative outdoor space image; not a confirmed company project.",
  },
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

export const companyData = {
  name: companyName,
  companyName,
  phone: "+1 602-497-6812",
  phoneHref: "tel:+16024976812",
  email: "vs6950@outlook.com",
  emailHref: "mailto:vs6950@outlook.com",
  formEndpoint: null,
  about:
    "Services include lawn maintenance, irrigation and drip systems, sprinkler systems, sod installation, gardening and planting beds, shrub and tree care, and yard cleanup.",
  heroImage:
    "https://images.unsplash.com/photo-1558904541-efa843a96f0f?auto=format&fit=crop&q=80&w=1600",
  services: serviceNames.map((name, index) => ({
    id: `service-${index + 1}`,
    name,
    icon: serviceIcons[index],
  })),
  inspirationImages,
  projectImages: inspirationImages.map(({ id, title, src }) => ({ id, title, url: src })),
};

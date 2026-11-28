import ModernHardscapeTemplate from "../templates/ModernHardscape/index.jsx";
import LuxuryLandscapeTemplate from "../templates/LuxuryLandscape/index.jsx";
import WarmNaturalTemplate from "../templates/WarmNatural/index.jsx";
import MidnightForestTemplate from "../templates/MidnightForest/index.jsx";

const templates = {
  "modern-hardscape": ModernHardscapeTemplate,
  "luxury-landscape": LuxuryLandscapeTemplate,
  "warm-natural": WarmNaturalTemplate,
  "midnight-forest": MidnightForestTemplate,
};

export default function WebsitePreview({ designId, companyData }) {
  const Template = templates[designId];

  if (!Template) {
    return (
      <div className="grid min-h-[50vh] place-items-center bg-white p-8 text-center text-zinc-800">
        <p>This website concept is unavailable.</p>
      </div>
    );
  }

  return <Template data={companyData} />;
}

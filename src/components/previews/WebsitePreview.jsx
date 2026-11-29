import ModernHardscapeTemplate from "../templates/ModernHardscape/index.jsx";
import LuxuryLandscapeTemplate from "../templates/LuxuryLandscape/index.jsx";
import WarmNaturalTemplate from "../templates/WarmNatural/index.jsx";
import MidnightForestTemplate from "../templates/MidnightForest/index.jsx";
import { getCompanyById } from "../../data/companyRegistry.js";
import { getGenericPreviewData } from "../../data/genericPresentation.js";

const templates = {
  "modern-hardscape": ModernHardscapeTemplate,
  "luxury-landscape": LuxuryLandscapeTemplate,
  "warm-natural": WarmNaturalTemplate,
  "midnight-forest": MidnightForestTemplate,
};

export default function WebsitePreview({ designId, companyId }) {
  const Template = templates[designId];
  const company = companyId == null ? getGenericPreviewData(designId) : getCompanyById(companyId);

  if (!Template) {
    return (
      <div className="grid min-h-[50vh] place-items-center bg-white p-8 text-center text-zinc-800">
        <p>This website concept is unavailable.</p>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="grid min-h-[50vh] place-items-center bg-white p-8 text-center text-zinc-800">
        <p role="alert" className="max-w-lg text-lg font-medium">
          No company data is registered for “{companyId || "(missing company ID)"}”.
        </p>
      </div>
    );
  }

  return <Template data={company} />;
}

import aMomentInTime from "./companies/a-moment-in-time.js";
import ajsLandscapeDemolition from "./companies/ajs-landscape-demolition.js";
import arizonaLivingLandscapeDesign from "./companies/arizona-living-landscape-design.js";
import lundinRamosLandscaping from "./companies/lundin-ramos-landscaping.js";
import landscapingUnlimitedAz from "./companies/landscaping-unlimited-az.js";
import { normalizeCompanyData } from "./companySchema.js";

export const DEFAULT_COMPANY_ID = "a-moment-in-time";

const records = [
  aMomentInTime,
  ajsLandscapeDemolition,
  arizonaLivingLandscapeDesign,
  lundinRamosLandscaping,
  landscapingUnlimitedAz,
].map(normalizeCompanyData);

export const companyRegistry = Object.freeze(
  Object.fromEntries(records.map((company) => [company.companyId, company]))
);

export function getCompanyById(companyId) {
  if (typeof companyId !== "string") return null;
  return Object.hasOwn(companyRegistry, companyId) ? companyRegistry[companyId] : null;
}

export default companyRegistry;

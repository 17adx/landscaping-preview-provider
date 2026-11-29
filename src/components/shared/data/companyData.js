// Backward-compatible exports for modules that still import the former path.
import { DEFAULT_COMPANY_ID, getCompanyById } from "../../../data/companyRegistry.js";

export const companyData = getCompanyById(DEFAULT_COMPANY_ID);
export const inspirationImages = companyData.inspirationImages;

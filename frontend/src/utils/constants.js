export const APP_NAME = "MediStock";

export const APP_VERSION = "1.0.0";

/* Stock levels */
export const STOCK_STATUS = {
  AVAILABLE: "Available",
  LOW: "Low Stock",
  CRITICAL: "Critical",
};

/* Medicine expiry */
export const EXPIRY_STATUS = {
  VALID: "Valid",
  EXPIRING: "Expiring Soon",
  EXPIRED: "Expired",
};

/* Transfer statuses */
export const TRANSFER_STATUS = {
  PENDING: "Pending",
  APPROVED: "Approved",
  IN_TRANSIT: "In Transit",
  COMPLETED: "Completed",
  REJECTED: "Rejected",
};

/* Requirement priorities */
export const PRIORITY = {
  CRITICAL: "Critical",
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
};

/* Alert types */
export const ALERT_TYPES = {
  LOW_STOCK: "low-stock",
  EXPIRY: "expiry",
  EXPIRED: "expired",
  TRANSFER: "transfer",
};

/* Number of days before expiry
   when an alert should be generated */
export const EXPIRY_WARNING_DAYS = 30;

/* Application pages */
export const PAGES = {
  DASHBOARD: "Dashboard",
  INVENTORY: "Inventory",
  HOSPITALS: "Hospitals",
  REQUIREMENTS: "Requirements",
  TRANSFERS: "Transfers",
  ALERTS: "Alerts",
  REPORTS: "Reports",
  SEARCH: "Search Medicines",
  PROFILE: "Profile",
};

/* Medicine categories */
export const MEDICINE_CATEGORIES = [
  "Tablet",
  "Capsule",
  "Syrup",
  "Injection",
  "Powder",
  "Drops",
  "Cream",
  "Other",
];

/* Hospital types */
export const HOSPITAL_TYPES = [
  "Government Hospital",
  "District Hospital",
  "Rural Hospital",
  "General Hospital",
  "Health Center",
];

/* Pagination */
export const ITEMS_PER_PAGE = 10;

/* Local storage keys */
export const STORAGE_KEYS = {
  TOKEN: "medstock_token",
  USER: "medstock_user",
};

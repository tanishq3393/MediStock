/* Format number */
export const formatNumber = (value) => {
  return Number(value || 0).toLocaleString("en-IN");
};

/* Format currency */
export const formatCurrency = (value) => {
  return `₹${Number(value || 0).toLocaleString(
    "en-IN",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
};

/* Format date */
export const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

/* Calculate percentage */
export const calculatePercentage = (
  value,
  total
) => {
  if (!total || Number(total) === 0) {
    return 0;
  }

  return Math.round(
    (Number(value) / Number(total)) * 100
  );
};

/* Get stock status */
export const getStockStatus = (
  stock,
  minimumStock
) => {
  const currentStock = Number(stock || 0);
  const minimum = Number(
    minimumStock || 0
  );

  if (currentStock === 0) {
    return "Critical";
  }

  if (currentStock <= minimum * 0.5) {
    return "Critical";
  }

  if (currentStock <= minimum) {
    return "Low Stock";
  }

  return "Available";
};

/* Get stock status CSS class */
export const getStockStatusClass = (
  stock,
  minimumStock
) => {
  const status = getStockStatus(
    stock,
    minimumStock
  );

  switch (status) {
    case "Critical":
      return "status-critical";

    case "Low Stock":
      return "status-low";

    default:
      return "status-available";
  }
};

/* Get transfer status CSS class */
export const getTransferStatusClass = (
  status
) => {
  switch (
    String(status || "").toLowerCase()
  ) {
    case "pending":
      return "status-pending";

    case "approved":
      return "status-approved";

    case "in transit":
      return "status-transit";

    case "completed":
      return "status-completed";

    case "rejected":
      return "status-rejected";

    default:
      return "status-default";
  }
};

/* Get priority CSS class */
export const getPriorityClass = (
  priority
) => {
  switch (
    String(priority || "").toLowerCase()
  ) {
    case "critical":
      return "priority-critical";

    case "high":
      return "priority-high";

    case "medium":
      return "priority-medium";

    case "low":
      return "priority-low";

    default:
      return "priority-default";
  }
};

/* Check expiry */
export const getExpiryStatus = (
  expiryDate
) => {
  if (!expiryDate) {
    return "Unknown";
  }

  const today = new Date();
  const expiry = new Date(expiryDate);

  if (Number.isNaN(expiry.getTime())) {
    return "Unknown";
  }

  if (expiry < today) {
    return "Expired";
  }

  const difference =
    expiry.getTime() -
    today.getTime();

  const daysLeft =
    difference /
    (1000 * 60 * 60 * 24);

  if (daysLeft <= 30) {
    return "Expiring Soon";
  }

  return "Valid";
};

/* Calculate days until expiry */
export const getDaysUntilExpiry = (
  expiryDate
) => {
  if (!expiryDate) {
    return null;
  }

  const today = new Date();
  const expiry = new Date(expiryDate);

  if (Number.isNaN(expiry.getTime())) {
    return null;
  }

  const difference =
    expiry.getTime() -
    today.getTime();

  return Math.ceil(
    difference /
      (1000 * 60 * 60 * 24)
  );
};

/* Search items */
export const searchItems = (
  items = [],
  query = "",
  fields = []
) => {
  if (!query.trim()) {
    return items;
  }

  const searchText =
    query.toLowerCase().trim();

  return items.filter((item) =>
    fields.some((field) =>
      String(item[field] || "")
        .toLowerCase()
        .includes(searchText)
    )
  );
};

/* Sort items */
export const sortItems = (
  items = [],
  field,
  direction = "asc"
) => {
  return [...items].sort((a, b) => {
    const valueA = a[field];
    const valueB = b[field];

    if (valueA < valueB) {
      return direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return direction === "asc" ? 1 : -1;
    }

    return 0;
  });
};

/* Generate unique ID */
export const generateId = () => {
  return Date.now() +
    Math.floor(Math.random() * 1000);
};
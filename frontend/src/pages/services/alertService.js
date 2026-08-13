import {
  getAlerts,
  markAlertAsRead,
} from "./api";

/* Get all alerts */
export const fetchAlerts = async () => {
  return await getAlerts();
};

/* Mark alert as read */
export const readAlert = async (id) => {
  return await markAlertAsRead(id);
};

/* Count unread alerts */
export const countUnreadAlerts = (
  alerts = []
) => {
  return alerts.filter(
    (alert) => !alert.read
  ).length;
};

/* Get only unread alerts */
export const getUnreadAlerts = (
  alerts = []
) => {
  return alerts.filter(
    (alert) => !alert.read
  );
};

/* Get alerts by type */
export const getAlertsByType = (
  alerts = [],
  type
) => {
  return alerts.filter(
    (alert) => alert.type === type
  );
};

/* Check low-stock condition */
export const createLowStockAlert = (
  medicine
) => {
  if (
    Number(medicine.stock) >
    Number(medicine.minimumStock)
  ) {
    return null;
  }

  return {
    type: "low-stock",
    title: `${medicine.name} is low in stock`,
    message:
      "Current stock is below the minimum required level.",
    medicine: medicine.name,
    quantity: medicine.stock,
    action: "View Inventory",
    read: false,
  };
};

/* Check expiry condition */
export const createExpiryAlert = (
  medicine,
  days = 30
) => {
  if (!medicine.expiry) {
    return null;
  }

  const today = new Date();
  const expiryDate = new Date(
    medicine.expiry
  );

  const difference =
    expiryDate.getTime() -
    today.getTime();

  const remainingDays =
    difference /
    (1000 * 60 * 60 * 24);

  if (
    remainingDays < 0 ||
    remainingDays > days
  ) {
    return null;
  }

  return {
    type:
      remainingDays < 0
        ? "expired"
        : "expiry",
    title:
      remainingDays < 0
        ? `${medicine.name} has expired`
        : `${medicine.name} is expiring soon`,
    message:
      remainingDays < 0
        ? "This medicine should not be distributed."
        : `Medicine will expire in approximately ${Math.ceil(
            remainingDays
          )} days.`,
    medicine: medicine.name,
    action: "View Inventory",
    read: false,
  };
};

export default {
  fetchAlerts,
  readAlert,
  countUnreadAlerts,
  getUnreadAlerts,
  getAlertsByType,
  createLowStockAlert,
  createExpiryAlert,
};
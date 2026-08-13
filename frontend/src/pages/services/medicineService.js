import {
  getMedicines,
  getMedicineById,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  searchMedicines,
} from "./api";

/* Get all medicines */
export const fetchMedicines = async () => {
  return await getMedicines();
};

/* Get one medicine */
export const fetchMedicine = async (id) => {
  return await getMedicineById(id);
};

/* Add medicine */
export const createMedicine = async (
  medicineData
) => {
  return await addMedicine(medicineData);
};

/* Update medicine */
export const editMedicine = async (
  id,
  medicineData
) => {
  return await updateMedicine(
    id,
    medicineData
  );
};

/* Delete medicine */
export const removeMedicine = async (
  id
) => {
  return await deleteMedicine(id);
};

/* Search medicine */
export const findMedicines = async (
  query
) => {
  if (!query || !query.trim()) {
    return await getMedicines();
  }

  return await searchMedicines(
    query.trim()
  );
};

/* Check whether stock is low */
export const isLowStock = (
  stock,
  minimumStock
) => {
  return Number(stock) <=
    Number(minimumStock);
};

/* Check whether medicine is expiring soon */
export const isExpiringSoon = (
  expiryDate,
  days = 30
) => {
  if (!expiryDate) {
    return false;
  }

  const today = new Date();
  const expiry = new Date(expiryDate);

  const difference =
    expiry.getTime() -
    today.getTime();

  const remainingDays =
    difference /
    (1000 * 60 * 60 * 24);

  return (
    remainingDays >= 0 &&
    remainingDays <= days
  );
};

/* Check whether medicine has expired */
export const isExpired = (
  expiryDate
) => {
  if (!expiryDate) {
    return false;
  }

  return (
    new Date(expiryDate) <
    new Date()
  );
};
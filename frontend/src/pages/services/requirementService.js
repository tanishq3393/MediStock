import {
  getRequirements,
  addRequirement,
  updateRequirement,
} from "./api";

/* Get all hospital requirements */
export const fetchRequirements = async () => {
  return await getRequirements();
};

/* Create a new requirement */
export const createRequirement = async (
  requirementData
) => {
  return await addRequirement(
    requirementData
  );
};

/* Update an existing requirement */
export const editRequirement = async (
  id,
  requirementData
) => {
  return await updateRequirement(
    id,
    requirementData
  );
};

/* Calculate shortage */
export const calculateShortage = (
  required,
  available
) => {
  return Math.max(
    Number(required) -
      Number(available),
    0
  );
};

/* Check whether a requirement is fulfilled */
export const isRequirementFulfilled = (
  required,
  available
) => {
  return (
    Number(available) >=
    Number(required)
  );
};

/* Get requirement priority */
export const calculatePriority = (
  required,
  available
) => {
  const shortage = calculateShortage(
    required,
    available
  );

  if (shortage === 0) {
    return "Low";
  }

  const shortagePercentage =
    (shortage / Number(required)) *
    100;

  if (shortagePercentage >= 60) {
    return "Critical";
  }

  if (shortagePercentage >= 30) {
    return "High";
  }

  return "Medium";
};

/* Find critical requirements */
export const getCriticalRequirements = (
  requirements = []
) => {
  return requirements.filter(
    (item) =>
      item.priority === "Critical" &&
      item.status !== "Fulfilled"
  );
};

/* Find open requirements */
export const getOpenRequirements = (
  requirements = []
) => {
  return requirements.filter(
    (item) =>
      item.status !== "Fulfilled" &&
      Number(item.shortage) > 0
  );
};

export default {
  fetchRequirements,
  createRequirement,
  editRequirement,
  calculateShortage,
  isRequirementFulfilled,
  calculatePriority,
  getCriticalRequirements,
  getOpenRequirements,
};
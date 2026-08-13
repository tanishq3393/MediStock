import {
  getHospitals,
  getHospitalById,
} from "./api";

/* Get all hospitals */
export const fetchHospitals = async () => {
  return await getHospitals();
};

/* Get one hospital */
export const fetchHospital = async (id) => {
  return await getHospitalById(id);
};

/* Find hospitals that can provide excess stock */
export const findPotentialSuppliers = (
  hospitals = [],
  medicineName
) => {
  return hospitals.filter((hospital) => {
    if (!hospital.inventory) {
      return false;
    }

    return hospital.inventory.some(
      (medicine) =>
        medicine.name
          ?.toLowerCase()
          .includes(
            medicineName.toLowerCase()
          ) &&
        Number(medicine.stock) >
          Number(medicine.minimumStock)
    );
  });
};

/* Find hospitals requiring a medicine */
export const findHospitalsInNeed = (
  hospitals = [],
  medicineName
) => {
  return hospitals.filter((hospital) => {
    if (!hospital.requirements) {
      return false;
    }

    return hospital.requirements.some(
      (requirement) =>
        requirement.medicine
          ?.toLowerCase()
          .includes(
            medicineName.toLowerCase()
          ) &&
        Number(requirement.shortage) > 0
    );
  });
};

/* Calculate distance between two locations
   when latitude and longitude are available */
export const calculateDistance = (
  lat1,
  lon1,
  lat2,
  lon2
) => {
  if (
    lat1 == null ||
    lon1 == null ||
    lat2 == null ||
    lon2 == null
  ) {
    return null;
  }

  const toRadians = (value) =>
    (value * Math.PI) / 180;

  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return Number(
    (earthRadius * c).toFixed(2)
  );
};

/* Sort hospitals by nearest distance */
export const sortByDistance = (
  hospitals = [],
  currentLocation
) => {
  if (!currentLocation) {
    return hospitals;
  }

  return [...hospitals].sort((a, b) => {
    const distanceA =
      calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        a.latitude,
        a.longitude
      );

    const distanceB =
      calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        b.latitude,
        b.longitude
      );

    if (distanceA === null) {
      return 1;
    }

    if (distanceB === null) {
      return -1;
    }

    return distanceA - distanceB;
  });
};

export default {
  fetchHospitals,
  fetchHospital,
  findPotentialSuppliers,
  findHospitalsInNeed,
  calculateDistance,
  sortByDistance,
};

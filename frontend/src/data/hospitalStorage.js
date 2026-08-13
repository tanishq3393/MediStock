const HOSPITALS_KEY = "medistock_hospitals";
const CURRENT_HOSPITAL_KEY = "medistock_current_hospital";

/*
=====================================================
GET ALL HOSPITALS
=====================================================
*/

export function getHospitals() {
  try {
    const data = localStorage.getItem(
      HOSPITALS_KEY
    );

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  } catch (error) {
    console.error(
      "Unable to read hospitals:",
      error
    );

    return [];
  }
}


/*
=====================================================
SAVE ALL HOSPITALS
=====================================================
*/

function saveHospitals(hospitals) {
  localStorage.setItem(
    HOSPITALS_KEY,
    JSON.stringify(hospitals)
  );
}


/*
=====================================================
FIND HOSPITAL BY EMAIL
=====================================================
*/

export function findHospitalByEmail(email) {
  const hospitals = getHospitals();

  return hospitals.find(
    (hospital) =>
      hospital.email?.toLowerCase() ===
      email?.trim().toLowerCase()
  );
}


/*
=====================================================
REGISTER HOSPITAL
=====================================================
*/

export function registerHospital(data) {
  const hospitals = getHospitals();

  const existingHospital =
    findHospitalByEmail(data.email);

  if (existingHospital) {
    throw new Error(
      "A hospital with this email already exists."
    );
  }

  const hospital = {
    id: `HOSP-${Date.now()}`,

    hospitalName:
      data.hospitalName || "",

    hospitalType:
      data.hospitalType || "",

    registrationNumber:
      data.registrationNumber || "",

    email:
      data.email?.trim().toLowerCase() || "",

    phone:
      data.phone || "",

    password:
      data.password || "",

    address:
      data.address || "",

    city:
      data.city || "",

    state:
      data.state || "",

    pincode:
      data.pincode || "",

    contactPerson:
      data.contactPerson || "",

    documents:
      Object.fromEntries(
        Object.entries(data.documents || {}).map(
          ([key, value]) => [
            key,
            value && typeof value === "object" && value.name
              ? value.name
              : value || "",
          ]
        )
      ),

    status: "approved",

    inventory:
      data.inventory || [],

    cart:
      data.cart || [],

    transferRequests:
      data.transferRequests || [],

    purchaseHistory:
      data.purchaseHistory || [],

    createdAt:
      new Date().toISOString(),

    updatedAt:
      new Date().toISOString(),
  };

  hospitals.push(hospital);

  saveHospitals(hospitals);

  return hospital;
}


/*
=====================================================
LOGIN HOSPITAL
=====================================================
*/

export function loginHospital(
  email,
  password
) {
  const hospital =
    findHospitalByEmail(email);

  if (!hospital) {
    return {
      success: false,
      message:
        "No hospital account was found with this email.",
    };
  }

  if (hospital.password !== password) {
    return {
      success: false,
      message:
        "Incorrect password.",
    };
  }

  /*
   * Hospital must be approved by admin.
   */

  if (hospital.status !== "approved") {
    return {
      success: false,
      message:
        "Your hospital registration is still waiting for admin approval.",
    };
  }

  localStorage.setItem(
    CURRENT_HOSPITAL_KEY,
    JSON.stringify(hospital)
  );

  return {
    success: true,
    hospital,
  };
}


/*
=====================================================
GET CURRENT LOGGED-IN HOSPITAL
=====================================================
*/

export function getCurrentHospital() {
  try {
    const data =
      localStorage.getItem(
        CURRENT_HOSPITAL_KEY
      );

    if (!data) {
      return null;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error(
      "Unable to read current hospital:",
      error
    );

    return null;
  }
}


/*
=====================================================
LOGOUT HOSPITAL
=====================================================
*/

export function logoutHospital() {
  localStorage.removeItem(
    CURRENT_HOSPITAL_KEY
  );
}


/*
=====================================================
UPDATE HOSPITAL
=====================================================
*/

export function updateHospital(
  hospitalId,
  updates
) {
  const hospitals = getHospitals();

  const index = hospitals.findIndex(
    (hospital) =>
      hospital.id === hospitalId
  );

  if (index === -1) {
    return null;
  }

  hospitals[index] = {
    ...hospitals[index],
    ...updates,
    updatedAt:
      new Date().toISOString(),
  };

  saveHospitals(hospitals);

  /*
   * If this is the currently logged-in
   * hospital, update that session too.
   */

  const current =
    getCurrentHospital();

  if (
    current &&
    current.id === hospitalId
  ) {
    localStorage.setItem(
      CURRENT_HOSPITAL_KEY,
      JSON.stringify(
        hospitals[index]
      )
    );
  }

  return hospitals[index];
}


/*
=====================================================
APPROVE HOSPITAL
=====================================================
*/

export function approveHospital(
  hospitalId
) {
  return updateHospital(
    hospitalId,
    {
      status: "approved",
    }
  );
}


/*
=====================================================
REJECT HOSPITAL
=====================================================
*/

export function rejectHospital(
  hospitalId
) {
  return updateHospital(
    hospitalId,
    {
      status: "rejected",
    }
  );
}


/*
=====================================================
DELETE HOSPITAL
=====================================================
*/

export function deleteHospital(
  hospitalId
) {
  const hospitals = getHospitals();

  const filtered =
    hospitals.filter(
      (hospital) =>
        hospital.id !== hospitalId
    );

  saveHospitals(filtered);

  const current =
    getCurrentHospital();

  if (
    current &&
    current.id === hospitalId
  ) {
    logoutHospital();
  }

  return true;
}
const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

/* Generic API request */
const apiRequest = async (
  endpoint,
  options = {}
) => {
  try {
    const response = await fetch(
      `${API_URL}${endpoint}`,
      {
        headers: {
          "Content-Type":
            "application/json",
          ...options.headers,
        },
        ...options,
      }
    );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Something went wrong"
      );
    }

    return data;
  } catch (error) {
    console.error(
      "API Error:",
      error.message
    );

    throw error;
  }
};

/* -----------------------------
   AUTHENTICATION
----------------------------- */

export const loginUser = (
  email,
  password
) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
    }),
  });
};

export const registerUser = (
  userData
) => {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

/* -----------------------------
   MEDICINES
----------------------------- */

export const getMedicines = () => {
  return apiRequest("/medicines");
};

export const getMedicineById = (id) => {
  return apiRequest(
    `/medicines/${id}`
  );
};

export const addMedicine = (
  medicine
) => {
  return apiRequest("/medicines", {
    method: "POST",
    body: JSON.stringify(medicine),
  });
};

export const updateMedicine = (
  id,
  medicine
) => {
  return apiRequest(
    `/medicines/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(medicine),
    }
  );
};

export const deleteMedicine = (
  id
) => {
  return apiRequest(
    `/medicines/${id}`,
    {
      method: "DELETE",
    }
  );
};

/* -----------------------------
   HOSPITALS
----------------------------- */

export const getHospitals = () => {
  return apiRequest("/hospitals");
};

export const getHospitalById = (
  id
) => {
  return apiRequest(
    `/hospitals/${id}`
  );
};

/* -----------------------------
   REQUIREMENTS
----------------------------- */

export const getRequirements = () => {
  return apiRequest(
    "/requirements"
  );
};

export const addRequirement = (
  requirement
) => {
  return apiRequest(
    "/requirements",
    {
      method: "POST",
      body: JSON.stringify(
        requirement
      ),
    }
  );
};

export const updateRequirement = (
  id,
  requirement
) => {
  return apiRequest(
    `/requirements/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(
        requirement
      ),
    }
  );
};

/* -----------------------------
   TRANSFERS
----------------------------- */

export const getTransfers = () => {
  return apiRequest("/transfers");
};

export const createTransfer = (
  transfer
) => {
  return apiRequest(
    "/transfers",
    {
      method: "POST",
      body: JSON.stringify(transfer),
    }
  );
};

export const updateTransferStatus = (
  id,
  status
) => {
  return apiRequest(
    `/transfers/${id}/status`,
    {
      method: "PUT",
      body: JSON.stringify({
        status,
      }),
    }
  );
};

/* -----------------------------
   ALERTS
----------------------------- */

export const getAlerts = () => {
  return apiRequest("/alerts");
};

export const markAlertAsRead = (
  id
) => {
  return apiRequest(
    `/alerts/${id}/read`,
    {
      method: "PUT",
    }
  );
};

/* -----------------------------
   DASHBOARD
----------------------------- */

export const getDashboardStats =
  () => {
    return apiRequest(
      "/dashboard/stats"
    );
  };

/* -----------------------------
   SEARCH
----------------------------- */

export const searchMedicines = (
  query
) => {
  return apiRequest(
    `/medicines/search?q=${encodeURIComponent(
      query
    )}`
  );
};

export default apiRequest;
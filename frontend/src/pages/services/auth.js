import {
  loginUser,
  registerUser,
} from "./api";

/* Login */
export const login = async (
  email,
  password
) => {
  const data = await loginUser(
    email,
    password
  );

  if (data.token) {
    localStorage.setItem(
      "medstock_token",
      data.token
    );
  }

  if (data.user) {
    localStorage.setItem(
      "medstock_user",
      JSON.stringify(data.user)
    );
  }

  return data;
};

/* Register */
export const register = async (
  userData
) => {
  const data = await registerUser(
    userData
  );

  if (data.token) {
    localStorage.setItem(
      "medstock_token",
      data.token
    );
  }

  if (data.user) {
    localStorage.setItem(
      "medstock_user",
      JSON.stringify(data.user)
    );
  }

  return data;
};

/* Get saved token */
export const getToken = () => {
  return localStorage.getItem(
    "medstock_token"
  );
};

/* Get saved user */
export const getCurrentUser = () => {
  const user =
    localStorage.getItem(
      "medstock_user"
    );

  if (!user) {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
};

/* Check login status */
export const isAuthenticated = () => {
  return Boolean(getToken());
};

/* Logout */
export const logout = () => {
  localStorage.removeItem(
    "medstock_token"
  );

  localStorage.removeItem(
    "medstock_user"
  );
};

/* Clear everything */
export const clearAuth = () => {
  logout();
};

export default {
  login,
  register,
  logout,
  getToken,
  getCurrentUser,
  isAuthenticated,
};
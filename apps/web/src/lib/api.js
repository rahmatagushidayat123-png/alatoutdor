const API_URL = import.meta.env.VITE_API_URL || "/api";
const TOKEN_KEY = "kulmitala_token";
const USER_KEY = "kulmitala_user";

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.");
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(payload?.message || "Permintaan ke server gagal");
    error.status = response.status;
    if (response.status === 401 && token && !path.startsWith("/auth/")) {
      window.dispatchEvent(new Event("session-expired"));
    }
    throw error;
  }
  if (payload === null) throw new Error("Respons server tidak valid. Periksa koneksi API.");
  return payload;
}

function saveSession(payload) {
  localStorage.setItem(TOKEN_KEY, payload.token);
  localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
  return payload.user;
}

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
};

export const hasSession = () => Boolean(localStorage.getItem(TOKEN_KEY));

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const login = async (email, password) => saveSession(await request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }));
export const register = async (data) => saveSession(await request("/auth/register", { method: "POST", body: JSON.stringify(data) }));
export const getProfile = () => request("/auth/profile");
export const getProducts = () => request("/products");
export const getOrders = () => request("/orders");
export const createOrder = (data) => request("/orders", { method: "POST", body: JSON.stringify(data) });
export const updateOrderStatus = (id, status) => request(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
export const verifyPayment = (id, status) => request(`/orders/${id}/payment`, { method: "PATCH", body: JSON.stringify({ status }) });
export const updateStock = (productId, quantity) => request(`/stock/${productId}`, { method: "PUT", body: JSON.stringify({ quantity }) });

export { API_URL };

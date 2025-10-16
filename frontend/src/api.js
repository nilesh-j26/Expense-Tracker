// ✅ Base API URL (switches automatically for local or production)
const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// ✅ Generic request handler
async function request(path, options = {}) {
  try {
    const res = await fetch(API_BASE + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || res.statusText);
    }

    // Try to parse JSON response safely
    const data = await res.json().catch(() => ({}));
    return data;
  } catch (err) {
    console.error("❌ API Request Error:", err.message);
    throw err;
  }
}

// ✅ Exported API helper methods
export const api = {
  get: (path) => request(path),
  post: (path, body) =>
    request(path, { method: "POST", body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: "DELETE" }),
};

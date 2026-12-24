// Live site: "/api" is forwarded to the Render backend by vercel.json.
// Local development: calls the backend on your own computer.
const BASE = import.meta.env.PROD ? "/api" : import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default async function api(path, method = "GET", body) {
  const token = localStorage.getItem("token");
  const res = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: "Bearer " + token })
    },
    body: body && JSON.stringify(body)
  });
  const data = await res.json().catch(() => {
    throw new Error("The server is starting. Wait a minute and try again.");
  });
  if (!res.ok) throw new Error(data.message);
  return data;
}
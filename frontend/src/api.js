// change this one line to point at a different backend
// use "http://localhost:5000/api" if you run the backend on your own machine
const BASE = "http://10.1.152.30:5000/api";

async function hit(path, options) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error((data && data.message) || "Something went wrong");
  }
  return data;
}


export const api = {
  get: (path) => hit(path),
  post: (path, body) => hit(path, { method: "POST", body: JSON.stringify(body) }),
  put: (path, body) => hit(path, { method: "PUT", body: JSON.stringify(body) }),
  del: (path) => hit(path, { method: "DELETE" }),
};

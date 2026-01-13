const BASE = "http://localhost:8000";

export const getMembers = () =>
  fetch(`${BASE}/member-details`).then(r => r.json());

export const addMember = (data) =>
  fetch(`${BASE}/member-details`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const updateMember = (id, data) =>
  fetch(`${BASE}/member-details/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const deleteMember = (id) =>
  fetch(`${BASE}/member-details/${id}`, {
    method: "DELETE"
  });

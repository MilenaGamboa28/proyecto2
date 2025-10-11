// src/services/api.js

const BASE_URL = "http://127.0.0.1:8001"; // Dirección del backend (FastAPI)

// 📋 Obtener todos los registros
export async function fetchData(endpoint) {
  const res = await fetch(`${BASE_URL}/${endpoint}`);
  if (!res.ok) throw new Error(`Error al obtener datos de ${endpoint}`);
  return res.json();
}

// ➕ Crear un registro
export async function createData(endpoint, data) {
  const res = await fetch(`${BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error al crear registro en ${endpoint}`);
  return res.json();
}

// ✏️ Actualizar un registro
export async function updateData(endpoint, id, data) {
  const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error al actualizar registro en ${endpoint}`);
  return res.json();
}

// 🗑️ Eliminar un registro
export async function deleteData(endpoint, id) {
  const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`Error al eliminar registro en ${endpoint}`);
  return res.json();
}

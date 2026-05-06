const API_URL = "http://localhost:3000/emails";

/**
 * @typedef {Object} EmailPayload
 * @property {string} nombre
 * @property {string} email
 * @property {boolean} suscripto
 */

/**
 * Ejecuta una peticion HTTP y normaliza la respuesta.
 * @param {string} url
 * @param {RequestInit} [options]
 * @returns {Promise<any|null>}
 */
async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("Error en la solicitud a la API.");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

/**
 * Obtiene todos los emails.
 * @returns {Promise<any[]>}
 */
export function getEmails() {
  return request(API_URL);
}

/**
 * Crea un email.
 * @param {EmailPayload} payload
 * @returns {Promise<any>}
 */
export function createEmail(payload) {
  return request(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

/**
 * Actualiza un email por id.
 * @param {string|number} id
 * @param {EmailPayload} payload
 * @returns {Promise<any>}
 */
export function updateEmail(id, payload) {
  return request(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

/**
 * Elimina un email por id.
 * @param {string|number} id
 * @returns {Promise<null>}
 */
export function deleteEmail(id) {
  return request(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}

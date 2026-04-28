const API_URL = "http://localhost:3002/emails";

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

export function getEmails() {
  return request(API_URL);
}

export function createEmail(payload) {
  return request(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

export function updateEmail(id, payload) {
  return request(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

export function deleteEmail(id) {
  return request(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}

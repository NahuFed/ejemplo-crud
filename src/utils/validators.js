/**
 * @typedef {Object} EmailPayload
 * @property {string} nombre
 * @property {string} email
 * @property {boolean} suscripto
 */

/**
 * Valida el payload del formulario.
 * Devuelve un mensaje de error si hay problemas o null si es valido.
 * @param {EmailPayload} data
 * @returns {string|null}
 */
export function validateEmailPayload(data) {
  if (!data.nombre.trim()) return "El nombre es obligatorio.";
  if (!data.email.trim()) return "El email es obligatorio.";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email)) return "El email no tiene un formato valido.";

  return null;
}

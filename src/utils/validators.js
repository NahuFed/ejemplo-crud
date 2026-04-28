export function validateEmailPayload(data) {
  if (!data.nombre.trim()) return "El nombre es obligatorio.";
  if (!data.email.trim()) return "El email es obligatorio.";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email)) return "El email no tiene un formato valido.";

  return null;
}

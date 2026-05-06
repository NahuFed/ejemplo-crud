import { createEmail, deleteEmail, getEmails, updateEmail } from "./api/emailsApi.js";
import {
  bindCancel,
  bindFormSubmit,
  bindListActions,
  clearMessage,
  getEditingId,
  getFormData,
  renderRows,
  setCreateMode,
  setEditMode,
  showMessage
} from "./ui/emailsUI.js";
import { validateEmailPayload } from "./utils/validators.js";

/**
 * @typedef {Object} EmailItem
 * @property {string|number} id
 * @property {string} nombre
 * @property {string} email
 * @property {boolean} suscripto
 */

/** @type {EmailItem[]} */
let emails = [];

/**
 * Carga emails desde la API y refresca la tabla en pantalla.
 * Esta función obtiene todos los registros de emails desde el servidor,
 * actualiza el array local y renderiza las filas en la tabla HTML.
 * Si ocurre un error durante la carga, muestra un mensaje de error.
 * @returns {Promise<void>}
 */
async function loadEmails() {
  clearMessage();

  try {
    emails = await getEmails();
    renderRows(emails);
  } catch (error) {
    showMessage(error.message || "No se pudo cargar la lista.", "error");
  }
}

/**
 * Maneja el submit del formulario para crear o actualizar un registro.
 * Valida los datos ingresados. Si es modo edición (editingId existe),
 * actualiza el registro en la API. Si es modo creación, crea un nuevo registro.
 * Después de guardar exitosamente, recarga la lista de emails y limpia el formulario.
 * @param {SubmitEvent} event - Evento del formulario
 * @returns {Promise<void>}
 */
async function onFormSubmit(event) {
  event.preventDefault();

  const payload = getFormData();
  const validationError = validateEmailPayload(payload);
  if (validationError) {
    showMessage(validationError, "error");
    return;
  }

  const editingId = getEditingId();
//falsy si es null, undefined, "", 0, false. En este caso, si editingId es falsy, se interpreta como modo creación.
  try {
    if (editingId) {
      await updateEmail(editingId, payload);
      showMessage("Email actualizado correctamente.");
    } else {
      await createEmail(payload);
      showMessage("Email creado correctamente.");
    }

    setCreateMode();
    await loadEmails();
  } catch (error) {
    showMessage(error.message || "No se pudo guardar el email.", "error");
  }
}

/**
 * Cancela la edición actual y devuelve el formulario a modo creación.
 * Limpia los campos del formulario y los valida de nuevo.
 * Muestra un mensaje informando que la edición fue cancelada.
 * @returns {void}
 */
function onCancelClick() {
  setCreateMode();
  showMessage("Edicion cancelada.");
}

/**
 * Maneja acciones de la tabla usando delegación de eventos.
 * 
 * EVENT PROPAGATION:
 * Este manejador usa event bubbling (propagación de eventos).
 * Cuando se hace clic en un botón dentro del tbody, el evento bubbles (sube)
 * hacia elementos padres. El addEventListener en el tbody captura estos eventos.
 * Usamos event.target.closest("button") para identificar el botón original sin
 * importar qué elemento recibió el clic. Si no es un botón, la función retorna.
 * 
 * Este patrón es más eficiente que agregar manejadores individuales a cada botón,
 * porque solo requiere UN listener en lugar de múltiples, y funciona incluso
 * para botones agregados dinámicamente al DOM.
 * 
 * @param {MouseEvent} event - Evento del clic que burbuja desde el tbody
 * @returns {Promise<void>}
 */
async function onListClick(event) {
  /** @type {HTMLButtonElement|null} */
  const button = event.target.closest("button");
  if (!button) return;

  // Obtiene el ID y la acción del dataset del botón
  const id = button.dataset.id;
  const action = button.dataset.action;
  if (!id || !action) return;

  // Modo EDICIÓN: busca el email y carga sus datos en el formulario
  if (action === "edit") {
    const selected = emails.find((item) => String(item.id) === String(id));

    if (!selected) {
      showMessage("No se encontro el registro.", "error");
      return;
    }

    setEditMode(selected);
    clearMessage();
    return;
  }

  // Modo ELIMINACIÓN: solicita confirmación y elimina el email de la API
  if (action === "delete") {
    const confirmed = window.confirm("Estas seguro de eliminar este email?");
    if (!confirmed) return;

    try {
      await deleteEmail(id);
      showMessage("Email eliminado correctamente.");

      if (String(getEditingId()) === String(id)) {
        setCreateMode();
      }

      await loadEmails();
    } catch (error) {
      showMessage(error.message || "No se pudo eliminar el email.", "error");
    }
  }
}

bindFormSubmit(onFormSubmit);
bindCancel(onCancelClick);
bindListActions(onListClick);

setCreateMode();
loadEmails();

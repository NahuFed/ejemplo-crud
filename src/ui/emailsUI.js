const form = document.getElementById("email-form");
const formTitle = document.getElementById("form-title");
const idInput = document.getElementById("email-id");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const suscriptoInput = document.getElementById("suscripto");
const cancelBtn = document.getElementById("cancel-btn");
const messageEl = document.getElementById("message");
const emailsList = document.getElementById("emails-list");
const totalEmailsEl = document.getElementById("total-emails");

/**
 * @typedef {Object} EmailPayload
 * @property {string} nombre
 * @property {string} email
 * @property {boolean} suscripto
 */

/**
 * @typedef {Object} EmailItem
 * @property {string|number} id
 * @property {string} nombre
 * @property {string} email
 * @property {boolean} suscripto
 */

/**
 * Enlaza el submit del formulario con el handler del controlador.
 * @param {(event: SubmitEvent) => void|Promise<void>} handler
 * @returns {void}
 */
export function bindFormSubmit(handler) {
  form.addEventListener("submit", handler);
}

/**
 * Enlaza el click del boton cancelar.
 * @param {(event: MouseEvent) => void} handler
 * @returns {void}
 */
export function bindCancel(handler) {
  cancelBtn.addEventListener("click", handler);
}

/**
 * Enlaza los clicks de la tabla (delegacion de eventos).
 * @param {(event: MouseEvent) => void|Promise<void>} handler
 * @returns {void}
 */
export function bindListActions(handler) {
  emailsList.addEventListener("click", handler);
}

/**
 * Toma el estado actual del formulario y lo devuelve como payload.
 * @returns {EmailPayload}
 */
export function getFormData() {
  return {
    nombre: nombreInput.value.trim(),
    email: emailInput.value.trim(),
    suscripto: suscriptoInput.checked
  };
}

/**
 * Obtiene el id del registro en edicion.
 * @returns {string}
 */
export function getEditingId() {
  return idInput.value;
}

/**
 * Muestra un mensaje de estado al usuario.
 * @param {string} text
 * @param {"ok"|"error"} [type="ok"]
 * @returns {void}
 */
export function showMessage(text, type = "ok") {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

/**
 * Limpia el area de mensajes.
 * @returns {void}
 */
export function clearMessage() {
  messageEl.textContent = "";
  messageEl.className = "message";
}

/**
 * Configura el formulario para crear un nuevo registro.
 * @returns {void}
 */
export function setCreateMode() {
  form.reset();
  idInput.value = "";
  suscriptoInput.checked = true;
  formTitle.textContent = "Agregar email";
  cancelBtn.hidden = true;
}

/**
 * Configura el formulario para editar un registro existente.
 * @param {EmailItem} emailItem
 * @returns {void}
 */
export function setEditMode(emailItem) {
  idInput.value = emailItem.id;
  nombreInput.value = emailItem.nombre;
  emailInput.value = emailItem.email;
  suscriptoInput.checked = Boolean(emailItem.suscripto);
  formTitle.textContent = "Editar email";
  cancelBtn.hidden = false;
}

/**
 * Renderiza todas las filas de la tabla.
 * @param {EmailItem[]} emailItems
 * @returns {void}
 */
export function renderRows(emailItems) {
  totalEmailsEl.textContent = `Total: ${emailItems.length}`;

  if (emailItems.length === 0) {
    emailsList.innerHTML = '<tr><td colspan="4">No hay emails cargados.</td></tr>';
    return;
  }

  emailsList.innerHTML = emailItems
    .map((item) => {
      const statusClass = item.suscripto ? "on" : "off";
      const statusText = item.suscripto ? "Si" : "No";

      return `
        <tr>
          <td>${item.nombre}</td>
          <td>${item.email}</td>
          <td><span class="status ${statusClass}">${statusText}</span></td>
          <td>
            <div class="action-buttons">
              <button type="button" data-action="edit" data-id="${item.id}">Editar</button>
              <button type="button" class="warn" data-action="delete" data-id="${item.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

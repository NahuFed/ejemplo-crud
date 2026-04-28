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

export function bindFormSubmit(handler) {
  form.addEventListener("submit", handler);
}

export function bindCancel(handler) {
  cancelBtn.addEventListener("click", handler);
}

export function bindListActions(handler) {
  emailsList.addEventListener("click", handler);
}

export function getFormData() {
  return {
    nombre: nombreInput.value.trim(),
    email: emailInput.value.trim(),
    suscripto: suscriptoInput.checked
  };
}

export function getEditingId() {
  return idInput.value;
}

export function showMessage(text, type = "ok") {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

export function clearMessage() {
  messageEl.textContent = "";
  messageEl.className = "message";
}

export function setCreateMode() {
  form.reset();
  idInput.value = "";
  suscriptoInput.checked = true;
  formTitle.textContent = "Agregar email";
  cancelBtn.hidden = true;
}

export function setEditMode(emailItem) {
  idInput.value = emailItem.id;
  nombreInput.value = emailItem.nombre;
  emailInput.value = emailItem.email;
  suscriptoInput.checked = Boolean(emailItem.suscripto);
  formTitle.textContent = "Editar email";
  cancelBtn.hidden = false;
}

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

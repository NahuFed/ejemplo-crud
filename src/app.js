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

let emails = [];

async function loadEmails() {
  clearMessage();

  try {
    emails = await getEmails();
    renderRows(emails);
  } catch (error) {
    showMessage(error.message || "No se pudo cargar la lista.", "error");
  }
}

async function onFormSubmit(event) {
  event.preventDefault();

  const payload = getFormData();
  const validationError = validateEmailPayload(payload);
  if (validationError) {
    showMessage(validationError, "error");
    return;
  }

  const editingId = getEditingId();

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

function onCancelClick() {
  setCreateMode();
  showMessage("Edicion cancelada.");
}

async function onListClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;
  if (!id || !action) return;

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

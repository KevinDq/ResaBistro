export function showError(element, message) {
  element.textContent = message;
  element.style.color = "crimson";
}

export function showSuccess(element, message) {
  element.textContent = message;
  element.style.color = "green";
}

export function clearMessage(element) {
  element.textContent = "";
}

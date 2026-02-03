import { TIME_SLOTS, getUnavailableSlots } from "../services/reservation.js";

export function updateTimeSlots(selectElement, date) {
  selectElement.innerHTML = '<option value="">-- Choisir une heure --</option>';

  if (!date) return;

  const unavailable = getUnavailableSlots(date);

  TIME_SLOTS.forEach(time => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;

    if (unavailable.includes(time)) {
      option.disabled = true;
      option.textContent += " (complet)";
    }

    selectElement.appendChild(option);
  });
}

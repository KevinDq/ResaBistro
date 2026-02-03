import {
  isNotEmpty,
  isValidEmail,
  isValidPhone,
  isValidSeats
} from "./utils/validators.js";

import {
  showError,
  showSuccess,
  clearMessage
} from "./ui/messages.js";

import { isSlotAvailable, createReservation } from "./services/reservation.js";
import { saveReservation } from "./services/storage.js";

import { showRecap } from "./ui/recap.js";

import { getLastReservation } from "./services/storage.js";

import { updateTimeSlots } from "./ui/timeSlots.js";


document.addEventListener("DOMContentLoaded", () => {
  const recapSection = document.getElementById("reservation-recap");
    if (recapSection) {
    recapSection.hidden = true;
    }  
  const form = document.getElementById("reservation-form");
  const message = document.getElementById("form-message");
  const checkBtn = document.getElementById("check-availability");
  

  const dateInput = document.getElementById("date");
  const timeSelect = document.getElementById("time");

  dateInput.addEventListener("change", () => {
  updateTimeSlots(timeSelect, dateInput.value);
  });

  const shouldShowRecap = localStorage.getItem("showRecap");

  if (shouldShowRecap) {
    const lastReservation = getLastReservation();
    if (lastReservation) {
      showRecap(lastReservation);
    }

    localStorage.removeItem("showRecap");
  }

  if (!form) return;

  checkBtn.addEventListener("click", () => {
  clearMessage(message);

  const data = getFormData(form);
  const error = validateForm(data);

  if (error) {
    showError(message, error);
    return;
  }

  if (!isSlotAvailable(data.date, data.time)) {
    showError(message, "Ce créneau n’est plus disponible ❌");
    return;
  }

  showSuccess(message, "Créneau disponible ✅");
  });


  form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearMessage(message);

  const data = getFormData(form);
  const error = validateForm(data);

  if (error) {
    showError(message, error);
    return;
  }

  if (!isSlotAvailable(data.date, data.time)) {
    showError(message, "Ce créneau vient d’être réservé.");
    return;
  }

  const reservation = createReservation(data);
  saveReservation(reservation);

  localStorage.setItem("showRecap", "true");

  showSuccess(message, "Réservation confirmée 🎉");
  showRecap(reservation);

  form.reset();
  });

});

function validateForm(data) {
  if (!isNotEmpty(data.date) || !isNotEmpty(data.time)) {
    return "Veuillez sélectionner une date et une heure.";
  }

  if (!isValidSeats(data.seats)) {
    return "Nombre de personnes invalide.";
  }

  if (!isNotEmpty(data.name)) {
    return "Le nom est obligatoire.";
  }

  if (!isValidPhone(data.phone)) {
    return "Numéro de téléphone invalide.";
  }

  if (!isValidEmail(data.email)) {
    return "Adresse email invalide.";
  }

  return null;
}

function getFormData(form) {
  return {
    date: form.date.value,
    time: form.time.value,
    seats: Number(form.seats.value),
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    email: form.email.value.trim(),
  };
}

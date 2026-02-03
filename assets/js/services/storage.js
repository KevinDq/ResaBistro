const STORAGE_KEY = "reservations";

export function getReservations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveReservation(reservation) {
  const reservations = getReservations();
  reservations.push(reservation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

export function getLastReservation() {
  const reservations = getReservations();
  return reservations[reservations.length - 1];
}
import { getReservations } from "./storage.js";

export function isSlotAvailable(date, time) {
  const reservations = getReservations();
  return !reservations.some(
    r => r.date === date && r.time === time
  );
}

export function createReservation(data) {
  return {
    id: Date.now(),
    date: data.date,
    time: data.time,
    seats: data.seats,
    name: data.name,
    phone: data.phone,
    email: data.email
  };
}

export const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30",
  "19:00", "19:30", "20:00", "20:30", "21:00"
];

export function getUnavailableSlots(date) {
  const reservations = getReservations();
  return reservations
    .filter(r => r.date === date)
    .map(r => r.time);
}
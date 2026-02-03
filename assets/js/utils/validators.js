export function isNotEmpty(value) {
  return value.trim() !== "";
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone) {
  return phone.length >= 8;
}

export function isValidSeats(seats) {
  return Number.isInteger(seats) && seats > 0;
}

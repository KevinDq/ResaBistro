export function showRecap(reservation) {
  document.getElementById("recap-date").textContent = reservation.date;
  document.getElementById("recap-time").textContent = reservation.time;
  document.getElementById("recap-seats").textContent = reservation.seats;
  document.getElementById("recap-name").textContent = reservation.name;
  document.getElementById("recap-phone").textContent = reservation.phone;
  document.getElementById("recap-email").textContent = reservation.email;

  document.getElementById("reservation-recap").hidden = false;
}

const start = new Date(2019, 0, 9, 7, 50);
const now = new Date();

let cursor = new Date(start);
let years = 0;
let months = 0;

while (true) {
  const next = new Date(cursor);
  next.setFullYear(next.getFullYear() + 1);
  if (next > now) break;
  cursor = next;
  years++;
}

while (true) {
  const next = new Date(cursor);
  next.setMonth(next.getMonth() + 1);
  if (next > now) break;
  cursor = next;
  months++;
}

const days = Math.floor((now - cursor) / (1000 * 60 * 60 * 24));

document.querySelector("#calcYear").textContent =
  `${years} years, ${months} months, ${days} days`;

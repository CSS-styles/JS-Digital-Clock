/* -------------------------------
   1. GET HTML ELEMENTS
   Grab the spots where time and date will appear
--------------------------------- */
const timeEl = document.getElementById("time"); // Time display
const dateEl = document.getElementById("date"); // Date display
/* -------------------------------
   2. CREATE ARRAYS FOR DAYS & MONTHS
   Store names so we can show full day and month names
--------------------------------- */
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/* -------------------------------
   3. FORMAT FUNCTION
   Add a leading zero for numbers < 10
   Example: 5 → 05
--------------------------------- */
function format(t) {
  return t < 10 ? "0" + t : t;
}
/* -------------------------------
   4. MAIN CLOCK FUNCTION
   Update the time and date every second
--------------------------------- */
function updateClock() {
  const now = new Date(); // Current date & time

  // Extract hours, minutes, seconds
  const hours = format(now.getHours());
  const minutes = format(now.getMinutes());
  const seconds = format(now.getSeconds());

  // Show the time in the HTML
  timeEl.textContent = `${hours}:${minutes}:${seconds}`;

  // Extract day, date, month, year
  const day = days[now.getDay()];
  const date = now.getDate();
  const month = months[now.getMonth()];
  const year = now.getFullYear();

  // Show the date in the HTML
  dateEl.textContent = `${day}, ${month} ${date}, ${year}`;
}
/* -------------------------------
   5. INITIAL CALL
   Show the time immediately when page loads
--------------------------------- */
updateClock();
/* -------------------------------
   6. AUTOMATIC UPDATES
   Refresh the clock every 1 second
--------------------------------- */
setInterval(updateClock, 1000);

const appointmentEvents = require('../events/appointmentEvents');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const now = () => new Date().toISOString();

// Simulated SMS reminder (2 seconds). Errors are caught and logged so the server never crashes.
appointmentEvents.on('appointment-booked', async ({ appointmentNo, doctorName, date, timeSlot }) => {
  try {
    console.log(`${now()} [REMINDER] start: SMS for ${appointmentNo}`);
    await delay(2000);
    const day = new Date(date).toISOString().slice(0, 10);
    console.log(`${now()} [REMINDER] done: ${appointmentNo} with ${doctorName} on ${day} at ${timeSlot}`);
  } catch (err) {
    console.error(`${now()} [REMINDER] failed for ${appointmentNo}:`, err.message);
  }
});

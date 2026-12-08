const EventEmitter = require('events');

class AppointmentEvents extends EventEmitter {}

// Single shared instance used by routes (emit) and listeners (on)
const appointmentEvents = new AppointmentEvents();

// An 'error' event with no listener would crash Node; log it instead
appointmentEvents.on('error', (err) => console.error('[EVENT ERROR]', err.message));

module.exports = appointmentEvents;

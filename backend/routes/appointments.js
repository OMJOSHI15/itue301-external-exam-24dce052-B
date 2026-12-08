const express = require('express');
const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');
const appointmentEvents = require('../events/appointmentEvents');
const { STATUS_FLOW, calcFee, toUtcMidnight } = require('../utils/constants');

const router = express.Router();

const badId = (res) => res.status(400).json({ success: false, message: 'Invalid appointment id' });
const generateAppointmentNo = () => `MS${Date.now()}${Math.floor(100 + Math.random() * 900)}`;

// POST /api/v1/appointments  (patient) - book
router.post('/', authGuard, authorize('patient'), validateAppointment, async (req, res) => {
  const { doctorId, timeSlot, visitType = 'in-person' } = req.body;
  const date = toUtcMidnight(req.body.date);

  // (a) doctor must exist and be available
  const doctor = await Doctor.findById(doctorId);
  if (!doctor || !doctor.isAvailable) {
    return res.status(400).json({ success: false, message: 'Doctor does not exist or is not available' });
  }

  // (b) slot clash: same doctor, date and slot, not cancelled
  const clash = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' } });
  if (clash) {
    return res.status(409).json({
      success: false,
      message: `Dr. ${doctor.name} is already booked at ${timeSlot} on ${date.toISOString().slice(0, 10)}`,
    });
  }

  // (c) fee computed on the server, client fee ignored; (d) unique appointmentNo; (e) save
  const appointment = await Appointment.create({
    appointmentNo: generateAppointmentNo(),
    patientId: req.user.id,
    doctorId,
    date,
    timeSlot,
    visitType,
    fee: calcFee(doctor.consultationFee, visitType),
  });

  res.status(201).json({ success: true, data: appointment });

  // Fire-and-forget: the 201 above is already sent, the reminder runs in the background
  appointmentEvents.emit('appointment-booked', {
    appointmentNo: appointment.appointmentNo,
    doctorName: doctor.name,
    date,
    timeSlot,
  });
});

// GET /api/v1/appointments/my  (patient) - newest first, with doctor name + specialization
router.get('/my', authGuard, authorize('patient'), async (req, res) => {
  const appointments = await Appointment.find({ patientId: req.user.id })
    .sort({ date: -1, timeSlot: -1 })
    .populate('doctorId', 'name specialization');
  res.json({ success: true, count: appointments.length, data: appointments });
});

// PATCH /api/v1/appointments/:id/cancel  (owner only) - only from "booked"
router.patch('/:id/cancel', authGuard, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return badId(res);

  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
  if (appointment.patientId.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: 'You can only cancel your own appointments' });
  }
  if (appointment.status !== 'booked') {
    return res.status(400).json({ success: false, message: `Cannot cancel an appointment that is ${appointment.status}` });
  }

  appointment.status = 'cancelled';
  await appointment.save();
  await appointment.populate('doctorId', 'name specialization');
  res.json({ success: true, data: appointment });
});

// PATCH /api/v1/appointments/:id/status  (doctor) - forward only, one step at a time
// Body { "status": "checked-in" } is optional; without it the appointment moves to the next status.
router.patch('/:id/status', authGuard, authorize('doctor'), async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return badId(res);

  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });

  const currentIndex = STATUS_FLOW.indexOf(appointment.status);
  const next = STATUS_FLOW[currentIndex + 1];
  const requested = (req.body && req.body.status) || next;

  if (currentIndex === -1 || !next || requested !== next) {
    return res.status(400).json({
      success: false,
      message: `Invalid status change: ${appointment.status} -> ${requested}. Allowed next status: ${next || 'none'}`,
    });
  }

  appointment.status = next;
  await appointment.save();
  res.json({ success: true, data: appointment });
});

module.exports = router;

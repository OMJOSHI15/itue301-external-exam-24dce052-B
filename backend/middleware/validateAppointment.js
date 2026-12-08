const mongoose = require('mongoose');
const { TIME_SLOTS, VISIT_TYPES, toUtcMidnight } = require('../utils/constants');

// Validates the POST /appointments body and returns 400 before any database call
module.exports = function validateAppointment(req, res, next) {
  const { doctorId, date, timeSlot, visitType = 'in-person' } = req.body || {};
  const errors = [];

  if (!mongoose.isValidObjectId(doctorId)) errors.push('doctorId must be a valid ObjectId');

  if (!date || isNaN(new Date(date))) {
    errors.push('date must be a valid date (YYYY-MM-DD)');
  } else if (toUtcMidnight(date) < toUtcMidnight(new Date())) {
    errors.push('date cannot be in the past');
  }

  if (!TIME_SLOTS.includes(timeSlot)) errors.push(`timeSlot must be one of: ${TIME_SLOTS.join(', ')}`);
  if (!VISIT_TYPES.includes(visitType)) errors.push(`visitType must be one of: ${VISIT_TYPES.join(', ')}`);

  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join('; '), errors });
  }
  next();
};

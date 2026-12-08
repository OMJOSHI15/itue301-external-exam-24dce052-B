const express = require('express');
const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const cache = require('../utils/cache');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();
const CACHE_KEY = 'doctors:all';

// GET /api/v1/doctors  (public) - cached 60s, X-Cache: HIT | MISS
router.get('/', async (req, res) => {
  const cached = cache.get(CACHE_KEY);
  if (cached) {
    res.set('X-Cache', 'HIT');
    return res.json(cached);
  }
  const doctors = await Doctor.find().sort({ name: 1 }).lean();
  const body = { success: true, count: doctors.length, data: doctors };
  cache.set(CACHE_KEY, body);
  res.set('X-Cache', 'MISS');
  res.json(body);
});

// PATCH /api/v1/doctors/:id  (doctor) - toggle isAvailable, then invalidate the cache
router.patch('/:id', authGuard, authorize('doctor'), async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid doctor id' });
  }
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });

  doctor.isAvailable = !doctor.isAvailable;
  await doctor.save();
  cache.del(CACHE_KEY); // next GET is a MISS and shows the new availability

  res.json({ success: true, data: doctor });
});

module.exports = router;

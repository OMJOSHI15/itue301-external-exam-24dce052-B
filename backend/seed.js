// Seeds 3 doctors (one unavailable) and a doctor login account. Run: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  if ((await Doctor.countDocuments()) === 0) {
    await Doctor.insertMany([
      { name: 'Dr. Asha Mehta', specialization: 'General Physician', consultationFee: 500, isAvailable: true },
      { name: 'Dr. Rohan Shah', specialization: 'Cardiologist', consultationFee: 1200, isAvailable: true },
      { name: 'Dr. Neha Patel', specialization: 'Dermatologist', consultationFee: 800, isAvailable: false },
    ]);
    console.log('Seeded 3 doctors');
  } else {
    console.log('Doctors already exist, skipped');
  }

  // Doctor login account: role set directly in the database (register always makes patients)
  if (!(await User.findOne({ email: 'doctor@medislot.com' }))) {
    await User.create({
      name: 'Dr. Asha Mehta',
      email: 'doctor@medislot.com',
      password: await bcrypt.hash('doctor123', 10),
      phone: '9876543210',
      role: 'doctor',
    });
    console.log('Created doctor login: doctor@medislot.com / doctor123');
  }

  const doctors = await Doctor.find().lean();
  doctors.forEach((d) => console.log(`${d._id}  ${d.name}  ₹${d.consultationFee}  available=${d.isAvailable}`));
  await mongoose.disconnect();
})().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});

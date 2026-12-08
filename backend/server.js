require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/requestLogger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Register the reminder listener once at server start
require('./listeners/reminderListener');

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger); // global: every request is logged

app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/doctors', require('./routes/doctors'));
app.use('/api/v1/appointments', require('./routes/appointments'));

app.use(notFound);     // unknown routes -> 404 JSON
app.use(errorHandler); // registered last

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`MediSlot API running on http://localhost:${PORT}/api/v1`));
});

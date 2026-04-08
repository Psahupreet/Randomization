const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const path = require('path');

const authRoutes = require('./routes/auth');
const sqmRoutes = require('./routes/sqm');
const spbRoutes = require('./routes/spb');
const labRoutes = require('./routes/lab');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());
// Uploaded photos are stored under `server/src/uploads/...`
// so expose them here as `/uploads/...`.
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/sqm', sqmRoutes);
app.use('/api/spb', spbRoutes);
app.use('/api/lab', labRoutes);
app.use('/api/admin', adminRoutes);

// data file route for dropdowns
app.get('/api/options', (req, res) => {
  const options = require('./data/options.json');
  res.json(options);
});

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=> {
  console.log('Mongo connected');
  app.listen(PORT, ()=> console.log('Server running on', PORT));
}).catch(err => {
  console.error('Mongo connect error', err);
});
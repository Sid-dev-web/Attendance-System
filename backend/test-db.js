require('dotenv').config();
const mongoose = require('mongoose');

console.log('URI loaded:', process.env.MONGO_URI ? 'yes' : 'NO (.env not found)');

mongoose.connect(process.env.MONGO_URI)
  .then(() => { console.log('CONNECTED OK'); process.exit(); })
  .catch(e => { console.log('ERROR:', e.message); process.exit(); });
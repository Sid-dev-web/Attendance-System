require('dotenv').config();
const mongoose = require('mongoose'), bcrypt = require('bcryptjs');
const User = require('./models/User');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  const p = await bcrypt.hash('123456', 10);
  await User.insertMany([
    { name: 'HR Admin', email: 'hr@test.com', password: p, role: 'hr' },
    { name: 'Amit', email: 'amit@test.com', password: p },
    { name: 'Riya', email: 'riya@test.com', password: p }
  ]);
  console.log('Seeded'); process.exit();
})();
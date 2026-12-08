const r = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

const sign = u => jwt.sign({ id: u._id, role: u.role, name: u.name }, process.env.JWT_SECRET, { expiresIn: '1d' });

r.post('/register',
  [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 6 })],
  async (req, res) => {
    const e = validationResult(req);
    if (!e.isEmpty()) return res.status(400).json({ message: 'Invalid ' + e.array()[0].path });
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message: 'Email already used' });
    // role is always "employee" here, so nobody can self-register as HR
    const u = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    res.json({ token: sign(u), user: { name: u.name, role: u.role } });
  });

r.post('/login', async (req, res) => {
  const u = await User.findOne({ email: req.body.email });
  if (!u || !(await bcrypt.compare(req.body.password, u.password)))
    return res.status(400).json({ message: 'Wrong email or password' });
  res.json({ token: sign(u), user: { name: u.name, role: u.role } });
});

module.exports = r;
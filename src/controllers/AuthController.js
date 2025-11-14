const db = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


exports.register = async (req, res, next) => {
try {
const { name, email, password } = req.body;
const exists = await db.User.findOne({ where: { email } });
if (exists) return res.status(400).json({ message: 'Email already used' });


const user = await db.User.create({ name, email, password });
const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
res.status(201).json({ user: user.toJSON(), token });
} catch (err) { next(err); }
};


exports.login = async (req, res, next) => {
try {
const { email, password } = req.body;
const user = await db.User.findOne({ where: { email } });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(401).json({ message: 'Invalid credentials' });


const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
res.json({ user: user.toJSON(), token });
} catch (err) { next(err); }
};
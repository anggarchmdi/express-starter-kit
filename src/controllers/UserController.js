const db = require('../models');


exports.index = async (req, res, next) => {
try {
const users = await db.User.findAll();
res.json(users);
} catch (err) { next(err); }
};


exports.show = async (req, res, next) => {
try {
const user = await db.User.findByPk(req.params.id);
if (!user) return res.status(404).json({ message: 'User not found' });
res.json(user);
} catch (err) { next(err); }
};


exports.store = async (req, res, next) => {
try {
const { name, email, password } = req.body;
const user = await db.User.create({ name, email, password });
res.status(201).json(user);
} catch (err) { next(err); }
};


exports.update = async (req, res, next) => {
try {
const user = await db.User.findByPk(req.params.id);
if (!user) return res.status(404).json({ message: 'User not found' });
await user.update(req.body);
res.json(user);
} catch (err) { next(err); }
};


exports.destroy = async (req, res, next) => {
try {
const user = await db.User.findByPk(req.params.id);
if (!user) return res.status(404).json({ message: 'User not found' });
await user.destroy();
res.json({ message: 'User deleted' });
} catch (err) { next(err); }
};
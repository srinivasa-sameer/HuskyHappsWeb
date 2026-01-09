const jwt = require('jsonwebtoken');
const User = require('../models/User');

function signToken(userId) {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set');
  }
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

async function signup(req, res, next) {
  try {
    const { name, email, password, role, subtitle, avatarUrl, avatarColor, code } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Name, email, and password are required');
    }

    if (role === 'creator') {
      const expected = process.env.CREATOR_CODE;
      if (!expected) {
        res.status(400);
        throw new Error('Creator signup is not configured');
      }
      if (code !== expected) {
        res.status(403);
        throw new Error('Invalid creator code');
      }
    }

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(400);
      throw new Error('User already exists');
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student',
      subtitle,
      avatarUrl,
      avatarColor,
    });

    const token = signToken(user._id);

    res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        subtitle: user.subtitle,
        avatarUrl: user.avatarUrl,
        avatarColor: user.avatarColor,
      },
      token,
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    const token = signToken(user._id);

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        subtitle: user.subtitle,
        avatarUrl: user.avatarUrl,
        avatarColor: user.avatarColor,
      },
      token,
    });
  } catch (err) {
    next(err);
  }
}

async function me(req, res, next) {
  try {
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
}

module.exports = { signup, login, me };

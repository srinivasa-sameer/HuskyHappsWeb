const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

async function getMe(req, res, next) {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate({
        path: 'savedEvents',
        populate: { path: 'createdBy', select: 'name role subtitle clubDescription' },
      });
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

async function listSavedEvents(req, res, next) {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedEvents',
      populate: { path: 'createdBy', select: 'name role subtitle clubDescription' },
    });
    res.json({ events: user.savedEvents || [] });
  } catch (err) {
    next(err);
  }
}

async function saveEvent(req, res, next) {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);
    if (!event || event.status !== 'published') {
      res.status(404);
      throw new Error('Event not found');
    }

    await User.findByIdAndUpdate(req.user._id, { $addToSet: { savedEvents: eventId } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

async function removeSavedEvent(req, res, next) {
  try {
    const { eventId } = req.params;
    await User.findByIdAndUpdate(req.user._id, { $pull: { savedEvents: eventId } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

async function listMyRegistrations(req, res, next) {
  try {
    const registrations = await Registration.find({ user: req.user._id })
      .populate({
        path: 'event',
        select: 'title startDateTime venue coverImage price isFree tags createdBy',
        populate: { path: 'createdBy', select: 'name role subtitle clubDescription' },
      })
      .sort({ createdAt: -1 });

    res.json({
      registrations: registrations.map((reg) => ({
        id: reg._id,
        status: reg.status,
        event: reg.event,
        createdAt: reg.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const {
      name,
      subtitle,
      course,
      gradDate,
      avatarUrl,
      avatarColor,
      level,
      clubDescription,
    } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    if (name) user.name = name;
    if (subtitle) user.subtitle = subtitle;
    if (course) user.course = course;
    if (gradDate) user.gradDate = gradDate;
    if (level) user.level = level;
    if (clubDescription) user.clubDescription = clubDescription;
    if (avatarUrl) user.avatarUrl = avatarUrl;
    if (avatarColor) user.avatarColor = avatarColor;

    await user.save();
    const safeUser = await User.findById(user._id).select('-password');
    res.json({ user: safeUser });
  } catch (err) {
    next(err);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await User.findById(req.params.id).select(
      'name role subtitle avatarUrl avatarColor followersCount followingCount level clubDescription',
    );
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getMe,
  listSavedEvents,
  saveEvent,
  removeSavedEvent,
  listMyRegistrations,
  updateProfile,
  getUserById,
};

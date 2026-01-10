const Event = require('../models/Event');
const Registration = require('../models/Registration');

async function listEvents(req, res, next) {
  try {
    const {
      q,
      tags,
      status = 'published',
      limit = 20,
      offset = 0,
      createdBy,
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (createdBy) filter.createdBy = createdBy;
    if (tags) {
      const tagList = Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim());
      filter.tags = { $in: tagList };
    }
    if (q) {
      filter.$text = { $search: q };
    }

    const events = await Event.find(filter)
      .populate('createdBy', 'name role subtitle clubDescription')
      .sort({ startDateTime: 1 })
      .skip(Number(offset))
      .limit(Math.min(Number(limit), 100));

    res.json({ events });
  } catch (err) {
    next(err);
  }
}

async function getEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id).populate(
      'createdBy',
      'name role subtitle clubDescription',
    );
    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }
    const registrationCount = await Registration.countDocuments({
      event: event._id,
      status: 'confirmed',
    });
    const attendeeUsers = await Registration.find({
      event: event._id,
      status: 'confirmed',
    })
      .populate('user', 'avatarUrl')
      .sort({ createdAt: -1 })
      .limit(3);
    const attendeeAvatars = attendeeUsers
      .map((reg) => reg.user?.avatarUrl)
      .filter(Boolean);
    res.json({
      event: {
        ...event.toObject(),
        registrationCount,
        attendees: {
          total: registrationCount,
          avatars: attendeeAvatars,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

async function createEvent(req, res, next) {
  try {
    const {
      title,
      description,
      startDateTime,
      endDateTime,
      venue,
      tags,
      price,
      isFree,
      status,
    } = req.body;
    const coverImage =
      req.file?.filename ? `/uploads/${req.file.filename}` : req.body.coverImage;
    const parsedPrice = price !== undefined ? Number(price) : undefined;
    const parsedIsFree =
      isFree !== undefined ? isFree === true || isFree === 'true' : undefined;

    if (!title || !startDateTime || !venue) {
      res.status(400);
      throw new Error('Title, startDateTime, and venue are required');
    }

    const event = await Event.create({
      title,
      description,
      startDateTime,
      endDateTime,
      venue,
      tags,
      price: parsedPrice,
      isFree: parsedIsFree,
      coverImage,
      status: status || 'draft',
      createdBy: req.user._id,
    });

    res.status(201).json({ event });
  } catch (err) {
    next(err);
  }
}

async function updateEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }
    if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Forbidden');
    }

    const next = { ...req.body };
    if (req.file?.filename) {
      next.coverImage = `/uploads/${req.file.filename}`;
    }
    if (next.price !== undefined) {
      next.price = Number(next.price);
    }
    if (next.isFree !== undefined) {
      next.isFree = next.isFree === true || next.isFree === 'true';
    }

    Object.assign(event, next);
    await event.save();

    res.json({ event });
  } catch (err) {
    next(err);
  }
}

async function deleteEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }
    if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Forbidden');
    }

    await event.deleteOne();
    res.json({ message: 'Event deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listEvents, getEvent, createEvent, updateEvent, deleteEvent };

const Event = require('../models/Event');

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
    const event = await Event.findById(req.params.id).populate('createdBy', 'name role');
    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }
    res.json({ event });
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
      coverImage,
      status,
    } = req.body;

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
      price,
      isFree,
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

    Object.assign(event, req.body);
    await event.save();

    res.json({ event });
  } catch (err) {
    next(err);
  }
}

module.exports = { listEvents, getEvent, createEvent, updateEvent };

const Registration = require('../models/Registration');
const Event = require('../models/Event');

async function createRegistration(req, res, next) {
  try {
    const { id: eventId } = req.params;
    const { phone, year } = req.body;
    const userId = req.user._id;

    const event = await Event.findById(eventId);
    if (!event || event.status !== 'published') {
      res.status(404);
      throw new Error('Event not found');
    }

    const existing = await Registration.findOne({ event: eventId, user: userId });
    if (existing) {
      res.status(400);
      throw new Error('Already registered for this event');
    }

    const registration = await Registration.create({
      event: eventId,
      user: userId,
      phone,
      year,
      status: 'confirmed',
    });

    res.status(201).json({ registration });
  } catch (err) {
    next(err);
  }
}

async function listRegistrations(req, res, next) {
  try {
    const { eventId, status, page = 1, pageSize = 20, createdBy } = req.query;
    const filter = {};

    if (eventId) filter.event = eventId;
    if (status) filter.status = status;

    if (createdBy) {
      const creatorEvents = await Event.find({ createdBy }).select('_id');
      filter.event = { $in: creatorEvents.map((e) => e._id) };
    }

    const skip = (Number(page) - 1) * Number(pageSize);
    const [items, total] = await Promise.all([
      Registration.find(filter)
        .populate('user', 'name email gradDate')
        .populate('event', 'title startDateTime venue')
        .skip(skip)
        .limit(Math.min(Number(pageSize), 100)),
      Registration.countDocuments(filter),
    ]);

    res.json({
      registrations: items.map((reg) => ({
        id: reg._id,
        name: reg.user?.name,
        email: reg.user?.email,
        event: reg.event?.title,
        status: reg.status,
        phone: reg.phone,
        gradYear: reg.user?.gradDate || reg.year,
        createdAt: reg.createdAt,
      })),
      page: Number(page),
      pageSize: Number(pageSize),
      total,
    });
  } catch (err) {
    next(err);
  }
}

async function updateRegistration(req, res, next) {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      res.status(404);
      throw new Error('Registration not found');
    }

    registration.status = req.body.status || registration.status;
    await registration.save();

    res.json({ registration });
  } catch (err) {
    next(err);
  }
}

module.exports = { createRegistration, listRegistrations, updateRegistration };

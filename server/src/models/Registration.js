const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    phone: { type: String },
    year: { type: String },
  },
  { timestamps: true },
);

registrationSchema.index({ event: 1 });
registrationSchema.index({ user: 1 });

module.exports = mongoose.model('Registration', registrationSchema);

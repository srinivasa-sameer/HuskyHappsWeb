const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String },
    startDateTime: { type: Date, required: true },
    endDateTime: { type: Date },
    venue: { type: String, required: true },
    tags: [{ type: String }],
    price: { type: Number, default: 0 },
    isFree: { type: Boolean, default: false },
    coverImage: { type: String },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

eventSchema.index({ title: 'text', description: 'text', venue: 'text' });
eventSchema.index({ tags: 1 });
eventSchema.index({ startDateTime: 1 });
eventSchema.index({ createdBy: 1 });

module.exports = mongoose.model('Event', eventSchema);

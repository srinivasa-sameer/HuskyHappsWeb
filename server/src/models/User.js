const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'creator', 'admin'], default: 'student' },
    subtitle: { type: String },
    avatarUrl: { type: String },
    avatarColor: { type: String },
    followersCount: { type: Number, default: 0 },
    followingCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

userSchema.add({
  savedEvents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }],
  course: { type: String },
  gradDate: { type: String },
  level: { type: String }, // e.g., undergrad/grad for creators
  clubDescription: { type: String },
});

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return;
  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds);
});

userSchema.methods.matchPassword = function matchPassword(plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', userSchema);

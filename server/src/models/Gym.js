const mongoose = require('mongoose');

const gymSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    latitude: Number,
    longitude: Number,
    description: String,
    logo: String,
    banner: String,
    website: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    facilities: [String],
    amenities: [String],
    totalMembers: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Gym', gymSchema);

const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    planType: { type: String, enum: ['monthly', 'quarterly', 'yearly'], required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    price: { type: Number, required: true },
    status: { type: String, enum: ['active', 'expired', 'suspended', 'cancelled'], default: 'active' },
    autoRenew: { type: Boolean, default: false },
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Membership', membershipSchema);

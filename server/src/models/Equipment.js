const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    category: String,
    quantity: { type: Number, default: 1 },
    condition: { type: String, enum: ['excellent', 'good', 'fair', 'poor'], default: 'good' },
    purchaseDate: Date,
    lastMaintenanceDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Equipment', equipmentSchema);

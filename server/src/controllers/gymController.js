const Gym = require('../models/Gym');

const gymController = {
  getAllGyms: async (req, res) => {
    try {
      const gyms = await Gym.find({ isActive: true }).populate('owner', 'firstName lastName email');
      res.json(gyms);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getGymById: async (req, res) => {
    try {
      const gym = await Gym.findById(req.params.id).populate('owner');
      if (!gym) return res.status(404).json({ message: 'Gym not found' });
      res.json(gym);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  createGym: async (req, res) => {
    try {
      const gym = new Gym({ ...req.body, owner: req.user.id });
      await gym.save();
      res.status(201).json(gym);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  updateGym: async (req, res) => {
    try {
      const gym = await Gym.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(gym);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  deleteGym: async (req, res) => {
    try {
      await Gym.findByIdAndDelete(req.params.id);
      res.json({ message: 'Gym deleted' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = gymController;

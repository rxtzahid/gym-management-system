const Membership = require('../models/Membership');

const membershipController = {
  getAllMemberships: async (req, res) => {
    try {
      const memberships = await Membership.find().populate('member').populate('gym');
      res.json(memberships);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getMembershipById: async (req, res) => {
    try {
      const membership = await Membership.findById(req.params.id).populate('member').populate('gym');
      res.json(membership);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  createMembership: async (req, res) => {
    try {
      const membership = new Membership(req.body);
      await membership.save();
      res.status(201).json(membership);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  updateMembership: async (req, res) => {
    try {
      const membership = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(membership);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  deleteMembership: async (req, res) => {
    try {
      await Membership.findByIdAndDelete(req.params.id);
      res.json({ message: 'Membership deleted' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = membershipController;

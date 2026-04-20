const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const authController = {
  register: async (req, res) => {
    try {
      const { firstName, lastName, email, password, phone } = req.body;
      
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      const user = new User({
        firstName,
        lastName,
        email,
        password,
        phone,
      });

      await user.save();
      const token = generateToken(user);
      res.status(201).json({ token, user });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = generateToken(user);
      res.json({ token, user });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  refreshToken: async (req, res) => {
    try {
      const user = await User.findById(req.user.id);
      const token = generateToken(user);
      res.json({ token });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = authController;

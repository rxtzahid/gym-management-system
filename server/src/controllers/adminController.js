const User = require('../models/User');
const Gym = require('../models/Gym');
const Payment = require('../models/Payment');
const Membership = require('../models/Membership');
const Attendance = require('../models/Attendance');

const adminController = {
  getDashboardStats: async (req, res) => {
    try {
      const totalUsers = await User.countDocuments();
      const totalGyms = await Gym.countDocuments();
      const totalMembers = await User.countDocuments({ role: 'member' });
      const totalGymOwners = await User.countDocuments({ role: 'gymOwner' });
      
      // Calculate revenue
      const payments = await Payment.find({ status: 'completed' });
      const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
      
      // Get recent payments
      const recentPayments = await Payment.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('user', 'firstName lastName email');
      
      // Get active memberships
      const activeMemberships = await Membership.countDocuments({ 
        expiryDate: { $gt: new Date() } 
      });
      
      // Get today's attendance
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayAttendance = await Attendance.countDocuments({
        createdAt: { $gte: today }
      });
      
      // Get stats trend (last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const weekAttendance = await Attendance.countDocuments({
        createdAt: { $gte: sevenDaysAgo }
      });
      
      res.json({
        stats: {
          totalUsers,
          totalGyms,
          totalMembers,
          totalGymOwners,
          totalRevenue,
          activeMemberships,
          todayAttendance,
          weekAttendance,
          recentPayments,
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getReports: async (req, res) => {
    try {
      const { type = 'all', startDate, endDate, gymId } = req.query;
      let query = {};
      
      if (startDate && endDate) {
        query.createdAt = {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        };
      }
      
      if (gymId) {
        query.gym = gymId;
      }
      
      let reports = [];
      
      if (type === 'revenue' || type === 'all') {
        const revenueData = await Payment.find(query)
          .populate('gym', 'name')
          .populate('user', 'firstName lastName');
        reports.push({
          type: 'revenue',
          data: revenueData,
          total: revenueData.reduce((sum, p) => sum + (p.amount || 0), 0),
        });
      }
      
      if (type === 'attendance' || type === 'all') {
        const attendanceData = await Attendance.find(query)
          .populate('member', 'firstName lastName')
          .populate('gym', 'name');
        reports.push({
          type: 'attendance',
          data: attendanceData,
          total: attendanceData.length,
        });
      }
      
      if (type === 'membership' || type === 'all') {
        const membershipData = await Membership.find(query)
          .populate('member', 'firstName lastName')
          .populate('gym', 'name');
        reports.push({
          type: 'membership',
          data: membershipData,
          total: membershipData.length,
        });
      }
      
      res.json({ reports });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getAllUsers: async (req, res) => {
    try {
      const { role, page = 1, limit = 10 } = req.query;
      const query = role ? { role } : {};
      
      const users = await User.find(query)
        .select('-password')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });
      
      const total = await User.countDocuments(query);
      
      res.json({
        users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  toggleUserStatus: async (req, res) => {
    try {
      const { userId } = req.params;
      const user = await User.findById(userId);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      user.isActive = !user.isActive;
      await user.save();
      
      res.json({ message: 'User status updated', user });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getGymStats: async (req, res) => {
    try {
      const gyms = await Gym.find()
        .populate('owner', 'firstName lastName')
        .lean();
      
      const gymStats = await Promise.all(
        gyms.map(async (gym) => {
          const members = await Membership.countDocuments({
            gym: gym._id,
            expiryDate: { $gt: new Date() },
          });
          const totalRevenue = await Payment.aggregate([
            { $match: { gym: gym._id, status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$amount' } } },
          ]);
          
          return {
            ...gym,
            memberCount: members,
            revenue: totalRevenue[0]?.total || 0,
          };
        })
      );
      
      res.json({ stats: gymStats });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = adminController;

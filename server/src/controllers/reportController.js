const Payment = require('../models/Payment');
const Attendance = require('../models/Attendance');
const Membership = require('../models/Membership');
const Gym = require('../models/Gym');
const User = require('../models/User');

const reportController = {
  generateReport: async (req, res) => {
    try {
      const { type, startDate, endDate, gymId } = req.body;
      
      const query = {};
      if (startDate && endDate) {
        query.createdAt = {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        };
      }
      if (gymId) {
        query.gym = gymId;
      }
      
      let report = {};
      
      if (type === 'revenue') {
        const payments = await Payment.find({ ...query, status: 'completed' })
          .populate('gym', 'name')
          .populate('user', 'firstName lastName email');
        
        report = {
          type: 'Revenue Report',
          period: `${startDate || 'All'} to ${endDate || 'Present'}`,
          totalRevenue: payments.reduce((sum, p) => sum + (p.amount || 0), 0),
          transactionCount: payments.length,
          transactions: payments,
          averageTransaction: payments.length > 0 
            ? Math.round(payments.reduce((sum, p) => sum + (p.amount || 0), 0) / payments.length)
            : 0,
        };
      } else if (type === 'attendance') {
        const attendance = await Attendance.find(query)
          .populate('member', 'firstName lastName')
          .populate('gym', 'name');
        
        report = {
          type: 'Attendance Report',
          period: `${startDate || 'All'} to ${endDate || 'Present'}`,
          totalAttendees: attendance.length,
          uniqueMembers: new Set(attendance.map(a => a.member._id.toString())).size,
          attendance,
          averageVisitsPerDay: Math.ceil(attendance.length / ((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24) || 1)),
        };
      } else if (type === 'membership') {
        const memberships = await Membership.find(query)
          .populate('member', 'firstName lastName')
          .populate('gym', 'name');
        
        const activeMembers = memberships.filter(m => new Date(m.expiryDate) > new Date()).length;
        const expiredMembers = memberships.length - activeMembers;
        
        report = {
          type: 'Membership Report',
          period: `${startDate || 'All'} to ${endDate || 'Present'}`,
          totalMemberships: memberships.length,
          activeMembers,
          expiredMembers,
          renewalRate: memberships.length > 0 ? Math.round((activeMembers / memberships.length) * 100) : 0,
          memberships,
        };
      }
      
      res.json({ report });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getRevenueReport: async (req, res) => {
    try {
      const { startDate, endDate, gymId } = req.query;
      
      const query = { status: 'completed' };
      if (startDate && endDate) {
        query.createdAt = {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        };
      }
      if (gymId) {
        query.gym = gymId;
      }
      
      const payments = await Payment.find(query)
        .populate('gym', 'name')
        .populate('user', 'firstName lastName')
        .lean();
      
      const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
      
      // Group by gym
      const revenueByGym = {};
      payments.forEach(payment => {
        const gymName = payment.gym?.name || 'Unknown';
        if (!revenueByGym[gymName]) {
          revenueByGym[gymName] = { count: 0, total: 0 };
        }
        revenueByGym[gymName].count++;
        revenueByGym[gymName].total += payment.amount;
      });
      
      // Group by month
      const revenueByMonth = {};
      payments.forEach(payment => {
        const month = new Date(payment.createdAt).toISOString().substring(0, 7);
        if (!revenueByMonth[month]) {
          revenueByMonth[month] = { count: 0, total: 0 };
        }
        revenueByMonth[month].count++;
        revenueByMonth[month].total += payment.amount;
      });
      
      res.json({
        revenue: {
          totalRevenue,
          transactionCount: payments.length,
          averageTransaction: payments.length > 0 
            ? Math.round(totalRevenue / payments.length)
            : 0,
          revenueByGym,
          revenueByMonth,
          payments: payments.slice(0, 20), // Latest 20 transactions
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getAttendanceReport: async (req, res) => {
    try {
      const { startDate, endDate, gymId } = req.query;
      
      const query = {};
      if (startDate && endDate) {
        query.createdAt = {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        };
      }
      if (gymId) {
        query.gym = gymId;
      }
      
      const attendance = await Attendance.find(query)
        .populate('member', 'firstName lastName')
        .populate('gym', 'name')
        .lean();
      
      const totalAttendance = attendance.length;
      const uniqueMembers = new Set(attendance.map(a => a.member._id.toString())).size;
      
      // Group by gym
      const attendanceByGym = {};
      attendance.forEach(record => {
        const gymName = record.gym?.name || 'Unknown';
        if (!attendanceByGym[gymName]) {
          attendanceByGym[gymName] = 0;
        }
        attendanceByGym[gymName]++;
      });
      
      // Group by day
      const attendanceByDay = {};
      attendance.forEach(record => {
        const day = new Date(record.createdAt).toISOString().substring(0, 10);
        if (!attendanceByDay[day]) {
          attendanceByDay[day] = 0;
        }
        attendanceByDay[day]++;
      });
      
      res.json({
        attendance: {
          totalAttendance,
          uniqueMembers,
          attendanceByGym,
          attendanceByDay,
          records: attendance.slice(0, 50),
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getMembershipReport: async (req, res) => {
    try {
      const { startDate, endDate, gymId } = req.query;
      
      const query = {};
      if (startDate && endDate) {
        query.createdAt = {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        };
      }
      if (gymId) {
        query.gym = gymId;
      }
      
      const memberships = await Membership.find(query)
        .populate('member', 'firstName lastName')
        .populate('gym', 'name')
        .lean();
      
      const activeMembers = memberships.filter(m => new Date(m.expiryDate) > new Date()).length;
      const expiredMembers = memberships.length - activeMembers;
      
      // Group by gym
      const membershipByGym = {};
      memberships.forEach(membership => {
        const gymName = membership.gym?.name || 'Unknown';
        if (!membershipByGym[gymName]) {
          membershipByGym[gymName] = { total: 0, active: 0, expired: 0 };
        }
        membershipByGym[gymName].total++;
        if (new Date(membership.expiryDate) > new Date()) {
          membershipByGym[gymName].active++;
        } else {
          membershipByGym[gymName].expired++;
        }
      });
      
      res.json({
        membership: {
          totalMemberships: memberships.length,
          activeMembers,
          expiredMembers,
          renewalRate: memberships.length > 0 
            ? Math.round((activeMembers / memberships.length) * 100)
            : 0,
          membershipByGym,
          records: memberships.slice(0, 50),
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = reportController;

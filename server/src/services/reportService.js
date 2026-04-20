const Payment = require('../models/Payment');
const Attendance = require('../models/Attendance');
const Membership = require('../models/Membership');

const reportService = {
  generateMembershipReport: async (filters) => {
    try {
      const query = {};
      if (filters.startDate && filters.endDate) {
        query.createdAt = {
          $gte: new Date(filters.startDate),
          $lte: new Date(filters.endDate),
        };
      }
      if (filters.gymId) {
        query.gym = filters.gymId;
      }

      const memberships = await Membership.find(query)
        .populate('member', 'firstName lastName email phone')
        .populate('gym', 'name city');

      const activeCount = memberships.filter(m => new Date(m.expiryDate) > new Date()).length;
      const expiredCount = memberships.length - activeCount;

      return {
        total: memberships.length,
        active: activeCount,
        expired: expiredCount,
        data: memberships,
        renewalRate: memberships.length > 0 
          ? Math.round((activeCount / memberships.length) * 100)
          : 0,
      };
    } catch (error) {
      throw error;
    }
  },

  generateRevenueReport: async (filters) => {
    try {
      const query = { status: 'completed' };
      if (filters.startDate && filters.endDate) {
        query.createdAt = {
          $gte: new Date(filters.startDate),
          $lte: new Date(filters.endDate),
        };
      }
      if (filters.gymId) {
        query.gym = filters.gymId;
      }

      const payments = await Payment.find(query)
        .populate('user', 'firstName lastName email')
        .populate('gym', 'name city');

      const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
      const averageTransaction = payments.length > 0 
        ? Math.round(totalRevenue / payments.length)
        : 0;

      // Group by payment method
      const byMethod = {};
      payments.forEach(payment => {
        const method = payment.paymentMethod || 'unknown';
        if (!byMethod[method]) {
          byMethod[method] = { count: 0, total: 0 };
        }
        byMethod[method].count++;
        byMethod[method].total += payment.amount;
      });

      return {
        totalRevenue,
        transactionCount: payments.length,
        averageTransaction,
        byPaymentMethod: byMethod,
        data: payments,
      };
    } catch (error) {
      throw error;
    }
  },

  generateAttendanceReport: async (filters) => {
    try {
      const query = {};
      if (filters.startDate && filters.endDate) {
        query.createdAt = {
          $gte: new Date(filters.startDate),
          $lte: new Date(filters.endDate),
        };
      }
      if (filters.gymId) {
        query.gym = filters.gymId;
      }

      const records = await Attendance.find(query)
        .populate('member', 'firstName lastName email')
        .populate('gym', 'name city');

      const uniqueMembers = new Set(records.map(r => r.member._id.toString())).size;

      // Calculate average visit duration
      let totalDuration = 0;
      let recordsWithDuration = 0;
      
      records.forEach(record => {
        if (record.checkOutTime && record.checkInTime) {
          const duration = (new Date(record.checkOutTime) - new Date(record.checkInTime)) / (1000 * 60);
          totalDuration += duration;
          recordsWithDuration++;
        }
      });

      const averageDuration = recordsWithDuration > 0 
        ? Math.round(totalDuration / recordsWithDuration)
        : 0;

      return {
        totalAttendance: records.length,
        uniqueMembers,
        averageVisitDuration: averageDuration,
        data: records,
      };
    } catch (error) {
      throw error;
    }
  },

  exportReport: async (reportData, format = 'json') => {
    try {
      if (format === 'csv') {
        // Convert to CSV format
        let csv = 'Data Export\n';
        csv += JSON.stringify(reportData, null, 2);
        return csv;
      }
      return reportData;
    } catch (error) {
      throw error;
    }
  },
};

module.exports = reportService;

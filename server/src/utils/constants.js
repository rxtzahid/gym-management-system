const constants = {
  USER_ROLES: {
    ADMIN: 'admin',
    GYM_OWNER: 'gym_owner',
    MEMBER: 'member',
    TRAINER: 'trainer',
  },

  MEMBERSHIP_STATUS: {
    ACTIVE: 'active',
    EXPIRED: 'expired',
    SUSPENDED: 'suspended',
    CANCELLED: 'cancelled',
  },

  PAYMENT_STATUS: {
    PENDING: 'pending',
    SUCCESS: 'success',
    FAILED: 'failed',
    REFUNDED: 'refunded',
  },

  PAYMENT_METHODS: {
    BKASH: 'bkash',
    NAGAD: 'nagad',
    SSL_COMMERZ: 'ssl_commerz',
    CREDIT_CARD: 'credit_card',
  },

  MEMBERSHIP_PLANS: {
    MONTHLY: 'monthly',
    QUARTERLY: 'quarterly',
    YEARLY: 'yearly',
  },

  ATTENDANCE_STATUS: {
    PRESENT: 'present',
    ABSENT: 'absent',
    LATE: 'late',
  },

  EQUIPMENT_CONDITION: {
    EXCELLENT: 'excellent',
    GOOD: 'good',
    FAIR: 'fair',
    POOR: 'poor',
  },

  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_ERROR: 500,
  },
};

module.exports = constants;

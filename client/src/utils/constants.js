export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const USER_ROLES = {
  ADMIN: 'admin',
  GYM_OWNER: 'gym_owner',
  MEMBER: 'member',
  TRAINER: 'trainer',
};

export const MEMBERSHIP_STATUS = {
  ACTIVE: 'active',
  EXPIRED: 'expired',
  SUSPENDED: 'suspended',
  CANCELLED: 'cancelled',
};

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

export const PAYMENT_METHODS = {
  BKASH: 'bkash',
  NAGAD: 'nagad',
  SSL_COMMERZ: 'ssl_commerz',
  CREDIT_CARD: 'credit_card',
};

export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late',
};

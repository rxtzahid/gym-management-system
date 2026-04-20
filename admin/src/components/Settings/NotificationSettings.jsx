import React, { useState } from 'react';
import { MdSave, MdRefresh, MdNotificationsActive } from 'react-icons/md';

const NotificationSettings = ({ settings = {}, onSave }) => {
  const [formData, setFormData] = useState({
    emailNotifications: settings.emailNotifications !== false,
    smsNotifications: settings.smsNotifications !== false,
    pushNotifications: settings.pushNotifications !== false,
    userRegistration: settings.userRegistration !== false,
    membershipRenewal: settings.membershipRenewal !== false,
    paymentReminders: settings.paymentReminders !== false,
    adminAlerts: settings.adminAlerts !== false,
    gymOwnerNotifications: settings.gymOwnerNotifications !== false,
    notificationFrequency: settings.notificationFrequency || 'daily',
    quietHoursStart: settings.quietHoursStart || '22:00',
    quietHoursEnd: settings.quietHoursEnd || '08:00',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.(formData);
  };

  return (
    <div className="notification-settings-container">
      <h3>Notification Settings</h3>

      <form onSubmit={handleSubmit} className="settings-form">
        {/* Notification Channels */}
        <div className="settings-group">
          <h4>Notification Channels</h4>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={formData.emailNotifications}
                onChange={handleChange}
              />
              <span>Email Notifications</span>
            </label>
            <p className="help-text">Send notifications via email</p>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="smsNotifications"
                checked={formData.smsNotifications}
                onChange={handleChange}
              />
              <span>SMS Notifications</span>
            </label>
            <p className="help-text">Send notifications via SMS</p>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="pushNotifications"
                checked={formData.pushNotifications}
                onChange={handleChange}
              />
              <span>Push Notifications</span>
            </label>
            <p className="help-text">Send push notifications to mobile apps</p>
          </div>
        </div>

        {/* Event Notifications */}
        <div className="settings-group">
          <h4>Event Notifications</h4>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="userRegistration"
                checked={formData.userRegistration}
                onChange={handleChange}
              />
              <span>New User Registration</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="membershipRenewal"
                checked={formData.membershipRenewal}
                onChange={handleChange}
              />
              <span>Membership Renewal Reminders</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="paymentReminders"
                checked={formData.paymentReminders}
                onChange={handleChange}
              />
              <span>Payment Reminders</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="adminAlerts"
                checked={formData.adminAlerts}
                onChange={handleChange}
              />
              <span>Admin System Alerts</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="gymOwnerNotifications"
                checked={formData.gymOwnerNotifications}
                onChange={handleChange}
              />
              <span>Gym Owner Notifications</span>
            </label>
          </div>
        </div>

        {/* Notification Frequency */}
        <div className="settings-group">
          <h4>Frequency Settings</h4>

          <div className="form-group">
            <label>Notification Frequency</label>
            <select
              name="notificationFrequency"
              value={formData.notificationFrequency}
              onChange={handleChange}
            >
              <option value="instant">Instant</option>
              <option value="hourly">Hourly Digest</option>
              <option value="daily">Daily Digest</option>
              <option value="weekly">Weekly Digest</option>
            </select>
          </div>
        </div>

        {/* Quiet Hours */}
        <div className="settings-group">
          <h4>Quiet Hours (No notifications during this time)</h4>

          <div className="form-row">
            <div className="form-group">
              <label>Start Time</label>
              <input
                type="time"
                name="quietHoursStart"
                value={formData.quietHoursStart}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>End Time</label>
              <input
                type="time"
                name="quietHoursEnd"
                value={formData.quietHoursEnd}
                onChange={handleChange}
              />
            </div>
          </div>

          <p className="help-text">
            Notifications will not be sent between {formData.quietHoursStart} and{' '}
            {formData.quietHoursEnd}
          </p>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            <MdSave /> Save Settings
          </button>
          <button type="reset" className="btn-secondary">
            <MdRefresh /> Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default NotificationSettings;

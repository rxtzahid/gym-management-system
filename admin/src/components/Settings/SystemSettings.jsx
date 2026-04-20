import React, { useState } from 'react';
import { MdSave, MdRefresh } from 'react-icons/md';

const SystemSettings = ({ settings = {}, onSave }) => {
  const [formData, setFormData] = useState({
    siteName: settings.siteName || 'GymHub',
    siteUrl: settings.siteUrl || 'https://gymhub.com',
    adminEmail: settings.adminEmail || 'admin@gymhub.com',
    supportEmail: settings.supportEmail || 'support@gymhub.com',
    timezone: settings.timezone || 'UTC',
    language: settings.language || 'en',
    maintenanceMode: settings.maintenanceMode || false,
    debugMode: settings.debugMode || false,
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
    <div className="system-settings-container">
      <h3>System Settings</h3>

      <form onSubmit={handleSubmit} className="settings-form">
        <div className="settings-group">
          <h4>General Settings</h4>

          <div className="form-group">
            <label>Site Name</label>
            <input
              type="text"
              name="siteName"
              value={formData.siteName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Site URL</label>
            <input
              type="url"
              name="siteUrl"
              value={formData.siteUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Admin Email</label>
            <input
              type="email"
              name="adminEmail"
              value={formData.adminEmail}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Support Email</label>
            <input
              type="email"
              name="supportEmail"
              value={formData.supportEmail}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="settings-group">
          <h4>Regional Settings</h4>

          <div className="form-group">
            <label>Timezone</label>
            <select name="timezone" value={formData.timezone} onChange={handleChange}>
              <option value="UTC">UTC</option>
              <option value="Asia/Dhaka">Asia/Dhaka (BDT)</option>
              <option value="Asia/Kolkata">Asia/Kolkata</option>
              <option value="America/New_York">America/New_York</option>
            </select>
          </div>

          <div className="form-group">
            <label>Language</label>
            <select name="language" value={formData.language} onChange={handleChange}>
              <option value="en">English</option>
              <option value="bn">Bangla</option>
              <option value="es">Spanish</option>
            </select>
          </div>
        </div>

        <div className="settings-group">
          <h4>System Mode</h4>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="maintenanceMode"
                checked={formData.maintenanceMode}
                onChange={handleChange}
              />
              <span>Maintenance Mode</span>
            </label>
            <p className="help-text">System will be unavailable when enabled</p>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                name="debugMode"
                checked={formData.debugMode}
                onChange={handleChange}
              />
              <span>Debug Mode</span>
            </label>
            <p className="help-text">Show detailed error messages (disable in production)</p>
          </div>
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

export default SystemSettings;

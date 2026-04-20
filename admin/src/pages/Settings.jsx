import React, { useState } from 'react';
import { MdSettings, MdSave } from 'react-icons/md';

const Settings = () => {
  const [settings, setSettings] = useState({
    appName: 'Gym Management System',
    emailNotifications: true,
    smsNotifications: false,
    maintenanceMode: false,
  });

  const handleChange = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1><MdSettings /> Settings</h1>
      </div>
      <div className="settings-content">
        <div className="settings-section">
          <h2>General Settings</h2>
          <div className="form-group">
            <label>Application Name</label>
            <input 
              type="text" 
              value={settings.appName}
              onChange={(e) => setSettings({...settings, appName: e.target.value})}
            />
          </div>
        </div>
        <div className="settings-section">
          <h2>Notification Settings</h2>
          <label className="checkbox-label">
            <input 
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleChange('emailNotifications')}
            />
            Enable Email Notifications
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox"
              checked={settings.smsNotifications}
              onChange={() => handleChange('smsNotifications')}
            />
            Enable SMS Notifications
          </label>
        </div>
        <div className="settings-section">
          <h2>System Settings</h2>
          <label className="checkbox-label">
            <input 
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={() => handleChange('maintenanceMode')}
            />
            Maintenance Mode
          </label>
        </div>
        <button className="btn-primary"><MdSave /> Save Settings</button>
      </div>
    </div>
  );
};

export default Settings;

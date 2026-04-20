import React, { useState } from 'react';
import { MdSave, MdRefresh, MdVisibility, MdVisibilityOff } from 'react-icons/md';

const PaymentSettings = ({ settings = {}, onSave }) => {
  const [formData, setFormData] = useState({
    bkashEnabled: settings.bkashEnabled || false,
    bkashAppKey: settings.bkashAppKey || '',
    bkashAppSecret: settings.bkashAppSecret || '',
    nagadEnabled: settings.nagadEnabled || false,
    nagadMerchantId: settings.nagadMerchantId || '',
    nagadApiKey: settings.nagadApiKey || '',
    sslEnabled: settings.sslEnabled || false,
    sslStoreId: settings.sslStoreId || '',
    sslStorePassword: settings.sslStorePassword || '',
    transactionFee: settings.transactionFee || 2,
  });

  const [showSecrets, setShowSecrets] = useState({});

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

  const toggleSecretVisibility = (field) => {
    setShowSecrets((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="payment-settings-container">
      <h3>Payment Gateway Settings</h3>

      <form onSubmit={handleSubmit} className="settings-form">
        {/* BKash Settings */}
        <div className="settings-group gateway-group">
          <div className="gateway-header">
            <h4>BKash Settings</h4>
            <label className="toggle-switch">
              <input
                type="checkbox"
                name="bkashEnabled"
                checked={formData.bkashEnabled}
                onChange={handleChange}
              />
              <span className="slider"></span>
            </label>
          </div>

          {formData.bkashEnabled && (
            <>
              <div className="form-group">
                <label>App Key</label>
                <div className="secret-input">
                  <input
                    type={showSecrets.bkashAppKey ? 'text' : 'password'}
                    name="bkashAppKey"
                    value={formData.bkashAppKey}
                    onChange={handleChange}
                    placeholder="Enter BKash App Key"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSecretVisibility('bkashAppKey')}
                    className="btn-toggle-view"
                  >
                    {showSecrets.bkashAppKey ? <MdVisibilityOff /> : <MdVisibility />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>App Secret</label>
                <div className="secret-input">
                  <input
                    type={showSecrets.bkashAppSecret ? 'text' : 'password'}
                    name="bkashAppSecret"
                    value={formData.bkashAppSecret}
                    onChange={handleChange}
                    placeholder="Enter BKash App Secret"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSecretVisibility('bkashAppSecret')}
                    className="btn-toggle-view"
                  >
                    {showSecrets.bkashAppSecret ? <MdVisibilityOff /> : <MdVisibility />}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Nagad Settings */}
        <div className="settings-group gateway-group">
          <div className="gateway-header">
            <h4>Nagad Settings</h4>
            <label className="toggle-switch">
              <input
                type="checkbox"
                name="nagadEnabled"
                checked={formData.nagadEnabled}
                onChange={handleChange}
              />
              <span className="slider"></span>
            </label>
          </div>

          {formData.nagadEnabled && (
            <>
              <div className="form-group">
                <label>Merchant ID</label>
                <input
                  type="text"
                  name="nagadMerchantId"
                  value={formData.nagadMerchantId}
                  onChange={handleChange}
                  placeholder="Enter Nagad Merchant ID"
                />
              </div>

              <div className="form-group">
                <label>API Key</label>
                <div className="secret-input">
                  <input
                    type={showSecrets.nagadApiKey ? 'text' : 'password'}
                    name="nagadApiKey"
                    value={formData.nagadApiKey}
                    onChange={handleChange}
                    placeholder="Enter Nagad API Key"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSecretVisibility('nagadApiKey')}
                    className="btn-toggle-view"
                  >
                    {showSecrets.nagadApiKey ? <MdVisibilityOff /> : <MdVisibility />}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* SSLCommerz Settings */}
        <div className="settings-group gateway-group">
          <div className="gateway-header">
            <h4>SSLCommerz Settings</h4>
            <label className="toggle-switch">
              <input
                type="checkbox"
                name="sslEnabled"
                checked={formData.sslEnabled}
                onChange={handleChange}
              />
              <span className="slider"></span>
            </label>
          </div>

          {formData.sslEnabled && (
            <>
              <div className="form-group">
                <label>Store ID</label>
                <input
                  type="text"
                  name="sslStoreId"
                  value={formData.sslStoreId}
                  onChange={handleChange}
                  placeholder="Enter SSLCommerz Store ID"
                />
              </div>

              <div className="form-group">
                <label>Store Password</label>
                <div className="secret-input">
                  <input
                    type={showSecrets.sslStorePassword ? 'text' : 'password'}
                    name="sslStorePassword"
                    value={formData.sslStorePassword}
                    onChange={handleChange}
                    placeholder="Enter SSLCommerz Store Password"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSecretVisibility('sslStorePassword')}
                    className="btn-toggle-view"
                  >
                    {showSecrets.sslStorePassword ? <MdVisibilityOff /> : <MdVisibility />}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Transaction Fee */}
        <div className="settings-group">
          <h4>Transaction Settings</h4>
          <div className="form-group">
            <label>Transaction Fee (%)</label>
            <input
              type="number"
              name="transactionFee"
              value={formData.transactionFee}
              onChange={handleChange}
              min="0"
              max="10"
              step="0.1"
            />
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

export default PaymentSettings;

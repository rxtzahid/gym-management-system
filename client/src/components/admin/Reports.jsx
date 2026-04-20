import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import api from '../../services/api';
import '../Admin.css';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [reportType, setReportType] = useState('revenue');

  const handleGenerateReport = async (values) => {
    try {
      setLoading(true);
      const { data } = await api.post('/reports/generate', {
        type: reportType,
        startDate: values.startDate,
        endDate: values.endDate,
        gymId: values.gymId,
      });
      setReports(data.report);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate report');
      console.error('Error generating report:', err);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    if (!reports) return;
    const dataStr = JSON.stringify(reports, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${reportType}-report-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="admin-container">
      <div className="section-header">
        <h1>Generate Reports</h1>
      </div>

      <div className="report-form-wrapper">
        <div className="report-type-selector">
          <label>Report Type:</label>
          <div className="report-type-buttons">
            <button
              className={`type-btn ${reportType === 'revenue' ? 'active' : ''}`}
              onClick={() => setReportType('revenue')}
            >
              Revenue Report
            </button>
            <button
              className={`type-btn ${reportType === 'attendance' ? 'active' : ''}`}
              onClick={() => setReportType('attendance')}
            >
              Attendance Report
            </button>
            <button
              className={`type-btn ${reportType === 'membership' ? 'active' : ''}`}
              onClick={() => setReportType('membership')}
            >
              Membership Report
            </button>
          </div>
        </div>

        <Formik
          initialValues={{
            startDate: '',
            endDate: '',
            gymId: '',
          }}
          onSubmit={handleGenerateReport}
        >
          {({ isSubmitting }) => (
            <Form className="report-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="startDate">Start Date</label>
                  <Field
                    type="date"
                    id="startDate"
                    name="startDate"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="endDate">End Date</label>
                  <Field
                    type="date"
                    id="endDate"
                    name="endDate"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="gymId">Gym (Optional)</label>
                <Field
                  type="text"
                  id="gymId"
                  name="gymId"
                  placeholder="Leave blank for all gyms"
                />
              </div>

              <button
                type="submit"
                className="btn-submit"
                disabled={isSubmitting || loading}
              >
                {loading ? 'Generating...' : 'Generate Report'}
              </button>
            </Form>
          )}
        </Formik>
      </div>

      {error && <div className="error-message">{error}</div>}

      {reports && (
        <div className="report-results">
          <div className="report-header">
            <h2>{reports.type}</h2>
            <button className="btn-export" onClick={exportReport}>
              📥 Export Report
            </button>
          </div>

          <div className="report-summary">
            {reportType === 'revenue' && (
              <>
                <div className="summary-item">
                  <label>Total Revenue:</label>
                  <span>${reports.totalRevenue || 0}</span>
                </div>
                <div className="summary-item">
                  <label>Transactions:</label>
                  <span>{reports.transactionCount || 0}</span>
                </div>
                <div className="summary-item">
                  <label>Average Transaction:</label>
                  <span>${reports.averageTransaction || 0}</span>
                </div>
              </>
            )}

            {reportType === 'attendance' && (
              <>
                <div className="summary-item">
                  <label>Total Attendance:</label>
                  <span>{reports.totalAttendees || 0}</span>
                </div>
                <div className="summary-item">
                  <label>Unique Members:</label>
                  <span>{reports.uniqueMembers || 0}</span>
                </div>
                <div className="summary-item">
                  <label>Average Visits/Day:</label>
                  <span>{reports.averageVisitsPerDay || 0}</span>
                </div>
              </>
            )}

            {reportType === 'membership' && (
              <>
                <div className="summary-item">
                  <label>Total Memberships:</label>
                  <span>{reports.totalMemberships || 0}</span>
                </div>
                <div className="summary-item">
                  <label>Active Members:</label>
                  <span>{reports.activeMembers || 0}</span>
                </div>
                <div className="summary-item">
                  <label>Renewal Rate:</label>
                  <span>{reports.renewalRate || 0}%</span>
                </div>
              </>
            )}
          </div>

          {reports.data && reports.data.length > 0 && (
            <div className="report-details">
              <h3>Detailed Records ({reports.data.length})</h3>
              <div className="details-preview">
                {reports.data.slice(0, 10).map((item, idx) => (
                  <div key={idx} className="detail-item">
                    {JSON.stringify(item).substring(0, 100)}...
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!reports && !error && (
        <div className="no-report">
          Select a report type and date range above, then click "Generate Report"
        </div>
      )}
    </div>
  );
};

export default Reports;

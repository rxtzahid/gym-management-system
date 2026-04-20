import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';
import UsersManagement from './pages/UsersManagement';
import GymsManagement from './pages/GymsManagement';
import PaymentsManagement from './pages/PaymentsManagement';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="users" element={<UsersManagement />} />
            <Route path="gyms" element={<GymsManagement />} />
            <Route path="payments" element={<PaymentsManagement />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;

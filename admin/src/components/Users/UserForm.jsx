import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { MdClose } from 'react-icons/md';

const validationSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, 'First name must be at least 2 characters')
    .required('First name is required'),
  lastName: yup
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .required('Last name is required'),
  email: yup
    .string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: yup
    .string()
    .required('Phone number is required'),
  role: yup
    .string()
    .required('Role is required'),
});

const UserForm = ({ user = null, onSubmit, onClose }) => {
  const formik = useFormik({
    initialValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      role: user?.role || 'member',
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit?.(values);
      formik.resetForm();
    },
  });

  return (
    <div className="user-form-container">
      <div className="form-header">
        <h3>{user ? 'Edit User' : 'Add New User'}</h3>
        <button className="btn-close" onClick={onClose}>
          <MdClose />
        </button>
      </div>

      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            {...formik.getFieldProps('firstName')}
            className={formik.touched.firstName && formik.errors.firstName ? 'error' : ''}
          />
          {formik.touched.firstName && formik.errors.firstName && (
            <span className="error-message">{formik.errors.firstName}</span>
          )}
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            {...formik.getFieldProps('lastName')}
            className={formik.touched.lastName && formik.errors.lastName ? 'error' : ''}
          />
          {formik.touched.lastName && formik.errors.lastName && (
            <span className="error-message">{formik.errors.lastName}</span>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            {...formik.getFieldProps('email')}
            className={formik.touched.email && formik.errors.email ? 'error' : ''}
          />
          {formik.touched.email && formik.errors.email && (
            <span className="error-message">{formik.errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            {...formik.getFieldProps('phone')}
            className={formik.touched.phone && formik.errors.phone ? 'error' : ''}
          />
          {formik.touched.phone && formik.errors.phone && (
            <span className="error-message">{formik.errors.phone}</span>
          )}
        </div>

        <div className="form-group">
          <label>Role</label>
          <select
            name="role"
            {...formik.getFieldProps('role')}
            className={formik.touched.role && formik.errors.role ? 'error' : ''}
          >
            <option value="member">Member</option>
            <option value="gym_owner">Gym Owner</option>
            <option value="trainer">Trainer</option>
            <option value="admin">Admin</option>
          </select>
          {formik.touched.role && formik.errors.role && (
            <span className="error-message">{formik.errors.role}</span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {user ? 'Update User' : 'Create User'}
          </button>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;

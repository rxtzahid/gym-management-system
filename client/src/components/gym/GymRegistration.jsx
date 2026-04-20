import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { gymRegistrationSchema } from '../../utils/validators';
import { toast } from 'react-toastify';
import './Gym.css';

const GymRegistration = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setIsSubmitting(true);
    try {
      // API call would go here
      console.log('Gym registration data:', values);
      toast.success('Gym registered successfully!');
      setSubmitting(false);
    } catch (error) {
      toast.error('Failed to register gym');
      setSubmitting(false);
    }
  };

  return (
    <div className="gym-registration-container">
      <div className="registration-wrapper">
        <h1>Register Your Gym</h1>
        <p className="subtitle">Join our platform and grow your gym business</p>

        <Formik
          initialValues={{
            name: '',
            email: '',
            phone: '',
            address: '',
            city: '',
            state: '',
            zipCode: '',
            description: '',
            website: '',
          }}
          validationSchema={gymRegistrationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="registration-form">
              <div className="form-section">
                <h2>Basic Information</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Gym Name *</label>
                    <Field
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter gym name"
                    />
                    <ErrorMessage name="name" component="span" className="error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <Field
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter email"
                    />
                    <ErrorMessage name="email" component="span" className="error" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <Field
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter phone number"
                    />
                    <ErrorMessage name="phone" component="span" className="error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="website">Website</label>
                    <Field
                      type="url"
                      id="website"
                      name="website"
                      placeholder="Enter website URL"
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2>Location Information</h2>

                <div className="form-group">
                  <label htmlFor="address">Address *</label>
                  <Field
                    type="text"
                    id="address"
                    name="address"
                    placeholder="Enter full address"
                  />
                  <ErrorMessage name="address" component="span" className="error" />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City *</label>
                    <Field
                      type="text"
                      id="city"
                      name="city"
                      placeholder="Enter city"
                    />
                    <ErrorMessage name="city" component="span" className="error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">State *</label>
                    <Field
                      type="text"
                      id="state"
                      name="state"
                      placeholder="Enter state"
                    />
                    <ErrorMessage name="state" component="span" className="error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="zipCode">Zip Code *</label>
                    <Field
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      placeholder="Enter zip code"
                    />
                    <ErrorMessage name="zipCode" component="span" className="error" />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2>Additional Details</h2>

                <div className="form-group">
                  <label htmlFor="description">Gym Description</label>
                  <Field
                    as="textarea"
                    id="description"
                    name="description"
                    placeholder="Tell us about your gym..."
                    rows="5"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary btn-large"
                >
                  {isSubmitting ? 'Registering...' : 'Register Gym'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default GymRegistration;

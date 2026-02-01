import React, { useState } from 'react';
import './LeadForm.css';

/**
 * LeadForm Component
 * 
 * A professional lead registration form for Iron Lady internal lead management system.
 * This form handles the CREATE operation for new leads, sending data to the backend API.
 */
const LeadForm = () => {
  // Form state management - stores all form field values
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    interestedProgram: '',
    careerGoal: '',
    status: 'NEW' // Default status as per requirements
  });

  // UI state for validation errors and submission status
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });

  // Available program options for the dropdown
  const programOptions = [
    'Leadership Masterclass',
    'Confidence Building Program',
    'Career Growth Program',
    'Executive Leadership Program'
  ];

  /**
   * Handles input field changes
   * Updates the form state when user types in any field
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear submit message when user makes changes
    if (submitMessage.text) {
      setSubmitMessage({ type: '', text: '' });
    }
  };

  /**
   * Email format validation
   * Checks if email follows standard email format (e.g., user@domain.com)
   */
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Form validation logic
   * Validates all required fields and email format
   * Returns true if form is valid, false otherwise
   */
  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone Number is required';
    }

    if (!formData.interestedProgram) {
      newErrors.interestedProgram = 'Please select an interested program';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles form submission
   * Prevents default form submission, validates form, and sends data to backend API
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage({ type: '', text: '' });

    try {
      // API integration point - POST request to backend endpoint
      const response = await fetch('http://localhost:8080/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        // Success message after successful submission
        setSubmitMessage({
          type: 'success',
          text: 'Lead registered successfully! Thank you for your interest.'
        });
        
        // Reset form after successful submission
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '',
          interestedProgram: '',
          careerGoal: '',
          status: 'NEW'
        });
      } else {
        // Error message if submission fails
        const errorData = await response.json().catch(() => ({}));
        setSubmitMessage({
          type: 'error',
          text: errorData.message || 'Failed to submit lead. Please try again.'
        });
      }
    } catch (error) {
      // Error message if network request fails
      setSubmitMessage({
        type: 'error',
        text: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="lead-form-container">
      <div className="lead-form-wrapper">
        <h2 className="lead-form-title">Iron Lady Lead Registration</h2>
        <p className="lead-form-subtitle">Submit your interest in our programs</p>

        <form onSubmit={handleSubmit} className="lead-form">
          {/* Full Name Field */}
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`form-input ${errors.fullName ? 'error' : ''}`}
            />
            {errors.fullName && (
              <span className="error-message">{errors.fullName}</span>
            )}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className={`form-input ${errors.email ? 'error' : ''}`}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          {/* Phone Number Field */}
          <div className="form-group">
            <label htmlFor="phoneNumber" className="form-label">
              Phone Number <span className="required">*</span>
            </label>
            <input
              type="text"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={`form-input ${errors.phoneNumber ? 'error' : ''}`}
            />
            {errors.phoneNumber && (
              <span className="error-message">{errors.phoneNumber}</span>
            )}
          </div>

          {/* Interested Program Dropdown */}
          <div className="form-group">
            <label htmlFor="interestedProgram" className="form-label">
              Interested Program <span className="required">*</span>
            </label>
            <select
              id="interestedProgram"
              name="interestedProgram"
              value={formData.interestedProgram}
              onChange={handleChange}
              className={`form-select ${errors.interestedProgram ? 'error' : ''}`}
            >
              <option value="">Select a program</option>
              {programOptions.map((program, index) => (
                <option key={index} value={program}>
                  {program}
                </option>
              ))}
            </select>
            {errors.interestedProgram && (
              <span className="error-message">{errors.interestedProgram}</span>
            )}
          </div>

          {/* Career Goal Textarea (Optional) */}
          <div className="form-group">
            <label htmlFor="careerGoal" className="form-label">
              Career Goal <span className="optional">(Optional)</span>
            </label>
            <textarea
              id="careerGoal"
              name="careerGoal"
              value={formData.careerGoal}
              onChange={handleChange}
              placeholder="Tell us about your career goals..."
              rows="4"
              className="form-textarea"
            />
          </div>

          {/* Submit Message Display */}
          {submitMessage.text && (
            <div className={`submit-message ${submitMessage.type}`}>
              {submitMessage.text}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;





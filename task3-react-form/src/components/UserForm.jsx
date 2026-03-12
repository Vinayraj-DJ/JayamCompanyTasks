import React, { useRef, useImperativeHandle, forwardRef } from 'react';

/**
 * UserForm Component (Child)
 * Demonstrates controlled components with forwardRef and useImperativeHandle
 * All form data is controlled by the parent component
 */
const UserForm = forwardRef(({ formData, errors, updateFormData, onReset, onSubmit, validateField }, ref) => {
  // Create refs for each input
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const ageInputRef = useRef(null);

  // Expose methods to parent using useImperativeHandle
  useImperativeHandle(ref, () => ({
    // Method to focus on first input (name field)
    focusFirstInput: () => {
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    },
    
    // Method to reset form (can be called from parent)
    resetForm: () => {
      onReset();
      focusFirstInput();
    },
    
    // Method to trigger validation from parent
    triggerValidation: () => {
      const nameError = validateField('name', formData.name);
      const emailError = validateField('email', formData.email);
      const ageError = validateField('age', formData.age);
      
      return !nameError && !emailError && !ageError;
    }
  }));

  // Handle input changes
  const handleNameChange = (e) => {
    updateFormData('name', e.target.value);
  };

  const handleEmailChange = (e) => {
    updateFormData('email', e.target.value);
  };

  const handleAgeChange = (e) => {
    updateFormData('age', e.target.value);
  };

  // Handle blur validation
  const handleBlur = (fieldName, value) => {
    validateField(fieldName, value);
  };

  return (
    <form 
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      {/* Name Input - Controlled Component */}
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input
          type="text"
          id="name"
          ref={nameInputRef}
          value={formData.name}
          onChange={handleNameChange}
          onBlur={(e) => handleBlur('name', e.target.value)}
          className={errors.name ? 'error' : formData.name ? 'success' : ''}
          placeholder="Enter your full name"
        />
        {errors.name && <div className="error-message">{errors.name}</div>}
      </div>

      {/* Email Input - Controlled Component */}
      <div className="form-group">
        <label htmlFor="email">Email Address *</label>
        <input
          type="email"
          id="email"
          ref={emailInputRef}
          value={formData.email}
          onChange={handleEmailChange}
          onBlur={(e) => handleBlur('email', e.target.value)}
          className={errors.email ? 'error' : formData.email ? 'success' : ''}
          placeholder="Enter your email (must contain @)"
        />
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>

      {/* Age Input - Controlled Component */}
      <div className="form-group">
        <label htmlFor="age">Age *</label>
        <input
          type="number"
          id="age"
          ref={ageInputRef}
          value={formData.age}
          onChange={handleAgeChange}
          onBlur={(e) => handleBlur('age', e.target.value)}
          className={errors.age ? 'error' : formData.age ? 'success' : ''}
          placeholder="Enter your age (must be &gt; 0)"
          min="1"
        />
        {errors.age && <div className="error-message">{errors.age}</div>}
      </div>

      {/* Action Buttons */}
      <div className="button-group">
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={onReset}
        >
          Reset Form
        </button>
        <button 
          type="submit" 
          className="btn btn-primary"
        >
          Register User
        </button>
      </div>
    </form>
  );
});

export default UserForm;

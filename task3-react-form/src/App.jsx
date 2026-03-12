import React, { useState } from 'react';
import UserForm from './components/UserForm';

/**
 * Task 3: React Controlled Form with Ref
 * Parent Component that stores all form data and controls the child form component
 * Demonstrates controlled components, lifted state, and ref-based parent control
 */
function App() {
  // State to store all form data in Parent component (lifted state)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });

  // State for validation errors
  const [errors, setErrors] = useState({});

  // State for form submission status
  const [statusMessage, setStatusMessage] = useState(null);

  // Update form data - passed to child component
  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Validate individual field
  const validateField = (fieldName, value) => {
    switch (fieldName) {
      case 'name':
        if (!value || value.trim() === '') {
          return 'Name is required';
        }
        break;
      case 'email':
        if (!value || !value.includes('@')) {
          return 'Email must contain @';
        }
        break;
      case 'age':
        const ageNum = parseInt(value, 10);
        if (!value || isNaN(ageNum) || ageNum <= 0) {
          return 'Age must be greater than 0';
        }
        break;
      default:
        return '';
    }
    return '';
  };

  // Validate all fields
  const validateAll = () => {
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      age: validateField('age', formData.age)
    };

    setErrors(newErrors);
    
    // Check if there are any errors
    return !Object.values(newErrors).some(error => error !== '');
  };

  // Handle form submission
  const handleSubmit = () => {
    if (validateAll()) {
      setStatusMessage({
        type: 'success',
        message: 'User registered successfully! 🎉'
      });
      
      // Reset form after successful submission
      setTimeout(() => {
        handleReset();
      }, 2000);
    } else {
      setStatusMessage({
        type: 'error',
        message: 'Please fix the errors above.'
      });
    }
  };

  // Handle reset - called from parent or child
  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      age: ''
    });
    setErrors({});
    setStatusMessage(null);
  };

  return (
    <div className="app-container">
      <h1>User Registration System</h1>
      <p className="subtitle">Task 3: Controlled Form with useRef, forwardRef & useImperativeHandle</p>
      
      <div className="form-container">
        {/* Child Component - UserForm */}
        <UserForm
          formData={formData}
          errors={errors}
          updateFormData={updateFormData}
          onReset={handleReset}
          onSubmit={handleSubmit}
          validateField={validateField}
        />
        
        {/* Status Message */}
        {statusMessage && (
          <div className={`status-message ${statusMessage.type}`}>
            {statusMessage.message}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

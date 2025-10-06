import React, { useState } from "react";

// A reusable input component for consistency
const FormInput = ({ 
  placeholder, 
  type = "text", 
  name, 
  value, 
  onChange,
  error,
  onBlur
}) => (
  <div className="w-full">
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow ${
        error ? 'border-red-500' : 'border-gray-200'
      }`}
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

// OTP Verification Modal Component
const OTPVerificationModal = ({ 
  isOpen, 
  onClose, 
  email, 
  onVerify, 
  onResend,
  isLoading 
}) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !e.target.value && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    onVerify(otpValue);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Verify Your Email</h2>
        <p className="text-gray-600 mb-6">
          We've sent a 6-digit verification code to <strong>{email}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-between mb-6">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onFocus={(e) => e.target.select()}
                className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            ))}
          </div>

          {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onResend}
              disabled={isLoading}
              className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              Resend OTP
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify'}
            </button>
          </div>
        </form>

        <button
          onClick={onClose}
          className="w-full mt-4 text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

const Join = () => {
  const [accountType, setAccountType] = useState("organisation");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    jobTitle: "",
    organization: "",
    website: "",
    workEmail: "",
    phoneNumber: "",
    city: "",
    registrationNumber: "",
    referralCode: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isOTPModalOpen, setIsOTPModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [registrationStep, setRegistrationStep] = useState('form'); // 'form', 'otp', 'success'
  
  // Serverless OTP state management
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [otpExpiry, setOtpExpiry] = useState(null);

  // Validation rules
  const validateField = (name, value) => {
    const validations = {
      firstName: value.trim() ? '' : 'First name is required',
      lastName: value.trim() ? '' : 'Last name is required',
      jobTitle: value.trim() ? '' : 'Job title is required',
      organization: value.trim() ? '' : 'Organization is required',
      website: {
        test: (val) => /^https?:\/\/.+\..+/.test(val),
        message: 'Please enter a valid website URL'
      },
      workEmail: {
        test: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        message: 'Please enter a valid email address'
      },
      phoneNumber: {
        test: (val) => /^\+?[\d\s-()]{10,}$/.test(val),
        message: 'Please enter a valid phone number'
      },
      city: value.trim() ? '' : 'City is required',
      registrationNumber: value.trim() ? '' : 'Registration number is required',
    };

    const validation = validations[name];
    
    if (!validation) return '';

    if (typeof validation === 'string') {
      return validation;
    }

    return validation.test(value) ? '' : validation.message;
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== 'referralCode') { // referralCode is optional
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });
    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleInputBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  // Serverless OTP generation
  const generateOTP = () => {
    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiryTime = new Date().getTime() + (10 * 60 * 1000); // 10 minutes from now
    
    setGeneratedOTP(otp);
    setOtpExpiry(expiryTime);
    
    return otp;
  };

  // Serverless OTP verification
  const verifyOTP = (enteredOTP) => {
    const currentTime = new Date().getTime();
    
    if (currentTime > otpExpiry) {
      throw new Error('OTP has expired. Please request a new one.');
    }
    
    if (enteredOTP !== generatedOTP) {
      throw new Error('Invalid OTP. Please try again.');
    }
    
    return { success: true, message: 'OTP verified successfully' };
  };

  // Simulate sending OTP (in a real app, this would call your serverless function)
  const sendOTP = async (email) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const otp = generateOTP();
          
          // In a real application, you would:
          // 1. Call a serverless function to send the OTP via email/SMS
          // 2. The serverless function would handle the actual email sending
          // 3. For demo purposes, we'll just log it and show an alert
          
          console.log(`OTP for ${email}: ${otp}`); // For testing purposes
          alert(`Demo: OTP sent to ${email}: ${otp}`); // Remove this in production
          
          resolve({ success: true, message: 'OTP sent successfully' });
        } catch (error) {
          reject(new Error('Failed to send OTP'));
        }
      }, 1000); // Simulate network delay
    });
  };

  // Serverless user registration simulation
  const registerUser = async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          // In a real application, you would:
          // 1. Call a serverless function to register the user
          // 2. The serverless function would handle database operations
          // 3. For demo purposes, we'll just simulate success
          
          console.log('User registered:', userData);
          resolve({ success: true, message: 'Registration completed successfully' });
        } catch (error) {
          reject(new Error('Registration failed'));
        }
      }, 1000); // Simulate network delay
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Mark all fields as touched to show errors
      const allTouched = {};
      Object.keys(formData).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsLoading(true);
    
    try {
      // Send OTP using serverless approach
      await sendOTP(formData.workEmail);
      setIsOTPModalOpen(true);
      setRegistrationStep('otp');
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerify = async (otp) => {
    setIsLoading(true);
    
    try {
      // Verify OTP using serverless approach
      await verifyOTP(otp);
      
      // If OTP is valid, complete registration
      await registerUser(formData);
      
      setIsOTPModalOpen(false);
      setRegistrationStep('success');
      alert('Registration completed successfully!');
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        jobTitle: "",
        organization: "",
        website: "",
        workEmail: "",
        phoneNumber: "",
        city: "",
        registrationNumber: "",
        referralCode: "",
      });
      
      // Clear OTP data
      setGeneratedOTP('');
      setOtpExpiry(null);
      
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    
    try {
      await sendOTP(formData.workEmail);
      alert('OTP resent successfully!');
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Create your Talrn Account
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Talrn is an exclusive network of the world's top talent. We provide
            access to top companies and resources that can help accelerate your
            growth.
          </p>
        </div>

        {/* Account Type Selector */}
        <div className="flex justify-center items-center gap-8 mb-10">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="accountType"
              value="organisation"
              checked={accountType === "organisation"}
              onChange={() => setAccountType("organisation")}
              className="hidden"
            />
            <span
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                accountType === "organisation"
                  ? "border-blue-600"
                  : "border-gray-300"
              }`}
            >
              {accountType === "organisation" && (
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
              )}
            </span>
            <span className="ml-3 text-lg text-gray-700">Organisation</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="accountType"
              value="individual"
              checked={accountType === "individual"}
              onChange={() => setAccountType("individual")}
              className="hidden"
            />
            <span
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                accountType === "individual"
                  ? "border-blue-600"
                  : "border-gray-300"
              }`}
            >
              {accountType === "individual" && (
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
              )}
            </span>
            <span className="ml-3 text-lg text-gray-700">Individual</span>
          </label>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput
              placeholder="First Name *"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.firstName && errors.firstName}
            />
            <FormInput
              placeholder="Last Name *"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.lastName && errors.lastName}
            />
            <FormInput
              placeholder="Job title *"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.jobTitle && errors.jobTitle}
            />
            <FormInput
              placeholder="Organization *"
              name="organization"
              value={formData.organization}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.organization && errors.organization}
            />
            <FormInput
              placeholder="Website *"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.website && errors.website}
            />

            {/* Special input for work email */}
            <div className="w-full">
              <div className={`flex items-center bg-white border rounded-lg focus-within:ring-2 focus-within:ring-blue-500 transition-shadow ${
                touched.workEmail && errors.workEmail ? 'border-red-500' : 'border-gray-200'
              }`}>
                <input
                  type="email"
                  name="workEmail"
                  placeholder="Work email *"
                  value={formData.workEmail}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  className="w-full px-4 py-3 bg-transparent focus:outline-none"
                />
              </div>
              {touched.workEmail && errors.workEmail && (
                <p className="text-red-500 text-sm mt-1">{errors.workEmail}</p>
              )}
            </div>

            <FormInput
              placeholder="Phone number *"
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.phoneNumber && errors.phoneNumber}
            />
            <FormInput
              placeholder="City *"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.city && errors.city}
            />
            <FormInput
              placeholder="Corporate Registration Number *"
              name="registrationNumber"
              value={formData.registrationNumber}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.registrationNumber && errors.registrationNumber}
            />
            <FormInput
              placeholder="Referral code"
              name="referralCode"
              value={formData.referralCode}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
            />
          </div>

          {/* Submit Button */}
          <div className="text-center mt-10">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 text-white font-semibold py-3 px-12 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isLoading ? 'Sending OTP...' : 'Register'}
            </button>
          </div>
        </form>

        {/* OTP Verification Modal */}
        <OTPVerificationModal
          isOpen={isOTPModalOpen}
          onClose={() => setIsOTPModalOpen(false)}
          email={formData.workEmail}
          onVerify={handleOTPVerify}
          onResend={handleResendOTP}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default Join;

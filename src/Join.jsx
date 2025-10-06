import React, { useState } from "react";

// A reusable input component for consistency
const FormInput = ({ placeholder, type = "text", name, value, onChange }) => (
  <input
    type={type}
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
  />
);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form data submitted:", formData);
    alert("Registration submitted! (Check console for data)");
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
            />
            <FormInput
              placeholder="Last Name *"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
            />
            <FormInput
              placeholder="Job title *"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
            />
            <FormInput
              placeholder="Organization *"
              name="organization"
              value={formData.organization}
              onChange={handleInputChange}
            />
            <FormInput
              placeholder="Website *"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
            />

            {/* Special input for work email */}
            <div className="flex items-center bg-white border border-gray-200 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 transition-shadow">
              <input
                type="email"
                name="workEmail"
                placeholder="Work email *"
                value={formData.workEmail}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-transparent focus:outline-none"
              />
              <span className="text-gray-500 pr-4">@website.com</span>
            </div>

            <FormInput
              placeholder="Phone number *"
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
            />
            <FormInput
              placeholder="City *"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
            />
            <FormInput
              placeholder="Corporate Registration Number *"
              name="registrationNumber"
              value={formData.registrationNumber}
              onChange={handleInputChange}
            />
            <FormInput
              placeholder="Referral code"
              name="referralCode"
              value={formData.referralCode}
              onChange={handleInputChange}
            />
          </div>

          {/* Submit Button */}
          <div className="text-center mt-10">
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold py-3 px-12 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105 shadow-lg"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Join;

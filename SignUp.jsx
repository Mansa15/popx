import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRadioChange = (e) => {
    setFormData(prev => ({
      ...prev,
      isAgency: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate all fields
    if (
      formData.fullName &&
      formData.phoneNumber &&
      formData.email &&
      formData.password &&
      formData.companyName
    ) {
      // Store user data
      localStorage.setItem('user', JSON.stringify({
        ...formData,
        isLoggedIn: true,
      }));
      navigate('/account-settings');
    }
  };

  return (
    <div className="page-transition">
      <div className="mobile-frame min-h-screen flex flex-col p-8 overflow-y-auto">
        {/* Decorative Circle */}
        <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold shadow-lg">
          1
        </div>

        {/* Header Section */}
        <div className="text-center pt-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Create your
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            <span className="text-primary">PopX</span> account
          </h2>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex-1 space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="Merry Doe"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Phone number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Merry Doe"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
              required
            />
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Email address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Merry Doe"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="password"
              placeholder="Merry Doe"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
              required
            />
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Company name
            </label>
            <input
              type="text"
              name="companyName"
              placeholder="Merry Doe"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
            />
          </div>

          {/* Are you an Agency */}
          <div className="py-4">
            <label className="block text-sm font-semibold text-gray-800 mb-4">
              Are you an Agency? <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleRadioChange}
                  className="w-5 h-5 text-primary cursor-pointer"
                />
                <span className="ml-2 text-gray-800 font-semibold">Yes</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleRadioChange}
                  className="w-5 h-5 text-primary cursor-pointer"
                />
                <span className="ml-2 text-gray-800 font-semibold">No</span>
              </label>
            </div>
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300 mt-8"
          >
            Create Account
          </button>
        </form>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center pt-6 border-t border-borderGray mt-6">
          <Link
            to="/"
            className="text-primary hover:text-blue-800 font-semibold text-sm transition-colors"
          >
            ← Back
          </Link>
          <Link
            to="/login"
            className="text-primary hover:text-blue-800 font-semibold text-sm transition-colors"
          >
            Login →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

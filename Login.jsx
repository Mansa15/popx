import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      // Simulate successful login
      localStorage.setItem('user', JSON.stringify({ email, isLoggedIn: true }));
      navigate('/account-settings');
    }
  };

  return (
    <div className="page-transition">
      <div className="mobile-frame min-h-screen flex flex-col justify-between p-8">
        {/* Header Section */}
        <div className="text-center pt-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Signin to your
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            <span className="text-primary">PopX</span> account
          </h2>
          <p className="text-gray-600 text-sm mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-center space-y-6">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-borderGray rounded-lg text-gray-800 placeholder-gray-400 focus:border-primary"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gray-400 hover:bg-gray-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300 mt-8"
          >
            Login
          </button>
        </form>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center pt-6 border-t border-borderGray">
          <Link
            to="/"
            className="text-primary hover:text-blue-800 font-semibold text-sm transition-colors"
          >
            ← Back
          </Link>
          <Link
            to="/signup"
            className="text-primary hover:text-blue-800 font-semibold text-sm transition-colors"
          >
            Create Account →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AccountSettings = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page-transition">
      <div className="mobile-frame min-h-screen flex flex-col p-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
        </div>

        {/* Profile Section */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-6">
          {/* Profile Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {user.fullName?.charAt(0).toUpperCase() || 'M'}
            </div>
            {/* Camera Icon */}
            <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-2 shadow-md cursor-pointer hover:bg-blue-800 transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>

          {/* User Info */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              {user.fullName || 'Merry Doe'}
            </h2>
            <p className="text-gray-600 mt-1">
              {user.email || 'marray@Gmail.Com'}
            </p>
          </div>

          {/* Bio Section */}
          <p className="text-gray-700 text-center text-sm leading-relaxed max-w-xs">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 mt-8">
          <button
            className="w-full bg-primary hover:bg-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300"
          >
            Edit Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-300"
          >
            Logout
          </button>
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-center pt-6 border-t border-borderGray mt-6">
          <Link
            to="/"
            className="text-primary hover:text-blue-800 font-semibold text-sm transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;

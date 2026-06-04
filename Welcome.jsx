import React from 'react';
import { Link } from 'react-router-dom';

// Decorative circle positions based on the design
const circles = [
  { num: 12, top: '8%', left: '8%' },
  { num: 8, top: '18%', left: '68%' },
  { num: 6, top: '28%', left: '30%' },
  { num: 7, top: '32%', left: '42%' },
  { num: 1, top: '38%', left: '48%' },
  { num: 2, top: '44%', left: '50%' },
  { num: 3, top: '50%', left: '54%' },
  { num: 4, top: '56%', left: '58%' },
  { num: 5, top: '62%', left: '62%' },
  { num: 16, top: '68%', left: '45%' },
  { num: 13, top: '78%', left: '18%' },
  { num: 15, top: '82%', left: '58%' },
  { num: 14, top: '90%', left: '12%' },
  { num: 11, top: '90%', left: '62%' },
  { num: 10, top: '88%', left: '28%' },
  { num: 9, top: '88%', left: '45%' },
];

const Welcome = () => {
  return (
    <div className="page-transition">
      <div className="mobile-frame relative min-h-screen flex flex-col justify-between p-6 overflow-hidden">
        {/* Decorative Background Circles */}
        {circles.map((circle) => (
          <div
            key={circle.num}
            className="floating-circle absolute w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm shadow-lg pointer-events-none opacity-70 hover:opacity-100 transition-opacity"
            style={{
              top: circle.top,
              left: circle.left,
              animationDelay: `${circle.num * 0.1}s`,
            }}
          >
            {circle.num}
          </div>
        ))}

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-primary">PopX</span>
          </h1>
          <p className="text-gray-600 text-base mb-8 leading-relaxed max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="relative z-20 flex flex-col gap-4 mt-auto">
          <Link
            to="/signup"
            className="w-full bg-primary hover:bg-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300 text-center"
          >
            Create Account
          </Link>
          <Link
            to="/login"
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-300 text-center"
          >
            Already Registered? Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;

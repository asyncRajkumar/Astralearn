import React, { useEffect } from 'react';

const Analytics = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.animate-element').forEach(el => {
        el.classList.add('animate');
      });
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full text-center">
        {/* Animated blue circle */}
        <div className="relative mx-auto mb-8">
          <div className="w-32 h-32 rounded-full bg-blue-500 mx-auto opacity-0 animate-element"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg 
              className="w-16 h-16 text-white opacity-0 animate-element" 
              style={{ animationDelay: "0.2s" }}
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" 
              />
            </svg>
          </div>
        </div>
        
        {/* Animated text */}
        <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 opacity-0 animate-element" style={{ animationDelay: "0.4s" }}>
          <span className="block">Coming</span>
          <span className="block mt-2">Soon</span>
        </h1>
        
        {/* Description */}
        <p className="text-lg text-blue-600 mb-8 opacity-0 animate-element" style={{ animationDelay: "0.6s" }}>
          Our analytics dashboard is under development
        </p>
      </div>

      <style >{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes expandWidth {
          from {
            width: 0;
          }
          to {
            width: 75%;
          }
        }
        
        .animate-element.animate {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .progress-bar.animate {
          animation: expandWidth 2s ease-out forwards;
          animation-delay: 1s !important;
        }
      `}</style>
    </div>
  );
};

export default Analytics;
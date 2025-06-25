import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;
  const { user, loadingUser } = useAuth();

  useEffect(() => {
    if (loadingUser) return; // Wait until user is loaded
    console.log('ProgressProvider: user =', user, 'loadingUser =', loadingUser);
    const fetchProgress = async () => {
      try {
        if (!user) {
          throw new Error('Not authenticated');
        }

        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const res = await axios.get(`${apiUrl}/api/v1/progress/user-progress`, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        
        // Validate response data
        if (!res.data || typeof res.data !== 'object') {
          throw new Error('Invalid response format from server');
        }

        // Transform data to match expected format
        const transformedData = {
          overallProgress: res.data.overallProgress || 0,
          skillsMastered: res.data.skillsMastered || 0,
          hoursSpent: res.data.hoursSpent || 0,
          skillProficiency: res.data.skillProficiency || {},
          assessmentHistory: res.data.assessmentHistory || []
        };

        setProgressData(transformedData);
        setError(null);
        setRetryCount(0); // Reset retry count on success
      } catch (err) {
        console.error('Progress fetch error:', err);
        
        // Handle different types of errors
        if (err.response?.status === 401 || err.message === 'Not authenticated') {
          setError('Authentication required. Please log in again.');
        } else if (err.response?.status === 404) {
          setError('Progress data not found.');
        } else if (retryCount < maxRetries) {
          // Retry with exponential backoff
          const delay = Math.pow(2, retryCount) * 1000; // 1s, 2s, 4s, etc.
          setTimeout(() => {
            setRetryCount(prev => prev + 1);
            fetchProgress();
          }, delay);
        } else {
          setError(err.response?.data?.message || 
            'Failed to fetch progress data. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, [retryCount, user, loadingUser]);

  if (loadingUser) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600">Loading authentication...</p>
      </div>
    );
  }

  return (
    <ProgressContext.Provider value={{ progressData, loading, error }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

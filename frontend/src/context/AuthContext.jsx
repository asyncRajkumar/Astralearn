import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

// Dummy user data
const DUMMY_USERS = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123'
  }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      console.log('AuthProvider: Restored user from localStorage:', JSON.parse(savedUser));
    } else {
      console.log('AuthProvider: No user found in localStorage');
    }
    setLoadingUser(false);
    console.log('AuthProvider: loadingUser set to false');
  }, []);

  const login = async (email, password) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = DUMMY_USERS.find(u => u.email === email && u.password === password);
    
    if (!foundUser) {
      throw new Error('Invalid credentials');
    }

    const { password: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    localStorage.setItem('token', 'dummy-token'); // Ensure dummy token is set for API
    console.log('AuthProvider: login set user and token:', userWithoutPassword, 'token:', localStorage.getItem('token'));
  };

  const signup = async (name, email, password) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (DUMMY_USERS.some(u => u.email === email)) {
      throw new Error('Email already exists');
    }

    const newUser = {
      id: String(DUMMY_USERS.length + 1),
      name,
      email
    };

    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('token', 'dummy-token'); // Ensure dummy token is set for API
    console.log('AuthProvider: signup set user and token:', newUser, 'token:', localStorage.getItem('token'));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token'); // Remove token on logout
    console.log('AuthProvider: logout removed user and token');
    navigate('/');
  };

  const forgotPassword = async (email) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = DUMMY_USERS.find(u => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }
    
    // In a real app, this would send a password reset email
    alert('Password reset link sent to your email!');
  };

  return (
    <AuthContext.Provider value={{ user, loadingUser, login, signup, logout, forgotPassword, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
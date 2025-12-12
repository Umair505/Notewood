import React, { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Navigate } from 'react-router'; // Use 'react-router-dom' for Navigate
import Loading from '../components/Loading';

/**
 * PublicRoute component restricts access to pages like Login/Signup if the user is already authenticated.
 * It redirects logged-in users to the home page or dashboard.
 */
const PublicRoute = ({ children }) => {
    // Note: useAuthContext or useContext(AuthContext) is the correct way if you're not using React's new 'use' hook.
    // Assuming AuthContext provides 'user' and 'loading'
    const { user, loading } = useContext(AuthContext); 
    
    // 1. Show loading state while determining auth status
    if (loading) {
        return <Loading />;
    }

    // 2. If the user IS logged in, redirect them to the home page ('/')
    if (user && user.email) {
        // Redirect to a dashboard or home page. 'replace' prevents going back to login via the browser back button.
        return <Navigate to="/" replace />; 
    }

    // 3. If the user is NOT logged in, render the child component (e.g., Login or Signup)
    return children;
};

export default PublicRoute;
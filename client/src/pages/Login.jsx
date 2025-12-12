import React, { useContext } from 'react';
import { FcGoogle } from 'react-icons/fc';
import loginAnimation from "../assets/login.json";
import Lottie from 'lottie-react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
  const { login, signInWithGoogle,user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/';
  
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    // --- NEW VALIDATION LOGIC ---
    if (!email.toLowerCase().endsWith('@eastdelta.edu.bd')) {
        toast.error('Access restricted to East Delta University students.');
        return;
    }
    // ---------------------------

    login(email, password)
      .then(() => {
        toast.success('Welcome back to Notewood!');
        form.reset();
        navigate(from);
      })
      .catch((error) => {
        toast.error(error.message || 'Login failed');
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        // Optional: Check Google email domain as well if you want strict enforcement on Google Login too
        const userEmail = result.user.email;
        if (!userEmail.toLowerCase().endsWith('@eastdelta.edu.bd')) {
            // If you want to block Google logins that aren't EDU, you would delete the user here
            // But usually, standard flow just allows sign in. 
            // If strict:
            // await result.user.delete(); 
            // toast.error("Please use your @eastdelta.edu.bd Google account");
            // return;
        }
        
        toast.success('Google sign-in successful');
        navigate(from);
      })
      .catch((error) => {
        toast.error(error.message || 'Google sign-in failed');
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2E7D32]/10 to-gray-50 font-inter">
      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row items-center justify-center gap-12">
        
        {/* Left Side - Lottie Animation */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
          <div className="max-w-md">
            <Lottie
              animationData={loginAnimation}
              loop={true}
              className="w-full h-auto"
            />
          </div>
          <div className="mt-8 text-center">
            <h1 className="text-3xl font-bold text-[#1E1E1E] font-poppins mb-2">Welcome Back!</h1>
            <p className="text-gray-600 max-w-md">
              Sign in with your East Delta University ID to access your notes.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 max-w-md">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E2E8F0]">
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-[#1E1E1E] font-poppins">Student Login</h2>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">EDU Students Only</p>
              </div>

              {/* Email/Password Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-sm font-medium text-[#1E1E1E]">
                    University Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 focus:border-[#2E7D32] transition-all"
                      placeholder="ID@eastdelta.edu.bd"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="password" className="block text-sm font-medium text-[#1E1E1E]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 focus:border-[#2E7D32] transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 bg-[#2E7D32] hover:bg-[#256628] text-white font-medium rounded-xl shadow-md shadow-[#2E7D32]/20 transition-all duration-300 transform hover:scale-[1.01]"
                >
                  Sign In
                </button>
              </form>

              {/* Divider */}
              <div className="my-6 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Google Sign-In */}
              <div>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full inline-flex justify-center items-center py-3 px-4 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 transition-all"
                >
                  <FcGoogle className="h-5 w-5 mr-2" />
                  Sign in with Google
                </button>
              </div>

              {/* Sign Up Link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link to="/signup" className="font-medium text-[#2E7D32] hover:text-[#1b5e20] transition-colors">
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
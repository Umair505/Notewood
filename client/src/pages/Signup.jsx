import React, { useState, use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../provider/AuthProvider';

const Signup = () => {
  const { createUser } = use(AuthContext);
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const password = watch('password');
  const [photoPreview, setPhotoPreview] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  // Handle image preview
  const handlePhotoChange = (e) => {
    const url = e.target.value;
    setPhotoPreview(url || null);
  };

  // Submit handler
  const onSubmit = async (data) => {

    // === STRICT EDU EMAIL CHECK ===
    if (!data.email.toLowerCase().endsWith('@eastdelta.edu.bd')) {
      toast.error("Only East Delta University emails are allowed.");
      return;
    }

    if (data.password !== data.confirmPassword) {
      toast.error("Passwords don't match!");
      return;
    }

    try {
      await createUser(data.email, data.password, data.name, data.photoURL);
      toast.success("Account created successfully!");
      navigate(from);
    } catch (error) {
      toast.error(error.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-4">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-10">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1F2937] tracking-tight">Create Your NoteWood Account</h1>
          <p className="text-gray-600 mt-2">SOSET Students Only — Use Your EDU Email</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Photo URL */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Profile Photo URL
            </label>

            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full border border-gray-200 overflow-hidden bg-gray-100">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                    onError={() => setPhotoPreview(null)}
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-gray-400">
                    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                )}
              </div>

              <input
                type="url"
                {...register('photoURL')}
                placeholder="https://example.com/profile.jpg"
                onChange={handlePhotoChange}
                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2C6E63] focus:border-[#2C6E63]"
              />
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm mb-1 font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              {...register('name', { required: 'Name is required' })}
              placeholder="Miftahul Jannat"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2C6E63]"
            />
            {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-1 font-medium text-gray-700">EDU Email Address</label>
            <input
              type="email"
              {...register('email', {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address"
                }
              })}
              placeholder="yourID@eastdelta.edu.bd"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2C6E63]"
            />
            <p className="text-xs text-gray-500 mt-1">Only @eastdelta.edu.bd emails allowed</p>
            {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-1 font-medium text-gray-700">Password</label>
            <input
              type="password"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Minimum 8 characters' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                  message: 'Must include uppercase, lowercase & number'
                }
              })}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2C6E63]"
            />
            {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm mb-1 font-medium text-gray-700">Confirm Password</label>
            <input
              type="password"
              {...register('confirmPassword', {
                required: "Please confirm password",
                validate: value => value === password || "Passwords do not match"
              })}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2C6E63]"
            />
            {errors.confirmPassword && <p className="text-sm text-red-600 mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Submit Button */}
          <div className="col-span-2 mt-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#2C6E63] hover:bg-[#24594F] text-white font-semibold rounded-lg transition-all shadow-sm"
            >
              Create Account
            </button>
          </div>
        </form>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-[#2C6E63] font-semibold hover:underline">
              Log in
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Signup;

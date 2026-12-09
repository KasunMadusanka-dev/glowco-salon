
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  UserPlus,
  X,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

const PHONE_ERROR_MESSAGE =
  'Please enter a valid Sri Lankan mobile number (e.g. 077 123 4567 or +94 77 123 4567).';

function validateSriLankanMobile(phone) {
  const digits = phone.replace(/\D/g, '');

  return (
    /^07\d{8}$/.test(digits) ||
    /^947\d{8}$/.test(digits) ||
    /^00947\d{8}$/.test(digits)
  );
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notification, setNotification] = useState(null);
  const [phoneError, setPhoneError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === 'phone') {
      setPhoneError('');
    }

    setNotification(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateSriLankanMobile(formData.phone)) {
      setPhoneError(PHONE_ERROR_MESSAGE);
      document.getElementById('phone')?.focus();
      return;
    }

    setPhoneError('');

    if (formData.password.length < 8) {
      setNotification({
        type: 'error',
        message: 'Password must contain at least 8 characters.',
      });
      document.getElementById('password')?.focus();
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setNotification({
        type: 'error',
        message: 'Passwords do not match. Please try again.',
      });
      return;
    }

    console.log('Registration UI submitted:', {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
    });

    setNotification({
      type: 'success',
      message: 'Registration UI is ready. Account creation will be connected later.',
    });
  };

  const closeNotification = () => {
    setNotification(null);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] px-5 py-10 text-[#2B1E16] sm:px-8">
      <Link
        to="/"
        className="absolute right-6 top-7 inline-flex items-center gap-2 text-sm font-medium text-[#8B705A] transition hover:text-[#2B1E16] sm:right-10"
      >
        <ArrowLeft size={17} />
        Back to Website
      </Link>

      <div className="mx-auto flex min-h-[85vh] w-full max-w-lg items-center justify-center pt-12">
        <div className="w-full rounded-3xl border border-[#E8DDD0] bg-white p-7 shadow-[0_15px_60px_rgba(43,30,22,0.06)] sm:p-10">
          <div className="mb-8 text-center">
            <p className="font-serif text-4xl font-semibold tracking-wide text-[#2B1E16]">
              Glow & Co.
            </p>

            <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#A38D78]">
              Salon
            </p>

            <div className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#F5EFE6] text-[#8B705A]">
              <UserPlus size={23} />
            </div>

            <h1 className="mt-4 font-serif text-3xl text-[#2B1E16]">
              Create Your Account
            </h1>

            <p className="mt-2 text-sm text-[#88796B]">
              Join us for a more personal salon experience
            </p>
          </div>

          {/* Non-blocking notification */}
          {notification && (
            <div
              role={notification.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
                notification.type === 'error'
                  ? 'border-red-200 bg-red-50 text-red-800'
                  : 'border-green-200 bg-green-50 text-green-800'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {notification.type === 'error' ? (
                  <AlertCircle size={19} />
                ) : (
                  <CheckCircle size={19} />
                )}
              </div>

              <p className="flex-1 text-sm leading-6">
                {notification.message}
              </p>

              <button
                type="button"
                onClick={closeNotification}
                aria-label="Close notification"
                className="shrink-0 rounded-md p-1 transition hover:bg-black/5"
              >
                <X size={18} />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-[#49372B]"
              >
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A38D78]"
                />

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#49372B]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A38D78]"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-[#49372B]"
              >
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A38D78]"
                />

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? 'phone-error' : undefined}
                  required
                  className={`w-full rounded-xl border bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:ring-2 ${
                    phoneError
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-[#E8DDD0] focus:border-[#8B705A] focus:ring-[#E8DDD0]'
                  }`}
                />
              </div>

              {phoneError && (
                <p
                  id="phone-error"
                  role="alert"
                  className="mt-2 text-sm leading-5 text-red-600"
                >
                  {phoneError}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#49372B]"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A38D78]"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-12 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A38D78] hover:text-[#2B1E16]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#88796B]">
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-[#49372B]"
              >
                Confirm Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A38D78]"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-12 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A38D78] hover:text-[#2B1E16]"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#2B1E16] px-6 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#49372B] focus:outline-none focus:ring-2 focus:ring-[#A38D78] focus:ring-offset-2"
            >
              Create Account
            </button>
          </form>

          <div className="my-7 h-px bg-[#F0E8DF]" />

          <p className="text-center text-sm text-[#88796B]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#8B705A] transition hover:text-[#2B1E16]"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <p className="text-center text-xs text-[#A38D78]">
        © Glow & Co. Salon. All rights reserved.
      </p>
    </div>
  );
}

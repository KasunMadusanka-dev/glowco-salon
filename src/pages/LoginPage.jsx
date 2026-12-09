
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Gem,
  Heart,
} from 'lucide-react';

import salonImage from '../assets/glowco-login-salon-photo.png';

export default function LoginPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary Demo Login - Replace with real backend authentication later.
    const customerName = email
      .split('@')[0]
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

    const customer = {
      name: customerName || 'Customer',
      email: email.trim().toLowerCase(),
    };

    localStorage.setItem('glowco_customer', JSON.stringify(customer));

    // Close the mobile keyboard before navigation.
    document.activeElement?.blur();

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#2B1E16] lg:grid lg:grid-cols-2">

      {/* Left Side - Salon Image */}
      <section className="relative hidden min-h-screen overflow-hidden lg:block">
        <img
          src={salonImage}
          alt="Glow & Co. Salon beauty experience"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#21150E]/90 via-[#21150E]/15 to-transparent" />

        <div className="absolute bottom-12 left-10 right-10 text-white xl:left-14 xl:right-14">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#E8DDD0]">
            Glow & Co. Salon
          </p>

          <h1 className="max-w-xl font-serif text-5xl leading-tight xl:text-6xl">
            Your beauty journey starts here.
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/85 xl:text-base">
            Sign in to manage your appointments, explore your bookings
            and enjoy a more personal salon experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6 text-sm text-[#F5EBDD]">
            <span className="flex items-center gap-2">
              <Gem size={19} />
              Premium Care
            </span>

            <span className="flex items-center gap-2">
              <Heart size={19} />
              Expert Beauty Care
            </span>
          </div>
        </div>
      </section>

      {/* Right Side - Login Form */}
      <section className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <Link
          to="/"
          className="absolute right-6 top-7 inline-flex items-center gap-2 text-sm font-medium text-[#8B705A] transition hover:text-[#2B1E16] sm:right-10"
        >
          <ArrowLeft size={17} />
          Back to Website
        </Link>

        <div className="w-full max-w-md pt-10">
          <div className="rounded-3xl border border-[#E8DDD0] bg-white p-7 shadow-[0_15px_60px_rgba(43,30,22,0.06)] sm:p-10">

            <div className="mb-9 text-center">
              <p className="font-serif text-4xl font-semibold tracking-wide text-[#2B1E16]">
                Glow & Co.
              </p>

              <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#A38D78]">
                Salon
              </p>

              <h2 className="mt-9 font-serif text-3xl text-[#2B1E16]">
                Welcome Back
              </h2>

              <p className="mt-2 text-sm text-[#88796B]">
                Please sign in to your account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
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
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                  />
                </div>
              </div>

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
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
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
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm font-medium text-[#8B705A] transition hover:text-[#2B1E16]"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#2B1E16] px-6 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#49372B] focus:outline-none focus:ring-2 focus:ring-[#A38D78] focus:ring-offset-2"
              >
                Sign In
              </button>
            </form>

            <div className="my-7 h-px bg-[#F0E8DF]" />

            <p className="text-center text-sm text-[#88796B]">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-semibold text-[#8B705A] hover:text-[#2B1E16]"
              >
                Sign Up
              </Link>
            </p>
          </div>

          <p className="mt-7 text-center text-xs text-[#A38D78]">
            © Glow & Co. Salon. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}

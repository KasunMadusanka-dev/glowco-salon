
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserRound,
  Mail,
  Phone,
  ArrowLeft,
  Home,
  LogOut,
  Pencil,
  Save,
  X,
} from 'lucide-react';

export default function AccountPage() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('glowco_customer') || 'null');
    } catch {
      return null;
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState('');

  const [formData, setFormData] = useState({
    name: customer?.name || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
  });

  const handleEdit = () => {
    setFormData({
      name: customer.name || '',
      email: customer.email || '',
      phone: customer.phone || '',
    });

    setNotification('');
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotification('');
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedCustomer = {
      ...customer,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
    };

    localStorage.setItem(
      'glowco_customer',
      JSON.stringify(updatedCustomer)
    );

    setCustomer(updatedCustomer);
    setIsEditing(false);
    setNotification('Your profile has been updated successfully.');
  };

  const handleCancel = () => {
    setFormData({
      name: customer.name || '',
      email: customer.email || '',
      phone: customer.phone || '',
    });

    setIsEditing(false);
    setNotification('');
  };

  const handleLogout = () => {
    localStorage.removeItem('glowco_customer');
    navigate('/', { replace: true });
  };

  if (!customer) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFBF8] px-5">
        <div className="w-full max-w-md rounded-3xl border border-[#E8DDD0] bg-white p-8 text-center shadow-sm">
          <UserRound className="mx-auto mb-5 h-12 w-12 text-[#8B735E]" />

          <h1 className="font-serif text-3xl text-[#2B1E16]">
            Welcome to Glow & Co.
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#817469]">
            Please sign in to view your customer account.
          </p>

          <Link
            to="/login"
            className="mt-7 inline-flex rounded-full bg-[#2B1E16] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#3E2C22]"
          >
            Sign In
          </Link>

          <div className="mt-5">
            <Link
              to="/"
              className="text-sm text-[#817469] hover:text-[#2B1E16]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const customerName = customer.name || 'Customer';

  return (
    <div className="min-h-screen bg-[#FCFBF8] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-[#817469] transition hover:text-[#2B1E16]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A18A73]">
            Glow & Co. Salon
          </p>

          <h1 className="mt-3 font-serif text-4xl text-[#2B1E16] sm:text-5xl">
            My Account
          </h1>

          <p className="mt-3 text-sm text-[#817469]">
            Welcome back, {customerName}.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#E8DDD0] bg-white shadow-sm">

          <div className="bg-[#F5EFE6] px-6 py-8 sm:px-10">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2B1E16] text-white">
                <UserRound className="h-8 w-8" />
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#2B1E16]">
                  {customerName}
                </h2>

                <p className="mt-1 text-sm text-[#817469]">
                  Glow & Co. Customer
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10">

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-serif text-2xl text-[#2B1E16]">
                Personal Information
              </h3>

              {!isEditing && (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1E16] px-5 py-2.5 text-sm font-semibold text-[#2B1E16] transition hover:bg-[#F5EFE6]"
                >
                  <Pencil className="h-4 w-4" />
                  Edit Profile
                </button>
              )}
            </div>

            {notification && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
              >
                {notification}
              </div>
            )}

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-5">

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-[#49372B]"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A18A73]" />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#49372B]"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A18A73]" />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-[#49372B]"
                  >
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A18A73]" />

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      placeholder="Enter your phone number"
                      className="w-full rounded-xl border border-[#E8DDD0] bg-[#FCFBF8] py-3.5 pl-12 pr-4 text-base sm:text-sm outline-none transition focus:border-[#8B705A] focus:ring-2 focus:ring-[#E8DDD0]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#EFE7DE] pt-6 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8DDD0] px-6 py-3 text-sm font-semibold text-[#817469] transition hover:bg-[#F5EFE6]"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3E2C22]"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </button>

                </div>
              </form>
            ) : (
              <>
                <div className="space-y-5">

                  <div className="flex items-center gap-4 rounded-2xl border border-[#EFE7DE] p-4">
                    <Mail className="h-5 w-5 shrink-0 text-[#A18A73]" />

                    <div className="min-w-0">
                      <p className="text-xs text-[#A18A73]">
                        Email Address
                      </p>

                      <p className="mt-1 break-all text-sm text-[#2B1E16]">
                        {customer.email || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  {customer.phone && (
                    <div className="flex items-center gap-4 rounded-2xl border border-[#EFE7DE] p-4">
                      <Phone className="h-5 w-5 shrink-0 text-[#A18A73]" />

                      <div>
                        <p className="text-xs text-[#A18A73]">
                          Phone Number
                        </p>

                        <p className="mt-1 text-sm text-[#2B1E16]">
                          {customer.phone}
                        </p>
                      </div>
                    </div>
                  )}

                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-[#EFE7DE] pt-6 sm:flex-row sm:items-center sm:justify-between">

                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1E16] px-6 py-3 text-sm font-semibold text-[#2B1E16] transition hover:bg-[#F5EFE6]"
                  >
                    <Home className="h-4 w-4" />
                    Go to Home Page
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3E2C22]"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>

                </div>
              </>
            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#A18A73]">
          Thank you for choosing Glow & Co. Salon.
        </p>

      </div>
    </div>
  );
}

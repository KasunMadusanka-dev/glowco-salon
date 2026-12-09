
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Scissors,
  CalendarCheck,
  CalendarX,
} from 'lucide-react';

function getTodayISO() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');
}

function getStoredData(key, fallback) {
  try {
    const storedData = localStorage.getItem(key);

    return storedData ? JSON.parse(storedData) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from localStorage:`, error);
    return fallback;
  }
}

function formatBookingDate(date) {
  if (!date) return 'Date not available';

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat('en-LK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsedDate);
}

function formatBookingPrice(price) {
  if (price === null || price === undefined || price === '') {
    return null;
  }

  const numericPrice = typeof price === 'number'
    ? price
    : Number(String(price).replace(/[^\d.-]/g, ''));

  if (!Number.isFinite(numericPrice)) {
    return String(price);
  }

  return `LKR ${numericPrice.toLocaleString('en-LK')}`;
}

export default function MyBookingsPage() {
  const customer = getStoredData('glowco_customer', null);

  const customerEmail = customer?.email?.trim().toLowerCase() || '';

  const allBookings = getStoredData('glowco_bookings', []);

  const bookings = Array.isArray(allBookings) && customerEmail
    ? allBookings.filter((booking) => (
        booking.bookingType === 'customer' &&
        booking.customerEmail?.trim().toLowerCase() === customerEmail
      ))
    : [];

  const todayISO = getTodayISO();

  const upcomingBookings = bookings.filter((booking) => {
    const status = booking.status?.toLowerCase();

    return (
      booking.date >= todayISO &&
      status !== 'cancelled' &&
      status !== 'completed'
    );
  });

  return (
    <div className="min-h-screen bg-[#FCFBF8] px-5 py-10 text-[#2B1E16] sm:px-8">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/account"
          className="mb-10 inline-flex items-center gap-2 text-sm text-[#817469] transition hover:text-[#2B1E16]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Account
        </Link>

        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A18A73]">
            Glow & Co. Salon
          </p>

          <h1 className="mt-3 font-serif text-4xl text-[#2B1E16] sm:text-5xl">
            My Bookings
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#817469]">
            View your salon appointments and keep track of your booking history.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-[#E8DDD0] bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5EFE6]">
                <CalendarCheck className="h-5 w-5 text-[#8B735E]" />
              </div>

              <div>
                <p className="text-sm text-[#817469]">
                  Total Bookings
                </p>

                <p className="mt-1 text-2xl font-semibold text-[#2B1E16]">
                  {bookings.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DDD0] bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5EFE6]">
                <Clock className="h-5 w-5 text-[#8B735E]" />
              </div>

              <div>
                <p className="text-sm text-[#817469]">
                  Upcoming Appointments
                </p>

                <p className="mt-1 text-2xl font-semibold text-[#2B1E16]">
                  {upcomingBookings.length}
                </p>
              </div>
            </div>
          </div>

        </div>

        <div className="overflow-hidden rounded-3xl border border-[#E8DDD0] bg-white shadow-sm">

          <div className="border-b border-[#EFE7DE] px-6 py-6 sm:px-8">
            <h2 className="font-serif text-2xl text-[#2B1E16]">
              Booking History
            </h2>

            <p className="mt-2 text-sm text-[#817469]">
              Your previous and upcoming salon appointments.
            </p>
          </div>

          {!customerEmail ? (

            <div className="px-6 py-16 text-center sm:px-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE6]">
                <CalendarDays className="h-8 w-8 text-[#A18A73]" />
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#2B1E16]">
                Please Sign In
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#817469]">
                Please sign in to your customer account to view your salon
                appointments and booking history.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-full bg-[#2B1E16] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3E2C22]"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-full border border-[#DFD0BE] px-7 py-3 text-sm font-semibold text-[#2B1E16] transition hover:bg-[#F5EFE6]"
                >
                  Sign Up
                </Link>

              </div>
            </div>

          ) : bookings.length === 0 ? (

            <div className="px-6 py-16 text-center sm:px-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE6]">
                <CalendarDays className="h-8 w-8 text-[#A18A73]" />
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#2B1E16]">
                No Bookings Yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#817469]">
                You haven't made any appointments using this account yet.
                Explore our salon services and book your first appointment
                with us.
              </p>

              <Link
                to="/"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2B1E16] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3E2C22]"
              >
                <Scissors className="h-4 w-4" />
                Explore Our Services
              </Link>
            </div>

          ) : (

            <div className="divide-y divide-[#EFE7DE]">

              {bookings.map((booking) => {
                const formattedPrice = formatBookingPrice(booking.price);

                return (
                  <div
                    key={booking.reference}
                    className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                  >

                    <div>
                      <h3 className="font-serif text-xl text-[#2B1E16]">
                        {booking.service}
                      </h3>

                      <p className="mt-2 text-sm text-[#817469]">
                        {formatBookingDate(booking.date)} · {booking.time}
                      </p>

                      <p className="mt-1 text-sm text-[#817469]">
                        Stylist: {booking.stylist}
                      </p>

                      {booking.reference && (
                        <p className="mt-2 text-xs text-[#A18A73]">
                          Booking Reference: {booking.reference}
                        </p>
                      )}

                      {formattedPrice && (
                        <p className="mt-1 text-sm font-semibold text-[#8B735E]">
                          {formattedPrice}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#F5EFE6] px-4 py-2 text-xs font-semibold text-[#8B735E]">
                        {booking.status || 'Pending'}
                      </span>
                    </div>

                  </div>
                );
              })}

            </div>

          )}

        </div>

        <div className="mt-8 rounded-2xl border border-[#E8DDD0] bg-[#F5EFE6] p-5">
          <div className="flex items-start gap-3">
            <CalendarX className="mt-0.5 h-5 w-5 shrink-0 text-[#8B735E]" />

            <p className="text-sm leading-6 text-[#817469]">
              Only bookings made while signed in to this customer account
              will appear here. Guest bookings are not included in your
              booking history.
            </p>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-[#A18A73]">
          Thank you for choosing Glow & Co. Salon.
        </p>

      </div>
    </div>
  );
}

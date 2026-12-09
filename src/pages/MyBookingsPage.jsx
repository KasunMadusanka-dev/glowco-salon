
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Scissors,
  CalendarCheck,
  CalendarX,
} from 'lucide-react';

export default function MyBookingsPage() {
  // Temporary demo booking data.
  // Replace with real backend data when the backend is connected.
  const bookings = [];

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
                <p className="text-sm text-[#817469]">Total Bookings</p>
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
                <p className="text-sm text-[#817469]">Upcoming Appointments</p>
                <p className="mt-1 text-2xl font-semibold text-[#2B1E16]">
                  0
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

          {bookings.length === 0 ? (
            <div className="px-6 py-16 text-center sm:px-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE6]">
                <CalendarDays className="h-8 w-8 text-[#A18A73]" />
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#2B1E16]">
                No Bookings Yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#817469]">
                You haven't made any appointments yet. Explore our salon
                services and book your first appointment with us.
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
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                >
                  <div>
                    <h3 className="font-serif text-xl text-[#2B1E16]">
                      {booking.service}
                    </h3>

                    <p className="mt-2 text-sm text-[#817469]">
                      {booking.date} · {booking.time}
                    </p>

                    <p className="mt-1 text-sm text-[#817469]">
                      Stylist: {booking.stylist}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#F5EFE6] px-4 py-2 text-xs font-semibold text-[#8B735E]">
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-[#E8DDD0] bg-[#F5EFE6] p-5">
          <div className="flex items-start gap-3">
            <CalendarX className="mt-0.5 h-5 w-5 shrink-0 text-[#8B735E]" />

            <p className="text-sm leading-6 text-[#817469]">
              Booking information will appear here once your appointments are
              connected to your customer account.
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

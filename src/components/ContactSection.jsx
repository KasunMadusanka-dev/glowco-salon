
import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';

import { SALON_INFO } from '../data/salonData';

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

export default function ContactSection({ onBookNow }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    topic: 'General Inquiry',
    message: '',
  });

  const [phoneError, setPhoneError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handlePhoneChange = (e) => {
    const value = e.target.value;

    setFormData((previous) => ({
      ...previous,
      phone: value,
    }));

    if (phoneError) {
      setPhoneError(
        value.trim() && !validateSriLankanMobile(value)
          ? PHONE_ERROR_MESSAGE
          : '',
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.message.trim()) return;

    if (
      formData.phone.trim() &&
      !validateSriLankanMobile(formData.phone)
    ) {
      setPhoneError(PHONE_ERROR_MESSAGE);
      document.getElementById('contact-phone')?.focus();
      return;
    }

    setPhoneError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      topic: 'General Inquiry',
      message: '',
    });

    setPhoneError('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-[#F5EFE6] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">

        {/* Left Salon Contact Details */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Visit Glow &amp; Co.
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B1E16] sm:text-4xl lg:text-5xl">
            Find Us in Colombo 07
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#6E5A4F] sm:text-base">
            Tucked along tree-lined Rosmead Place, our bungalow studio welcomes walk-in
            consultations when available, or reserve effortlessly ahead with GlowBook.
          </p>

          <div className="mt-8 space-y-5">

            {/* Salon Address */}
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FCFBF8] text-[#8C6239] shadow-xs">
                <MapPin className="h-5 w-5" />
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                  Salon Address
                </p>

                <p className="mt-1 text-sm font-medium text-[#2B1E16]">
                  {SALON_INFO.address}
                </p>

                <a
                  href="https://maps.google.com/?q=Rosmead+Place,+Colombo+07,+Sri+Lanka"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-xs font-semibold text-[#8C6239] underline decoration-[#CBB9A4] underline-offset-4 hover:text-[#2B1E16]"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Phone and WhatsApp */}
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FCFBF8] text-[#8C6239] shadow-xs">
                <Phone className="h-5 w-5" />
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                  Concierge &amp; WhatsApp
                </p>

                <p className="mt-1 text-sm font-medium text-[#2B1E16]">
                  Studio:{' '}
                  <a href="tel:+94112694820" className="hover:underline">
                    {SALON_INFO.phone}
                  </a>
                </p>

                <p className="text-sm font-medium text-[#2B1E16]">
                  WhatsApp:{' '}
                  <a
                    href={`https://wa.me/${SALON_INFO.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {SALON_INFO.whatsapp}
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FCFBF8] text-[#8C6239] shadow-xs">
                <Mail className="h-5 w-5" />
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                  Email
                </p>

                <a
                  href={`mailto:${SALON_INFO.email}`}
                  className="mt-1 inline-block text-sm font-medium text-[#2B1E16] hover:underline"
                >
                  {SALON_INFO.email}
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FCFBF8] text-[#8C6239] shadow-xs">
                <Clock className="h-5 w-5" />
              </span>

              <div className="w-full">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                  Opening Hours
                </p>

                <dl className="mt-1.5 space-y-1 text-sm">
                  {SALON_INFO.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4">
                      <dt className="text-[#6E5A4F]">{row.days}</dt>
                      <dd className="font-medium text-[#2B1E16]">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

          </div>
        </div>

        {/* Right Interactive Inquiry Card */}
        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-[#E2D4C3] bg-[#FCFBF8] p-7 shadow-[0_18px_46px_rgba(43,30,22,0.06)] sm:p-10">

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5EFE6] text-[#8C6239]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-serif text-3xl font-semibold text-[#2B1E16]">
                  Thank You, {formData.name}
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6E5A4F]">
                  Your message regarding{' '}
                  <span className="font-semibold text-[#2B1E16]">
                    {formData.topic}
                  </span>{' '}
                  has been captured in this preview. Ready to pick an exact appointment slot instead?
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onBookNow()}
                    className="cursor-pointer rounded-full bg-[#2B1E16] px-6 py-3 text-sm font-semibold text-[#FCFBF8] transition-colors hover:bg-[#3E2C22]"
                  >
                    Open GlowBook Scheduler
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-[#CBB9A4] px-6 py-3 text-sm font-semibold text-[#2B1E16] transition-colors hover:bg-[#F5EFE6]"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#2B1E16] sm:text-3xl">
                      Send Our Concierge a Note
                    </h3>

                    <p className="mt-1 text-sm text-[#6E5A4F]">
                      Ask about bridal dates, hair consultations, or group bookings.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookNow()}
                    className="cursor-pointer rounded-full border border-[#CBB9A4] bg-[#F5EFE6] px-4 py-2 text-xs font-semibold text-[#2B1E16] transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
                  >
                    Book Slot Instead
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                      >
                        Your Name *
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g., Dilani Fernando"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          })
                        }
                        className="mt-2 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] px-4 py-3 text-sm text-[#2B1E16] placeholder-[#9C897C] transition-colors focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                      >
                        Phone / WhatsApp
                      </label>

                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+94 77 123 4567"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={
                          phoneError ? 'contact-phone-error' : undefined
                        }
                        className={`mt-2 w-full rounded-xl border bg-[#FAF6F0] px-4 py-3 text-sm text-[#2B1E16] placeholder-[#9C897C] transition-colors focus:bg-[#FCFBF8] focus:outline-none ${
                          phoneError
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#DFD0BE] focus:border-[#8C6239]'
                        }`}
                      />

                      {phoneError && (
                        <p
                          id="contact-phone-error"
                          role="alert"
                          className="mt-2 text-xs leading-relaxed text-red-600"
                        >
                          {phoneError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Topic
                    </label>

                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          topic: e.target.value,
                        })
                      }
                      className="mt-2 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] px-4 py-3 text-sm text-[#2B1E16] transition-colors focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                    >
                      <option>General Inquiry</option>
                      <option>Bridal &amp; Wedding Party Consultation</option>
                      <option>Hair Color / Balayage Advice</option>
                      <option>Skin &amp; Facial Package</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      How Can We Help? *
                    </label>

                    <textarea
                      id="contact-message"
                      rows="4"
                      required
                      placeholder="Share your preferred dates, hair goals, or any questions for our stylists..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          message: e.target.value,
                        })
                      }
                      className="mt-2 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] px-4 py-3 text-sm text-[#2B1E16] placeholder-[#9C897C] transition-colors focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] transition-all duration-300 hover:bg-[#3E2C22] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

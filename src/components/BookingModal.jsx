
import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  Tag,
  User,
  X,
} from 'lucide-react';
import {
  SERVICES,
  SPECIAL_OFFERS,
  STYLISTS,
  SALON_INFO,
} from '../data/salonData';
import { lockBodyScroll } from '../utils/scrollLock';

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
];

const TODAY_ISO = new Date().toISOString().split('T')[0];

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

function getDefaultDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function resolveInitialService(serviceName) {
  const matched = SERVICES.find((item) => item.name === serviceName);
  return matched ? matched.name : SERVICES[0].name;
}

function resolveInitialOffer(initialSelection) {
  if (!initialSelection) return null;

  const matchedOffer = SPECIAL_OFFERS.find(
    (offer) =>
      (initialSelection.offerId && offer.id === initialSelection.offerId) ||
      (initialSelection.offerTitle &&
        offer.title === initialSelection.offerTitle),
  );

  const title =
    matchedOffer?.title ||
    (typeof initialSelection.offerTitle === 'string' &&
      initialSelection.offerTitle.trim()) ||
    '';

  const price =
    matchedOffer?.price ||
    (typeof initialSelection.offerPrice === 'string' &&
      initialSelection.offerPrice.trim()) ||
    '';

  if (!title || !price) return null;

  return {
    title,
    price,
    originalPrice:
      matchedOffer?.originalPrice ||
      (typeof initialSelection.offerOriginalPrice === 'string' &&
        initialSelection.offerOriginalPrice.trim()) ||
      null,
  };
}

export default function BookingModal({ initialSelection, onClose }) {
  const [service, setService] = useState(() =>
    resolveInitialService(initialSelection?.serviceName),
  );

  const [activeOffer, setActiveOffer] = useState(() =>
    resolveInitialOffer(initialSelection),
  );

  const [stylist, setStylist] = useState(
    () => initialSelection?.stylistName || 'Any Available Specialist',
  );

  const [date, setDate] = useState(getDefaultDate);
  const [timeSlot, setTimeSlot] = useState('11:30 AM');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');

  const [notes, setNotes] = useState(() =>
    initialSelection?.offerTitle
      ? 'Claiming Offer: ' + initialSelection.offerTitle
      : '',
  );

  const [phoneError, setPhoneError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState(null);

  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dateInputRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const unlockScroll = lockBodyScroll();

    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();

      if (
        previousFocus &&
        typeof previousFocus.focus === 'function'
      ) {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  useEffect(() => {
    if (confirmedRef) {
      closeButtonRef.current?.focus();
    }
  }, [confirmedRef]);

  const selectedServiceObj = SERVICES.find(
    (s) => s.name === service,
  );

  const bookingPrice = activeOffer
    ? activeOffer.price
    : selectedServiceObj?.price;

  const whatsappMessage = [
    'Hello Glow & Co. Salon!',
    '',
    'I would like to request an appointment. Here are my booking details:',
    '',
    'Booking Reference: ' + (confirmedRef || ''),
    'Name: ' + guestName,
    'Mobile / WhatsApp: ' + guestPhone,
    'Treatment: ' + service,
    activeOffer ? 'Selected Offer: ' + activeOffer.title : null,
    'Price: ' + (bookingPrice || 'Please confirm'),
    'Preferred Stylist: ' + stylist,
    'Preferred Date: ' + date,
    'Preferred Time: ' + timeSlot,
    notes.trim() ? 'Additional Notes: ' + notes.trim() : null,
    '',
    'Please confirm the availability of my requested appointment.',
    '',
    'Thank you!',
  ]
    .filter((line) => line !== null)
    .join('\n');

  const whatsappNumber = SALON_INFO.whatsapp.replace(/\D/g, '');

  const whatsappLink =
    'https://wa.me/' +
    whatsappNumber +
    '?text=' +
    encodeURIComponent(whatsappMessage);

  const handlePhoneChange = (e) => {
    const value = e.target.value;

    setGuestPhone(value);

    if (phoneError) {
      setPhoneError(
        value.trim() && !validateSriLankanMobile(value)
          ? PHONE_ERROR_MESSAGE
          : '',
      );
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();

    if (!guestName.trim() || !guestPhone.trim()) return;

    if (!validateSriLankanMobile(guestPhone)) {
      setPhoneError(PHONE_ERROR_MESSAGE);
      document.getElementById('booking-phone')?.focus();
      return;
    }

    setPhoneError('');
    setSaveError('');

    const code = 'GB-' + Math.floor(1000 + Math.random() * 9000);

    try {
      const existingBookings = JSON.parse(
        localStorage.getItem('glowco_bookings') || '[]',
      );

      if (!Array.isArray(existingBookings)) {
        throw new Error('Invalid booking data.');
      }

      const storedCustomer = JSON.parse(
        localStorage.getItem('glowco_customer') || 'null',
      );

      const customerEmail =
        typeof storedCustomer?.email === 'string'
          ? storedCustomer.email.trim().toLowerCase()
          : '';

      const newBooking = {
        reference: code,
        bookingType: customerEmail ? 'customer' : 'guest',
        customerEmail: customerEmail || null,
        customerName: guestName.trim(),
        customerPhone: guestPhone.trim(),
        service,
        offer: activeOffer?.title || null,
        price: bookingPrice || 'Please confirm',
        stylist,
        date,
        time: timeSlot,
        notes: notes.trim(),
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        'glowco_bookings',
        JSON.stringify([...existingBookings, newBooking]),
      );

      setConfirmedRef(code);
    } catch (error) {
      console.error('Booking could not be saved:', error);
      setSaveError(
        'We could not save your booking request. Please try again.',
      );
    }
  };

  const handleOpenDatePicker = () => {
    const input = dateInputRef.current;

    if (!input) return;

    try {
      if (typeof input.showPicker === 'function') {
        input.showPicker();
      } else {
        input.focus();
        input.click();
      }
    } catch {
      input.focus();
      input.click();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2B1E16]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glowbook-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="animate-modal-reveal relative flex max-h-[calc(100dvh-2rem)] min-h-0 w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-[#E4D7C8] bg-[#FCFBF8] py-6 shadow-2xl sm:py-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-5 top-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E4D7C8] bg-[#F5EFE6] text-[#2B1E16] transition-colors hover:bg-[#2B1E16] hover:text-[#FCFBF8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="min-h-0 min-w-0 w-full flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-6 [-webkit-overflow-scrolling:touch] sm:px-9">
          {confirmedRef ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE6] text-[#8C6239]">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                Booking Request Summary • {confirmedRef}
              </p>

              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#2B1E16]">
                We Look Forward to Welcoming You
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-[#6E5A4F]">
                Thank you,{' '}
                <span className="font-semibold text-[#2B1E16]">
                  {guestName}
                </span>
                . Below is your GlowBook request summary for our Colombo 07 studio.
              </p>

              <div className="mx-auto mt-6 max-w-md space-y-2.5 rounded-2xl border border-[#E6DACB] bg-[#F5EFE6] p-5 text-left text-sm">
                {activeOffer && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6E5A4F]">
                      Selected Offer
                    </span>
                    <span className="text-right font-semibold text-[#8C6239]">
                      {activeOffer.title}
                    </span>
                  </div>
                )}

                <div className="flex justify-between gap-4">
                  <span className="text-[#6E5A4F]">
                    Treatment
                  </span>
                  <span className="text-right font-semibold text-[#2B1E16]">
                    {service}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#6E5A4F]">
                    {activeOffer
                      ? 'Package Offer Price'
                      : 'Estimated Rate'}
                  </span>
                  <span className="font-semibold text-[#2B1E16]">
                    {activeOffer
                      ? activeOffer.price
                      : selectedServiceObj?.price}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#6E5A4F]">
                    Stylist
                  </span>
                  <span className="font-semibold text-[#2B1E16]">
                    {stylist}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#6E5A4F]">
                    Date &amp; Time
                  </span>
                  <span className="font-semibold text-[#2B1E16]">
                    {date} at {timeSlot}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#6E5A4F]">
                    Contact
                  </span>
                  <span className="font-semibold text-[#2B1E16]">
                    {guestPhone}
                  </span>
                </div>
              </div>

              <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#6E5A4F]">
                Your appointment is a request, not a confirmed booking yet. Send your details to Glow &amp; Co. through WhatsApp so our team can check availability and confirm.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto mt-5 inline-flex w-full max-w-md cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#1DA851]"
              >
                <MessageCircle className="h-5 w-5" />
                Send Booking Request via WhatsApp
              </a>

              <button
                type="button"
                onClick={onClose}
                className="mt-4 cursor-pointer rounded-full border border-[#DFD0BE] bg-[#F5EFE6] px-8 py-3 text-sm font-semibold text-[#2B1E16] transition-colors hover:bg-[#E8DDD0]"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="pr-10">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6239]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>GlowBook • Colombo 07</span>
                </div>

                <h3
                  id="glowbook-modal-title"
                  className="mt-3 font-serif text-3xl font-semibold text-[#2B1E16]"
                >
                  Reserve Your Appointment
                </h3>

                <p className="mt-1 text-sm text-[#6E5A4F]">
                  42 Rosmead Place, Cinnamon Gardens • Instant schedule preview
                </p>
              </div>

              <form
                onSubmit={handleConfirm}
                className="mt-6 w-full min-w-0 space-y-5"
              >
                {/* Service & Stylist */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Select Treatment
                    </label>

                    <select
                      id="booking-service"
                      value={service}
                      onChange={(e) => {
                        const nextService = e.target.value;
                        setService(nextService);

                        if (
                          activeOffer &&
                          nextService !== initialSelection?.serviceName
                        ) {
                          setActiveOffer(null);
                        }
                      }}
                      className="mt-2 h-12 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] px-3.5 text-base sm:text-sm text-[#2B1E16] focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} ({item.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-stylist"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Preferred Specialist
                    </label>

                    <select
                      id="booking-stylist"
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                      className="mt-2 h-12 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] px-3.5 text-base sm:text-sm text-[#2B1E16] focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                    >
                      <option value="Any Available Specialist">
                        Any Available Specialist
                      </option>

                      {STYLISTS.map((person) => (
                        <option key={person.id} value={person.name}>
                          {person.name} — {person.role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {(selectedServiceObj || activeOffer) && (
                  <div className="space-y-2 rounded-2xl border border-[#E8DDD0] bg-[#F5EFE6]/70 px-4 py-3 text-xs text-[#5A463B]">
                    {activeOffer && (
                      <div className="flex items-center gap-2 border-b border-[#E2D4C3] pb-2 font-semibold text-[#8C6239]">
                        <Tag className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          Selected Offer: {activeOffer.title}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {selectedServiceObj && (
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Clock className="h-3.5 w-3.5 text-[#8C6239]" />
                          Duration: {selectedServiceObj.duration}
                        </span>
                      )}

                      {activeOffer ? (
                        <span className="inline-flex items-baseline gap-2 font-semibold text-[#2B1E16]">
                          <span>
                            Package Offer Price: {activeOffer.price}
                          </span>

                          {activeOffer.originalPrice && (
                            <span className="font-normal text-[#8C7A6F] line-through">
                              {activeOffer.originalPrice}
                            </span>
                          )}
                        </span>
                      ) : (
                        selectedServiceObj && (
                          <span className="font-semibold text-[#2B1E16]">
                            Estimated Rate: {selectedServiceObj.price}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Date & Time Slots */}
                <div className="grid gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Preferred Date
                    </label>

                    <div className="relative mt-2">
                      <input
                        ref={dateInputRef}
                        id="booking-date"
                        type="date"
                        required
                        min={TODAY_ISO}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-12 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] pl-4 pr-12 text-left text-base sm:text-sm leading-normal text-[#2B1E16] [color-scheme:light] [&::-webkit-calendar-picker-indicator]:opacity-0 focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                      />

                      <button
                        type="button"
                        aria-label="Open date picker"
                        onClick={handleOpenDatePicker}
                        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#2B1E16] transition-colors hover:bg-[#E8DDD0]"
                      >
                        <Calendar className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-7">
                    <span
                      id="booking-timeslot-label"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Preferred Time Slot
                    </span>

                    <div
                      role="group"
                      aria-labelledby="booking-timeslot-label"
                      className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3"
                    >
                      {TIME_SLOTS.map((slot) => {
                        const active = timeSlot === slot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setTimeSlot(slot)}
                            className={`min-h-[44px] cursor-pointer rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-all ${
                              active
                                ? 'bg-[#2B1E16] text-[#FCFBF8]'
                                : 'border border-[#DFD0BE] bg-[#FAF6F0] text-[#5A463B] hover:border-[#8C6239]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Guest Info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Full Name *
                    </label>

                    <div className="relative mt-2">
                      <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#8C6239]" />

                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] py-3 pl-10 pr-3 text-base sm:text-sm text-[#2B1E16] placeholder-[#9C897C] focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                    >
                      Mobile / WhatsApp *
                    </label>

                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      placeholder="+94 77 123 4567"
                      value={guestPhone}
                      onChange={handlePhoneChange}
                      aria-invalid={Boolean(phoneError)}
                      aria-describedby={
                        phoneError ? 'booking-phone-error' : undefined
                      }
                      className={`mt-2 w-full rounded-xl border bg-[#FAF6F0] px-4 py-3 text-base sm:text-sm text-[#2B1E16] placeholder-[#9C897C] focus:bg-[#FCFBF8] focus:outline-none ${
                        phoneError
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#DFD0BE] focus:border-[#8C6239]'
                      }`}
                    />

                    {phoneError && (
                      <p
                        id="booking-phone-error"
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
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5A463B]"
                  >
                    Styling Notes (Optional)
                  </label>

                  <input
                    id="booking-notes"
                    type="text"
                    placeholder="Hair length, bridal date, allergies, or special requests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#DFD0BE] bg-[#FAF6F0] px-4 py-3 text-base sm:text-sm text-[#2B1E16] placeholder-[#9C897C] focus:border-[#8C6239] focus:bg-[#FCFBF8] focus:outline-none"
                  />
                </div>

                {saveError && (
                  <p
                    role="alert"
                    className="text-sm leading-relaxed text-red-600"
                  >
                    {saveError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#2B1E16] px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] shadow-md transition-all duration-300 hover:bg-[#3E2C22]"
                >
                  Confirm Appointment Request
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  EdgeGreenDinos,
  FloatingDino,
  InteractiveGlassDino,
  PunchedNoteCard,
} from './SharedVisuals';

interface CheckoutPageProps {
  onBackHome: () => void;
}

const UKRAINE_OBLASTS = [
  'Вінницька область',
  'Волинська область',
  'Дніпропетровська область',
  'Донецька область',
  'Житомирська область',
  'Закарпатська область',
  'Запорізька область',
  'Івано-Франківська область',
  'Київська область',
  'м. Київ',
  'Кіровоградська область',
  'Луганська область',
  'Львівська область',
  'Миколаївська область',
  'Одеська область',
  'Полтавська область',
  'Рівненська область',
  'Сумська область',
  'Тернопільська область',
  'Харківська область',
  'Херсонська область',
  'Хмельницька область',
  'Черкаська область',
  'Чернівецька область',
  'Чернігівська область',
];

const DELIVERY_METHODS = [
  'Поштомат',
  'Відділення',
  'Укрпошта — відділення',
  'Самовивіз (Львів)',
];

type PaymentMethod = 'google_pay' | 'apple_pay' | 'card' | null;

// Optional third-party form endpoint (for example Formspree). The site stays
// fully static: leave this empty to run in demo mode without any network call.
const ORDER_ENDPOINT =
  (import.meta.env.VITE_ORDER_ENDPOINT as string | undefined)?.trim() || '';

const INPUT_BASE =
  'w-full h-[42px] sm:h-[46px] bg-[#F9F7E4] hover:bg-[#E7DEC4] focus:bg-[#F9F7E4] transition-colors px-4 font-regular text-[15px] sm:text-[15.5px] text-[#0D294D] placeholder:text-[#55718D] caret-[#345B8D] border-[1.5px] outline-none focus:outline-none';

function getInputClass(hasError: boolean): string {
  return `${INPUT_BASE} ${hasError ? 'border-[#EA8C8C]' : 'border-transparent'}`;
}

function formatUaPhoneDisplay(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('380') && digits.length > 9) {
    digits = digits.slice(3);
  } else if (digits.startsWith('0') && digits.length === 10) {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 9);
  const p1 = digits.slice(0, 2);
  const p2 = digits.slice(2, 5);
  const p3 = digits.slice(5, 7);
  const p4 = digits.slice(7, 9);
  return [p1, p2, p3, p4].filter(Boolean).join(' ');
}

function formatCardNumberDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatCardExpiryDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function CurvedDownArrow({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 transition-transform duration-150 ${
        flipped ? 'rotate-180' : ''
      }`}
    >
      <path
        d="M3 4H9C10.6569 4 12 5.34315 12 7V14"
        stroke="#345B8D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8.5 11L12 14.5L15.5 11"
        stroke="#345B8D"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UkraineFlag() {
  return (
    <svg
      width="24"
      height="16"
      viewBox="0 0 24 16"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="24" height="8" fill="#1F67B8" />
      <rect y="8" width="24" height="8" fill="#F4C72C" />
    </svg>
  );
}

interface CustomDropdownProps {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  options: string[];
  ariaLabel: string;
  showScrollHint?: boolean;
  hasError?: boolean;
}

function CustomDropdown({
  value,
  onChange,
  placeholder,
  options,
  ariaLabel,
  showScrollHint = false,
  hasError = false,
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full h-[42px] sm:h-[46px] px-4 flex items-center justify-between gap-3 font-regular text-[15px] sm:text-[15.5px] border-[1.5px] outline-none cursor-pointer transition-colors text-left ${
          hasError ? 'border-[#EA8C8C]' : 'border-transparent'
        } ${
          isOpen
            ? 'bg-[#E7DEC4]'
            : 'bg-[#F9F7E4] hover:bg-[#E7DEC4]'
        } ${value ? 'text-[#0D294D]' : 'text-[#55718D]'}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <CurvedDownArrow flipped={isOpen} />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-full z-30 bg-[#F9F7E4] shadow-[0_10px_24px_rgba(13,41,77,0.12)]"
        >
          <div className="max-h-[168px] overflow-y-auto">
            {options.map((item) => {
              const selected = value === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(item);
                    setIsOpen(false);
                  }}
                  className={`w-full h-[42px] sm:h-[46px] px-4 flex items-center text-left font-regular text-[15px] sm:text-[15.5px] border-0 cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#E7DEC4] text-[#0D294D]'
                      : 'bg-[#F9F7E4] text-[#55718D] hover:bg-[#E7DEC4] hover:text-[#0D294D]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {showScrollHint && (
            <div
              aria-hidden="true"
              className="h-[24px] bg-[#F9F7E4] flex items-center justify-center pointer-events-none"
            >
              <svg
                width="12"
                height="8"
                viewBox="0 0 12 8"
                fill="none"
              >
                <path
                  d="M1.5 1.5L6 6L10.5 1.5"
                  stroke="#55718D"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CheckoutPage({ onBackHome }: CheckoutPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [oblast, setOblast] = useState('');
  const [city, setCity] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('');
  const [branchNumber, setBranchNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!showThankYou) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowThankYou(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showThankYou]);

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const scrollToForm = () => {
    const el = document.getElementById('checkout-form-block');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToPaymentNav = () => {
    const el = document.getElementById('payment-nav-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validateForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "схоже ви забули вписати ім'я та прізвище";
    }
    if (phone.replace(/\D/g, '').length !== 9) {
      errors.phone = 'схоже ви забули вписати номер телефону';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'схоже ви забули вписати коректну e-mail адресу';
    }
    if (!oblast) {
      errors.oblast = 'схоже ви забули обрати область';
    }
    if (city.trim().length < 2) {
      errors.city = 'схоже ви забули вписати населений пункт';
    }
    if (!deliveryMethod) {
      errors.deliveryMethod = 'схоже ви забули обрати спосіб доставки';
    }
    if (deliveryMethod !== 'Самовивіз (Львів)' && !branchNumber.trim()) {
      errors.branchNumber = 'схоже ви забули вписати номер відділення';
    }
    if (!paymentMethod) {
      errors.paymentMethod = 'схоже ви забули обрати спосіб оплати';
    }
    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\D/g, '').length !== 16) {
        errors.cardNumber = 'схоже ви забули вписати номер карти';
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim())) {
        errors.cardExpiry = 'схоже ви забули вписати термін дії карти';
      }
      if (!/^\d{3,4}$/.test(cardCvv.trim())) {
        errors.cardCvv = 'схоже ви забули вписати cvv код';
      }
    }
    return errors;
  };

  const handlePaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstError = Object.values(errors)[0];
      setSubmitError(firstError || 'будь ласка, перевірте заповнені поля');
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const order = {
      productId: SITE_CONFIG.product.id,
      fullName: fullName.trim(),
      phone: phone.replace(/\D/g, ''),
      email: email.trim(),
      oblast,
      city: city.trim(),
      deliveryMethod,
      branchNumber: branchNumber.trim(),
      paymentMethod,
    };

    try {
      if (ORDER_ENDPOINT) {
        // Optional static-friendly integration (Formspree, Basin, etc.).
        const response = await fetch(ORDER_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(order),
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = (await response.json().catch(() => ({}))) as {
          orderId?: string;
        };
        setConfirmedOrderId(
          typeof data.orderId === 'string' ? data.orderId : null
        );
      } else {
        // No backend needed: keep the original demo behaviour.
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setConfirmedOrderId(null);
      }

      setShowThankYou(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setOblast('');
      setCity('');
      setDeliveryMethod('');
      setBranchNumber('');
      setPaymentMethod(null);
      setCardNumber('');
      setCardExpiry('');
      setCardCvv('');
    } catch {
      setSubmitError("помилка з'єднання. спробуйте ще раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePayment = (method: Exclude<PaymentMethod, null>) => {
    clearFieldError('paymentMethod');
    setPaymentMethod((prev) => (prev === method ? null : method));
  };

  return (
    <div className="min-h-screen w-full bg-checkout-gradient text-[#0D294D] overflow-x-clip relative">
      {/* Top lime-green navigation bar */}
      <header className="w-full bg-[#AED574] h-[84px] sm:h-[90px] md:h-[96px] flex items-end md:items-center pb-3 md:pb-0">
        <nav
          aria-label="Навігація оформлення покупки"
          className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-14 flex items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={onBackHome}
            className="font-button nav-fill-checkout text-[clamp(16px,5vw,22px)] sm:text-[26px] md:text-[30px] lg:text-[32px] tracking-[0.03em] bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap shrink-0"
          >
            на головну
          </button>
          <button
            type="button"
            onClick={scrollToPaymentNav}
            className="font-button nav-fill-checkout text-[clamp(16px,5vw,22px)] sm:text-[26px] md:text-[30px] lg:text-[32px] tracking-[0.03em] bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap shrink-0"
          >
            оплата
          </button>
        </nav>
      </header>

      {/* Main Title */}
      <section className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-14 pt-12 sm:pt-20 md:pt-24">
        <h1 className="font-subhead text-[#0D294D] text-[clamp(32px,10.5vw,44px)] sm:text-[56px] md:text-[68px] lg:text-[74px] leading-[1.24] tracking-[0.06em] text-center uppercase font-normal mb-10 sm:mb-16 md:mb-20">
          ОФОРМЛЕННЯ
          <br />
          ПОКУПКИ
        </h1>

        {/* Product Summary Block */}
        <div className="relative max-w-[1040px] mx-auto">
          {/* Mobile layout (< md) */}
          <div className="md:hidden">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="relative w-[clamp(78px,22vw,94px)] h-[clamp(78px,22vw,94px)] shrink-0 mr-1.5 mb-1.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-1 bg-[#345B8D]/40 translate-x-1.5 translate-y-1.5"
                />
                <div className="relative z-10 w-full h-full bg-dino-rect flex items-center justify-center p-1">
                  <InteractiveGlassDino className="w-full -ml-1.5" />
                </div>
              </div>

              <div className="flex-1 pt-0.5 min-w-0">
                <h2 className="font-jost-semibold text-[#0D294D] text-[clamp(17px,4.8vw,21px)] leading-tight mb-1">
                  зелений динозавр
                </h2>
                <p className="font-regular text-[#0D294D] text-[clamp(13.5px,3.8vw,15.5px)] leading-[1.35] m-0">
                  декоративний скловиріб ручної роботи з зеленим порошком
                </p>
                <div className="h-[1.5px] bg-[#345B8D] mt-3 w-full" />
              </div>
            </div>

            <div className="mt-10 -mx-6 sm:-mx-10 px-6 sm:px-10 relative flex justify-end items-center">
              <EdgeGreenDinos
                side="left"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10"
              />
              <PunchedNoteCard
                title="додаткові деталі:"
                className="max-w-[clamp(185px,54vw,225px)] translate-x-[18%]"
              >
                <p className="m-0">висота: 10см</p>
                <p className="m-0">матеріал: скло</p>
                <p className="m-0">техніка: гутна</p>
              </PunchedNoteCard>
            </div>
          </div>

          {/* Tablet / Desktop layout (>= md): 40% blue rect + gradient rect + bigger dino on desktop */}
          <div className="hidden md:grid md:grid-cols-12 md:gap-10 items-start">
            <div className="md:col-span-6 flex justify-center lg:justify-start lg:-ml-8">
              <div className="relative w-[305px] lg:w-[465px] xl:w-[505px] h-[285px] lg:h-[420px] xl:h-[450px] flex items-center pr-3.5 pb-3.5">
                <div
                  aria-hidden="true"
                  className="absolute right-3.5 top-4 bottom-6 lg:bottom-8 w-[208px] lg:w-[320px] xl:w-[345px] bg-[#345B8D]/40 translate-x-3.5 translate-y-3.5"
                />
                <div
                  aria-hidden="true"
                  className="absolute right-3.5 top-4 bottom-6 lg:bottom-8 w-[208px] lg:w-[320px] xl:w-[345px] bg-dino-rect"
                />
                <InteractiveGlassDino className="relative z-10 shrink-0 w-[270px] lg:w-[445px] xl:w-[480px] -ml-3 lg:-ml-8 xl:-ml-9" />
              </div>
            </div>

            <div className="md:col-span-6 pt-2">
              <div className="max-w-[340px]">
                <h2 className="font-jost-semibold text-[#0D294D] text-[24px] lg:text-[28px] leading-tight mb-1.5">
                  зелений динозавр
                </h2>
                <p className="font-regular text-[#0D294D] text-[16px] lg:text-[17px] leading-[1.45] m-0">
                  декоративний скловиріб ручної роботи з зеленим порошком
                </p>
                <div className="h-[1.5px] bg-[#345B8D] mt-3 w-full" />

                {/* Punched note aligned cleanly to the right edge of the descriptive text above it */}
                <div className="mt-16 lg:mt-20 flex justify-end">
                  <PunchedNoteCard
                    title="додаткові деталі:"
                    className="max-w-[225px] sm:max-w-[250px] lg:max-w-[270px] md:translate-x-[18%] lg:translate-x-[54px]"
                  >
                    <p className="m-0">висота: 10см</p>
                    <p className="m-0">матеріал: скло</p>
                    <p className="m-0">техніка: гутна</p>
                  </PunchedNoteCard>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "перейти до оплати" centered + Top Blue Pair (right) + Tablet Green Edge Dinos (left, under dino picture) */}
      <div className="relative w-full">
        {/* Tablet-only: three green dinos placed higher up on the opposite (left) edge, right under the dino picture */}
        <EdgeGreenDinos
          side="left"
          className="hidden md:flex lg:hidden absolute left-0 -top-28 z-10"
        />

        {/* Tablet & Desktop: top blue jumping dinos lower and closer to the center on tablet */}
        <div className="hidden md:block absolute right-16 lg:right-[max(3.5rem,calc((100%-1160px)/2+3.5rem))] top-[78%] lg:top-1/2 -translate-y-1/2 w-[156px] lg:w-[325px] h-[152px] lg:h-[188px] z-10 pointer-events-none">
          <FloatingDino
            variant="blue"
            flip
            className="absolute right-0 top-0 w-[66px] h-[61px] lg:w-[78px] lg:h-[72px]"
          />
          <FloatingDino
            variant="blue"
            flip
            className="absolute left-0 bottom-0 w-[66px] h-[61px] lg:w-[78px] lg:h-[72px]"
          />
        </div>

        <section
          id="payment-nav-anchor"
          className="relative w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-14 pt-12 sm:pt-16 md:pt-20 pb-4 scroll-mt-4"
        >
          <div className="relative flex items-center justify-center py-10">
            <button
              type="button"
              onClick={scrollToForm}
              className="font-button text-[#0D294D] text-[clamp(18px,5.2vw,24px)] sm:text-[26px] md:text-[30px] lg:text-[32px] leading-none bg-transparent border-0 p-2 cursor-pointer hover:text-[#345B8D] active:scale-[0.98] transition-all whitespace-nowrap mx-auto"
            >
              перейти до оплати
            </button>
          </div>
        </section>
      </div>

      {/* Full-width wrapper so desktop/mobile EdgeGreenDinos stay attached directly to the right edge of the page */}
      <div className="relative w-full">
        {/* Desktop: green mini dinos attached to the right edge along the checkout information block */}
        <EdgeGreenDinos
          side="right"
          className="hidden lg:flex absolute right-0 top-[18%] sm:top-[20%] z-10"
        />

        {/* Main Checkout Form Block — inputs/checkboxes centered, labels slightly further left */}
        <section
          id="checkout-form-block"
          className="relative w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-14 pt-12 sm:pt-16 md:pt-20 pb-64 sm:pb-80 md:pb-[25rem] lg:pb-[24rem] scroll-mt-6"
        >
        <form
          onSubmit={handlePaySubmit}
          onFocusCapture={() => {
            if (submitError) setSubmitError(null);
          }}
          className="w-[86%] sm:w-full max-w-[500px] mx-auto relative z-20"
          noValidate
        >
          {/* Personal Info Group */}
          <div className="mb-14 sm:mb-20">
            <h3 className="font-jost-semibold text-[#0D294D] text-[clamp(17px,4.8vw,21px)] sm:text-[23px] mb-5 tracking-tight -ml-3 sm:-ml-10 md:-ml-14">
              введіть ваші дані:
            </h3>

            <div className="space-y-4 sm:space-y-6">
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearFieldError('fullName');
                }}
                placeholder="ім'я та прізвище"
                aria-label="Ім'я та прізвище"
                className={getInputClass(Boolean(fieldErrors.fullName))}
              />

              <div className="flex items-center gap-3 sm:gap-5">
                <div className="h-[42px] sm:h-[46px] w-[96px] sm:w-[130px] shrink-0 bg-[#F9F7E4] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 sm:gap-2">
                  <UkraineFlag />
                  <span className="font-regular text-[15px] sm:text-[15.5px] text-[#0D294D] font-medium">
                    +380
                  </span>
                </div>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatUaPhoneDisplay(e.target.value));
                    clearFieldError('phone');
                  }}
                  placeholder="номер телефону"
                  aria-label="Номер телефону"
                  className={`flex-1 min-w-0 ${getInputClass(Boolean(fieldErrors.phone))}`}
                />
              </div>

              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                placeholder="e-mail адреса"
                aria-label="E-mail адреса"
                className={getInputClass(Boolean(fieldErrors.email))}
              />

              <div className="pt-6 sm:pt-8 space-y-5 sm:space-y-6">
                <CustomDropdown
                  value={oblast}
                  onChange={(next) => {
                    setOblast(next);
                    clearFieldError('oblast');
                  }}
                  placeholder="оберіть вашу область"
                  options={UKRAINE_OBLASTS}
                  ariaLabel="Ваша область"
                  hasError={Boolean(fieldErrors.oblast)}
                  showScrollHint
                />

                <input
                  type="text"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    clearFieldError('city');
                  }}
                  placeholder="ваш населений пункт"
                  aria-label="Ваш населений пункт"
                  className={getInputClass(Boolean(fieldErrors.city))}
                />
              </div>
            </div>
          </div>

          {/* Delivery Info Group */}
          <div className="mb-14 sm:mb-20">
            <h3 className="font-jost-semibold text-[#0D294D] text-[clamp(17px,4.8vw,21px)] sm:text-[23px] mb-5 tracking-tight -ml-3 sm:-ml-10 md:-ml-14">
              введіть дані про доставку:
            </h3>

            <div className="space-y-4 sm:space-y-6">
              <CustomDropdown
                value={deliveryMethod}
                onChange={(next) => {
                  setDeliveryMethod(next);
                  clearFieldError('deliveryMethod');
                  if (next === 'Самовивіз (Львів)') {
                    clearFieldError('branchNumber');
                  }
                }}
                placeholder="оберіть спосіб доставки"
                options={DELIVERY_METHODS}
                ariaLabel="Спосіб доставки"
                hasError={Boolean(fieldErrors.deliveryMethod)}
              />

              <input
                type="text"
                value={branchNumber}
                onChange={(e) => {
                  setBranchNumber(e.target.value);
                  clearFieldError('branchNumber');
                }}
                placeholder={
                  deliveryMethod === 'Самовивіз (Львів)'
                    ? 'коментар щодо самовивозу (необов’язково)'
                    : 'номер поштомату/відділення'
                }
                aria-label="Номер поштомату або відділення"
                className={getInputClass(Boolean(fieldErrors.branchNumber))}
              />
            </div>
          </div>

          {/* Payment Method Group */}
          <div className="mb-12 sm:mb-16">
            <h3 className="font-jost-semibold text-[#0D294D] text-[clamp(17px,4.8vw,21px)] sm:text-[23px] mb-5 tracking-tight -ml-3 sm:-ml-10 md:-ml-14">
              оберіть спосіб оплати:
            </h3>

            <div className="space-y-4 sm:space-y-6">
              {(
                [
                  { id: 'google_pay', label: 'google pay' },
                  { id: 'apple_pay', label: 'apple pay' },
                  { id: 'card', label: 'ввести дані карти' },
                ] as const
              ).map((option) => {
                const checked = paymentMethod === option.id;
                return (
                  <React.Fragment key={option.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => togglePayment(option.id)}
                      className={`w-full h-[42px] sm:h-[46px] px-4 flex items-center gap-3.5 cursor-pointer text-left transition-colors border-[1.5px] ${
                        checked
                          ? 'bg-[#F9F7E4] border-[#EA8C8C]'
                          : fieldErrors.paymentMethod
                            ? 'bg-[#F9F7E4] hover:bg-[#E7DEC4] border-[#EA8C8C]'
                            : 'bg-[#F9F7E4] hover:bg-[#E7DEC4] border-transparent'
                      }`}
                    >
                      <span
                        className={`w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] border-[2.5px] sm:border-[3px] flex items-center justify-center shrink-0 transition-colors ${
                          checked ? 'border-[#EA8C8C]' : 'border-[#345B8D]'
                        }`}
                      >
                        {checked && (
                          <span className="w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] bg-[#EA8C8C] block" />
                        )}
                      </span>
                      <span className="font-regular text-[15px] sm:text-[15.5px] text-[#55718D]">
                        {option.label}
                      </span>
                    </button>

                    {/* Animated conditional card details box popping out */}
                    {option.id === 'card' && (
                      <AnimatePresence initial={false}>
                        {checked && (
                          <motion.div
                            key="card-details-box"
                            initial={{ opacity: 0, height: 0, y: -8 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -8 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-4 sm:space-y-5 pt-0.5 pb-1">
                              <input
                                type="text"
                                inputMode="numeric"
                                value={cardNumber}
                                onChange={(e) => {
                                  setCardNumber(
                                    formatCardNumberDisplay(e.target.value)
                                  );
                                  clearFieldError('cardNumber');
                                }}
                                placeholder="номер карти"
                                aria-label="Номер карти"
                                className={getInputClass(
                                  Boolean(fieldErrors.cardNumber)
                                )}
                              />
                              <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  value={cardExpiry}
                                  onChange={(e) => {
                                    setCardExpiry(
                                      formatCardExpiryDisplay(e.target.value)
                                    );
                                    clearFieldError('cardExpiry');
                                  }}
                                  placeholder="дійсна до"
                                  aria-label="Дійсна до"
                                  className={getInputClass(
                                    Boolean(fieldErrors.cardExpiry)
                                  )}
                                />
                                <input
                                  type="password"
                                  inputMode="numeric"
                                  maxLength={4}
                                  value={cardCvv}
                                  onChange={(e) => {
                                    setCardCvv(
                                      e.target.value.replace(/\D/g, '').slice(0, 4)
                                    );
                                    clearFieldError('cardCvv');
                                  }}
                                  placeholder="cvv код"
                                  aria-label="CVV код"
                                  className={getInputClass(
                                    Boolean(fieldErrors.cardCvv)
                                  )}
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </React.Fragment>
                );
              })}

              {/* Pay button with the punched error note floating beside it.
                  The wrapper shrink-wraps the button so the note is positioned
                  relative to the button, and the button itself never moves. */}
              <div className="pt-6 sm:pt-8 flex justify-center">
                <div className="relative inline-flex">
                  {submitError && (
                    <div className="absolute z-20 left-1/2 top-[calc(100%+1.25rem)] w-[240px] -translate-x-1/2 sm:w-[268px] md:left-auto md:right-[calc(100%+1rem)] md:-top-[22px] md:w-[240px] md:translate-x-0 lg:right-[calc(100%+1.5rem)] lg:-top-[25px] lg:w-[268px]">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                      >
                        <PunchedNoteCard
                          title="упс!"
                          titleVariant="handwritten-centered"
                          bodyInset="wide"
                          textScale={1.083}
                          titleNudge={{ x: '-11px', y: '8px' }}
                          bodyNudge={{ x: '-11px', y: '15px' }}
                        >
                          <p className="m-0">{submitError}</p>
                        </PunchedNoteCard>
                      </motion.div>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="font-button btn-buy-interactive inline-flex items-center justify-center text-center text-[clamp(16px,4.5vw,20px)] sm:text-[20px] md:text-[21px] lg:text-[27px] leading-none px-7 sm:px-8 md:px-9 lg:px-12 py-[12px] sm:py-[13px] md:py-[14px] lg:py-[18px] cursor-pointer border-0 disabled:opacity-60 disabled:cursor-wait"
                  >
                    <span className="inline-block leading-none -translate-y-[2px] sm:-translate-y-[3px]">
                      {isSubmitting ? 'обробка...' : 'оплатити'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Bottom-left pink dinos: bigger and slightly away from the edge on tablet.
            They slide down while the error note is visible so they stay in view,
            then return when the note is dismissed by focusing a field. */}
        <div
          className={`hidden md:block absolute left-10 lg:left-14 bottom-48 sm:bottom-56 md:bottom-64 lg:bottom-72 w-[165px] lg:w-[325px] h-[160px] lg:h-[188px] z-10 transition-transform duration-300 ease-out ${
            submitError ? 'translate-y-[150px] lg:translate-y-[240px]' : 'translate-y-0'
          }`}
        >
          <FloatingDino
            variant="purple"
            className="absolute left-0 top-0 w-[66px] h-[61px] lg:w-[78px] lg:h-[72px]"
          />
          <FloatingDino
            variant="purple"
            className="absolute right-0 bottom-0 w-[66px] h-[61px] lg:w-[78px] lg:h-[72px]"
          />
        </div>
        </section>
      </div>

      {/* Bottom-right decorative illustration attached to right edge */}
      <img
        src="assets/bottom_right_details.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute right-0 bottom-0 w-[clamp(175px,52vw,235px)] sm:w-[235px] md:w-[275px] lg:w-[365px] h-auto pointer-events-none select-none"
      />

      {/* Thank you popup overlay on "оплатити" */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            key="thank-you-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setShowThankYou(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Дякую за підтримку"
            className="fixed inset-0 z-50 bg-[#0D294D]/45 backdrop-blur-[2px] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                aria-label="Закрити вікно подяки"
                className="absolute -top-9 right-0 w-8 h-8 flex items-center justify-center bg-transparent border-0 text-[#F9F7E4] hover:text-[#D6EF72] text-[26px] leading-none cursor-pointer transition-colors"
              >
                ×
              </button>
              <img
                src="assets/aistudio/Thank_you_2_5b3ee739.png"
                alt="дякую за підтримку! ваше замовлення багато для мене значить <3"
                draggable={false}
                className="w-[310px] sm:w-[371px] max-w-full h-auto block select-none drop-shadow-[0_18px_40px_rgba(13,41,77,0.3)]"
              />
              {confirmedOrderId && (
                <p className="mt-3 px-4 py-1.5 bg-[#F9F7E4] text-[#0D294D] font-regular text-[14.5px] text-center">
                  Замовлення № {confirmedOrderId}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

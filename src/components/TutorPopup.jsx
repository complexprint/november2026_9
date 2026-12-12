import React, { useCallback, useEffect, useRef, useState } from "react";
import { X, Check, Send, Phone, ArrowRight } from "lucide-react";
import { trackGoal } from "../utils/analytics";

/**
 * Всплывающая реклама репетитора (партнёр: alexey-deutsch.ru).
 *
 * Поведение:
 *  • не показывается сразу при входе;
 *  • триггеры: exit-intent (десктоп), 35 секунд на сайте, прокрутка 60 % страницы,
 *    бездействие 20 секунд (scroll/idle — не раньше 15 с после входа);
 *  • не чаще 1 раза в 7 дней на пользователя (localStorage);
 *  • варианты A–D показываются по очереди, при каждом новом показе — следующий;
 *  • закрытие: ✕, клик по оверлею, Esc.
 *
 * Отключить: REACT_APP_DISABLE_TUTOR_POPUP=true
 */

const TUTOR_SITE = "https://alexey-deutsch.ru/";
const PHONE = "+4368181411499";
const PHONE_DISPLAY = "+43 681 8141 1499";
const TELEGRAM_URL = "https://t.me/+4368181411499";
const WHATSAPP_NUMBER = "4368181411499";

const LS_LAST_SHOWN = "cp_tutor_popup_last_shown";
const LS_VARIANT = "cp_tutor_popup_variant";
const REPEAT_AFTER_MS = 7 * 24 * 60 * 60 * 1000;
const MIN_TIME_MS = 15000; // раньше 15 с scroll/idle не срабатывают
const EXIT_MIN_TIME_MS = 5000; // exit-intent — не раньше 5 с
const TIMER_MS = 35000;
const IDLE_MS = 20000;
const SCROLL_RATIO = 0.6;

const VARIANTS = [
  {
    id: "A",
    title: "Немецкий · Английский · Китайский — с носителем, по-русски",
    subtitle: "8 лет жизни в Австрии + победитель конкурса многоязычных ораторов SAG'S MULTI! 2021",
    bullets: ["Индивидуально или мини-группа до 3 человек"],
    cta: "Записаться на бесплатный урок",
  },
  {
    id: "B",
    title: "Учебный немецкий ≠ живой немецкий",
    subtitle:
      "Разговорная практика с первых минут — акценты, сленг, реальные обороты. Объясняю грамматику по-русски.",
    bullets: [
      "Немецкий C2 · Английский C1 · Мандаринский HSK 3",
      "Онлайн через Zoom / Telegram",
      "Для переезда в ЕС, экзаменов, работы, путешествий",
    ],
    cta: "Хочу говорить как носитель",
  },
  {
    id: "C",
    title: "Китайский с нуля — без страха иероглифов",
    subtitle: "Год обучения на Тайване, разговорный мандаринский, простые объяснения на русском.",
    bullets: [],
    cta: "Начать с бесплатного урока",
  },
  {
    id: "D",
    title: "Немецкий и английский для школы и вуза",
    subtitle: "Помогу с домашними работами, контрольными, подготовкой к экзаменам. Понятно, без стресса.",
    bullets: [],
    cta: "Узнать расписание",
  },
];

/* ── Флаги (SVG, одинаково выглядят во всех ОС) ───────────────────────────── */
const FlagDE = () => (
  <svg viewBox="0 0 5 3" className="w-full h-full" aria-hidden="true">
    <rect width="5" height="1" y="0" fill="#000" />
    <rect width="5" height="1" y="1" fill="#DD0000" />
    <rect width="5" height="1" y="2" fill="#FFCE00" />
  </svg>
);
const FlagGB = () => (
  <svg viewBox="0 0 60 30" className="w-full h-full" aria-hidden="true">
    <clipPath id="tp-gb-s"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
    <clipPath id="tp-gb-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
    <g clipPath="url(#tp-gb-s)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#tp-gb-t)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  </svg>
);
const FlagCN = () => (
  <svg viewBox="0 0 30 20" className="w-full h-full" aria-hidden="true">
    <rect width="30" height="20" fill="#EE1C25" />
    <polygon
      fill="#FFFF00"
      points="5,2 5.9,4.8 8.8,4.8 6.5,6.5 7.4,9.3 5,7.6 2.6,9.3 3.5,6.5 1.2,4.8 4.1,4.8"
    />
    <circle cx="10" cy="2" r="0.9" fill="#FFFF00" />
    <circle cx="12" cy="4" r="0.9" fill="#FFFF00" />
    <circle cx="12" cy="7" r="0.9" fill="#FFFF00" />
    <circle cx="10" cy="9" r="0.9" fill="#FFFF00" />
  </svg>
);

const FLAGS = [
  { code: "DE", label: "Немецкий", Flag: FlagDE },
  { code: "GB", label: "Английский", Flag: FlagGB },
  { code: "CN", label: "Китайский", Flag: FlagCN },
];

const Flags = ({ size = "md" }) => (
  <div className="flex items-center gap-2">
    {FLAGS.map(({ code, label, Flag }) => (
      <span
        key={code}
        title={label}
        className={`${size === "sm" ? "w-7 h-[18px]" : "w-9 h-6"} rounded-[3px] overflow-hidden shadow ring-1 ring-black/10 block`}
      >
        <Flag />
      </span>
    ))}
  </div>
);

const readLS = (k) => {
  try { return window.localStorage.getItem(k); } catch (e) { return null; }
};
const writeLS = (k, v) => {
  try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ }
};

const TutorPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState(VARIANTS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const shownRef = useRef(false);
  const nameRef = useRef(null);

  const open = useCallback((trigger) => {
    if (shownRef.current) return;
    // не перекрываем другие открытые модальные окна
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    shownRef.current = true;
    const prev = parseInt(readLS(LS_VARIANT) || "-1", 10);
    const idx = Number.isFinite(prev) ? (prev + 1) % VARIANTS.length : 0;
    writeLS(LS_VARIANT, String(idx));
    writeLS(LS_LAST_SHOWN, String(Date.now()));
    setVariant(VARIANTS[idx]);
    setIsOpen(true);
    requestAnimationFrame(() => setVisible(true));
    trackGoal("tutor_popup_shown", { variant: VARIANTS[idx].id, trigger });
  }, []);

  // Триггеры показа
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (String(process.env.REACT_APP_DISABLE_TUTOR_POPUP || "").toLowerCase() === "true") return undefined;
    if (navigator.webdriver) return undefined; // пререндер / боты
    const last = parseInt(readLS(LS_LAST_SHOWN) || "0", 10);
    if (last && Date.now() - last < REPEAT_AFTER_MS) return undefined;

    const start = Date.now();
    const elapsed = () => Date.now() - start;
    let idleTimer;

    const timer = setTimeout(() => open("timer"), TIMER_MS);

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_RATIO && elapsed() >= MIN_TIME_MS) open("scroll");
    };

    const resetIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        if (elapsed() >= MIN_TIME_MS) open("idle");
        else resetIdle();
      }, IDLE_MS);
    };

    const onMouseOut = (e) => {
      if (!e.relatedTarget && e.clientY <= 0 && elapsed() >= EXIT_MIN_TIME_MS) open("exit_intent");
    };

    const activity = ["mousemove", "keydown", "scroll", "touchstart", "click"];
    window.addEventListener("scroll", onScroll, { passive: true });
    activity.forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));
    document.addEventListener("mouseout", onMouseOut);
    resetIdle();

    return () => {
      clearTimeout(timer);
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", onScroll);
      activity.forEach((ev) => window.removeEventListener(ev, resetIdle));
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [open]);

  const close = useCallback(
    (reason = "close") => {
      setVisible(false);
      trackGoal("tutor_popup_closed", { variant: variant.id, reason });
      setTimeout(() => setIsOpen(false), 250);
    },
    [variant]
  );

  // Esc + блокировка прокрутки фона
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === "Escape") close("esc"); };
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const submit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) { setError("Укажите имя"); nameRef.current && nameRef.current.focus(); return; }
    if (digits.length < 7) { setError("Укажите телефон"); return; }
    setError("");
    trackGoal("tutor_popup_submit", { variant: variant.id });
    const text =
      `Здравствуйте! Хочу записаться на бесплатный урок (с сайта complexprint.ru).\n` +
      `Имя: ${name.trim()}\nТелефон: ${phone.trim()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    close("submit");
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutor-popup-title"
      data-testid="tutor-popup"
      className={`fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)" }} onClick={() => close("overlay")} />

      <div
        className={`relative w-full max-w-[560px] max-h-[calc(100vh-24px)] overflow-y-auto rounded-2xl shadow-2xl transition-all duration-300 ${
          visible ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
        }`}
        style={{ background: "#F7F7F5" }}
      >
        <button
          type="button"
          onClick={() => close("x")}
          aria-label="Закрыть"
          className="absolute top-2.5 right-2.5 z-20 w-9 h-9 rounded-full bg-white/90 border border-slate-200 hover:bg-white flex items-center justify-center text-slate-700 transition-transform hover:rotate-90 duration-300"
        >
          <X size={18} />
        </button>

        <div className="grid sm:grid-cols-[40%_60%]">
          {/* Левая колонка: фото + флаги (на мобильных — узкая полоса сверху) */}
          <div className="relative h-36 sm:h-auto sm:min-h-[420px] overflow-hidden" style={{ background: "#1A3A6C" }}>
            <img
              src="/images/tutor/alexey-tutor.jpg"
              alt="Репетитор Алексей"
              className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A3A6C]/90 via-[#1A3A6C]/20 to-transparent" />
            <div className="absolute left-3 right-3 bottom-3">
              <Flags />
              <div className="mt-2 text-white text-[12px] font-semibold leading-tight hidden sm:block">
                DE · EN · 中文
              </div>
            </div>
          </div>

          {/* Правая колонка: текст, оффер, форма */}
          <div className="p-5 sm:p-6">
            <div className="text-[11px] font-semibold uppercase tracking-wide mb-2" style={{ color: "#8C1D2E" }}>
              Наш партнёр · репетитор
            </div>
            <h2
              id="tutor-popup-title"
              className="text-[19px] sm:text-[21px] font-extrabold leading-tight pr-8"
              style={{ color: "#1A3A6C" }}
            >
              {variant.title}
            </h2>
            <p className="mt-2 text-[15px] leading-snug text-slate-700">{variant.subtitle}</p>

            {variant.bullets.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {variant.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[14px] text-slate-700">
                    <Check size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#2E7D32" }} strokeWidth={3} />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 rounded-lg bg-white border border-slate-200 px-3 py-2 text-[14px] text-slate-800">
              <strong>Первое занятие бесплатно.</strong> 1500 ₽ за урок
            </div>

            <form onSubmit={submit} className="mt-3 space-y-2" noValidate>
              <input
                ref={nameRef}
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-[15px] focus:outline-none focus:ring-2 focus:ring-[#1A3A6C]/40"
              />
              <input
                type="tel"
                name="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-[15px] focus:outline-none focus:ring-2 focus:ring-[#1A3A6C]/40"
              />
              {error && <div className="text-[13px] text-red-600">{error}</div>}
              <button
                type="submit"
                className="w-full min-h-[44px] px-4 py-2 rounded-lg text-white font-bold text-[15px] hover:brightness-110 transition-[filter] inline-flex items-center justify-center gap-2"
                style={{ background: "#E87722" }}
              >
                {variant.cta}
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGoal("tutor_popup_telegram", { variant: variant.id })}
                className="inline-flex items-center gap-1 font-semibold hover:underline"
                style={{ color: "#1A3A6C" }}
              >
                <Send size={14} /> Telegram
              </a>
              <a
                href={`tel:${PHONE}`}
                onClick={() => trackGoal("tutor_popup_phone", { variant: variant.id })}
                className="inline-flex items-center gap-1 font-semibold hover:underline"
                style={{ color: "#1A3A6C" }}
              >
                <Phone size={14} /> {PHONE_DISPLAY}
              </a>
            </div>

            <a
              href={TUTOR_SITE}
              target="_blank"
              rel="noopener"
              onClick={() => trackGoal("tutor_popup_site", { variant: variant.id })}
              className="mt-2 inline-block text-[12px] text-slate-500 hover:text-slate-800 hover:underline"
            >
              Перейти на сайт репетитора → alexey-deutsch.ru
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorPopup;

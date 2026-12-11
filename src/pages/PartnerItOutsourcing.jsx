import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { seoMeta } from '../data/seoMeta';
import {
  Monitor,
  Server,
  Database,
  KeyRound,
  Globe,
  Printer,
  Handshake,
  ArrowRight,
  ExternalLink,
  Check,
  Phone,
  Mail,
  Clock,
  Wallet,
  ShieldCheck,
  CalendarClock,
  Briefcase,
} from 'lucide-react';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { trackGoal } from '../utils/analytics';

const PAGE_PATH = '/it-autsorsing-partner';
const PARTNER_URL = 'https://helpitmsk.ru/';
const PARTNER_PRICE_URL = 'https://helpitmsk.ru/price/';
const PARTNER_PHONE = '+79957457707';
const PARTNER_PHONE_TEXT = '+7 995 745 77 07';
const PARTNER_EMAIL = 'info@helpitmsk.ru';

const SERVICES = [
  {
    Icon: Monitor,
    title: 'Обслуживание компьютеров',
    text: 'Регулярное техническое обслуживание рабочих станций обеспечивает бесперебойную работу, продлевает срок службы техники и защищает данные от потери.',
  },
  {
    Icon: Server,
    title: 'Обслуживание серверов',
    text: 'От стабильной работы серверов зависит функционирование всей компании, поэтому качественное обслуживание серверного парка имеет особое значение.',
  },
  {
    Icon: Database,
    title: 'Базовое обслуживание 1С',
    text: 'Комплекс работ по поддержке, обновлению и сопровождению программ «1С:Предприятие» — от обновления платформы до настройки ЭДО.',
  },
  {
    Icon: KeyRound,
    title: 'Помощь в работе с ЭЦП',
    text: 'Установим всё необходимое для работы с электронной подписью: программы, компоненты браузера, сертификаты и доступ к площадкам.',
  },
  {
    Icon: Globe,
    title: 'Создание сайтов',
    text: 'Создание и запуск сайта для бизнеса. Состав работ и стоимость согласуются после обсуждения проекта.',
  },
  {
    Icon: Printer,
    title: 'Ремонт МФУ',
    text: 'Диагностика и ремонт МФУ. Стоимость зависит от модели и характера неисправности; комплектующие согласуются отдельно.',
  },
];

const PLANS = [
  {
    name: 'Небольшой офис',
    price: '7 500',
    items: [
      'До 5 ПК, роутер, одна точка Wi-Fi и один сетевой принтер',
      'До 3 часов удалённой поддержки в месяц',
      'Один выезд до 2 часов',
      'Ответ на заявку — до двух рабочих часов',
    ],
  },
  {
    name: 'Рабочий офис',
    price: '15 000',
    featured: true,
    items: [
      'До 10 ПК, один сервер с согласованными ролями, сеть и до двух принтеров',
      'До 5 часов удалённой поддержки в месяц',
      'Два выезда до 2 часов каждый',
      'Ответ на заявку — до одного рабочего часа',
    ],
  },
  {
    name: 'Расширенный офис',
    price: '27 000',
    items: [
      'До 20 ПК, до двух серверов, согласованный перечень сетевого оборудования и принтеров',
      'До 8 часов удалённой поддержки в месяц',
      'Три выезда до 2 часов каждый',
      'Ответ на заявку — до одного рабочего часа',
    ],
  },
];

const ADDONS = [
  ['Дополнительное рабочее место', '1 000 ₽/мес.'],
  ['Дополнительный сервер с базовыми ролями', 'от 3 500 ₽/мес.'],
  ['SQL, терминальный или почтовый сервер', 'После обследования'],
  ['Дополнительный сетевой принтер или МФУ: подключение и программная настройка', '500 ₽/мес.'],
  ['Удалённая помощь сверх пакета', '1 800 ₽/час'],
  ['Дополнительный выезд в пределах МКАД, включая первый час', '2 500 ₽'],
  ['Последующие часы дополнительного выезда', '1 800 ₽/час'],
  ['Второй адрес', 'Индивидуально'],
];

const ADVANTAGES = [
  { Icon: Briefcase, title: 'Многолетний опыт', text: 'Накопленные знания и доступные цены на услуги — без переплаты за бренд.' },
  { Icon: ShieldCheck, title: 'Оперативное реагирование', text: 'Ответственность и высокое качество работ на каждом этапе.' },
  { Icon: CalendarClock, title: 'Выезд в удобное время', text: 'Плановый выезд согласуется заранее. Срочный выезд возможен, если специалист свободен.' },
  { Icon: Wallet, title: 'Без рабочего места в штате', text: 'Не нужно оборудовать место, платить налоги и отпускные сисадмину.' },
];

const PartnerLink = ({ href = PARTNER_URL, children, className = '', source }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener"
    onClick={() => trackGoal('partner_helpit_click', { source })}
    className={className}
  >
    {children}
  </a>
);

const PartnerItOutsourcing = () => {
  useEffect(() => {
    trackGoal('partner_helpit_page_view');
  }, []);

  const meta = seoMeta[PAGE_PATH];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-brand-50/30">
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" href={`https://complexprint.ru${PAGE_PATH}`} />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'ИТ-аутсорсинг и выездной системный администратор',
          name: 'ИТ-аутсорсинг от партнёра ComplexPrint — HelpIT',
          provider: {
            '@type': 'Organization',
            name: 'HelpIT',
            url: PARTNER_URL,
            telephone: PARTNER_PHONE_TEXT,
            email: PARTNER_EMAIL,
          },
          areaServed: { '@type': 'City', name: 'Москва' },
          description: 'Обслуживание компьютеров и серверов, поддержка 1С, помощь с ЭЦП и абонентское ИТ-обслуживание офисов в Москве и области от бизнес-партнёра ComplexPrint.',
        })}</script>
      </Helmet>

      <Header />

      <main className="pt-28 lg:pt-32">
        {/* ────── HERO ────── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-40 -right-32 w-[500px] h-[500px] bg-gradient-to-br from-brand-400/20 to-brand-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-brand-400/20 to-brand-600/20 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 pb-8">
            <Breadcrumbs items={[{ name: 'ИТ-аутсорсинг (партнёр)' }]} />

            <div className="max-w-4xl pt-2 pb-12 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200/60 text-brand-700 text-[13px] font-semibold">
                <Handshake className="w-4 h-4" />
                Наш бизнес-партнёр — HelpIT
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                ИТ-аутсорсинг
                <span className="bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent block mt-1">
                  и выездной системный администратор
                </span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-600 block mt-2">
                  в Москве и области
                </span>
              </h1>

              <p className="text-[16px] lg:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                Обслуживание компьютеров и серверов, поддержка 1С и настройка программ для работы
                с электронной подписью. Эти услуги оказывает наш бизнес-партнёр{' '}
                <PartnerLink source="hero-text" className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700">
                  HelpIT (helpitmsk.ru)
                </PartnerLink>.
              </p>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">от 7 500 ₽</div>
                  <p className="text-[12px] text-slate-500">обслуживание офиса в месяц</p>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">от 3 000 ₽</div>
                  <p className="text-[12px] text-slate-500">выезд с первым часом</p>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">пн–пт</div>
                  <p className="text-[12px] text-slate-500">поддержка 9:00–19:00</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <PartnerLink
                  source="hero-cta"
                  className="w-full sm:w-auto sm:min-w-[260px] h-14 inline-flex items-center justify-center bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white px-8 rounded-full text-[16px] font-semibold shadow-[0_8px_24px_-8px_rgba(13,30,45,0.6)] transition-all duration-300 hover:-translate-y-0.5 group"
                >
                  Перейти на сайт партнёра
                  <ExternalLink className="ml-2 w-5 h-5" />
                </PartnerLink>
                <a
                  href="#tarify"
                  className="w-full sm:w-auto sm:min-w-[240px] h-14 inline-flex items-center justify-center border-2 border-brand-200 text-brand-600 hover:bg-brand-50/50 hover:border-brand-300 px-8 rounded-full text-[16px] font-semibold transition-all duration-300 hover:-translate-y-0.5"
                >
                  Тарифы на обслуживание
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ────── PARTNER NOTE ────── */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="rounded-3xl bg-white border border-brand-100 shadow-lg p-8 lg:p-10 flex flex-col lg:flex-row gap-6 lg:items-center">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 flex items-center justify-center shadow-md">
                <Handshake className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 space-y-3">
                <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Наши бизнес-партнёры</h2>
                <p className="text-slate-600 leading-relaxed text-[16px]">
                  ComplexPrint отвечает за печатную технику, а ИТ-инфраструктуру офиса мы доверяем
                  проверенным коллегам. HelpIT — наш бизнес-партнёр, который предлагает качественные
                  услуги ИТ-аутсорсинга: от обслуживания рабочих станций и серверов до поддержки 1С и ЭЦП.
                  Мы рекомендуем их клиентам, которым нужен надёжный системный администратор без
                  содержания штатного специалиста.
                </p>
              </div>
              <PartnerLink
                source="partner-note"
                className="flex-shrink-0 inline-flex items-center gap-2 px-6 h-12 rounded-full border-2 border-brand-200 text-brand-600 font-semibold hover:bg-brand-50 transition-colors"
              >
                helpitmsk.ru
                <ExternalLink className="w-4 h-4" />
              </PartnerLink>
            </div>
          </div>
        </section>

        {/* ────── SERVICES ────── */}
        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Услуги партнёра</h2>
              <p className="text-slate-600 mt-4 text-[17px]">
                От обслуживания компьютеров и серверов до создания сайтов и ремонта МФУ.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map(({ Icon, title, text }) => (
                <div key={title} className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-600 to-brand-500 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ────── WHY OUTSOURCING ────── */}
        <section className="py-14 lg:py-16 bg-slate-50/70">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Почему ИТ-аутсорсинг — это эффективное решение?
              </h2>
              <p className="text-slate-600 mt-4 text-[16px] leading-relaxed">
                Системное администрирование по аутсорсингу для малого и среднего бизнеса.
              </p>
            </div>
            <ul className="space-y-4">
              {[
                'Снижение затрат на содержание ИТ-отдела: нет необходимости нанимать и содержать штатных специалистов. Фиксированная абонентская плата и прозрачная система расчётов.',
                'Квалифицированные специалисты с опытом работы в различных системах, оперативное реагирование на инциденты и регулярный аудит безопасности.',
                'Возможность сосредоточиться на основной деятельности, передав заботу о технической инфраструктуре профессионалам.',
              ].map((t) => (
                <li key={t} className="flex gap-3 bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                  <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ────── PLANS ────── */}
        <section id="tarify" className="py-14 lg:py-20 scroll-mt-28">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Абонентское обслуживание: три пакета для офиса
              </h2>
              <p className="text-slate-600 mt-4 text-[17px]">
                Поддержка и профилактика в согласованном объёме. Один адрес в пределах МКАД.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {PLANS.map((p) => (
                <div
                  key={p.name}
                  className={`rounded-2xl p-8 flex flex-col border ${p.featured ? 'bg-gradient-to-br from-brand-700 to-brand-500 text-white border-transparent shadow-2xl' : 'bg-white border-slate-100 shadow-lg'}`}
                >
                  <h3 className={`text-xl font-bold ${p.featured ? 'text-white' : 'text-slate-900'}`}>{p.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{p.price}</span>
                    <span className={p.featured ? 'text-brand-50/90' : 'text-slate-500'}>₽ в месяц за офис</span>
                  </div>
                  <ul className="mt-6 space-y-3 flex-1">
                    {p.items.map((i) => (
                      <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed">
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${p.featured ? 'text-white' : 'text-emerald-500'}`} />
                        <span className={p.featured ? 'text-white/95' : 'text-slate-700'}>{i}</span>
                      </li>
                    ))}
                  </ul>
                  <PartnerLink
                    href={PARTNER_PRICE_URL}
                    source={`plan-${p.price}`}
                    className={`mt-8 h-12 inline-flex items-center justify-center rounded-full font-semibold transition-colors ${p.featured ? 'bg-white text-brand-700 hover:bg-brand-50' : 'border-2 border-brand-200 text-brand-600 hover:bg-brand-50'}`}
                  >
                    Подробнее у партнёра
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </PartnerLink>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mt-12">
              <div className="bg-white rounded-2xl p-7 shadow-md border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Дополнения к пакету</h3>
                <div className="divide-y divide-slate-100">
                  {ADDONS.map(([name, price]) => (
                    <div key={name} className="flex justify-between gap-4 py-3 text-[15px]">
                      <span className="text-slate-700">{name}</span>
                      <span className="font-semibold text-slate-900 whitespace-nowrap">{price}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-7 shadow-md border border-slate-100 space-y-3 text-[15px] text-slate-600 leading-relaxed">
                <h3 className="text-xl font-bold text-slate-900 mb-1">Условия</h3>
                <p>Работа пн–пт, 9:00–19:00. Ответ — это связь с клиентом и первичная оценка; срок устранения проблемы и время приезда согласуются отдельно.</p>
                <p>Неиспользованные часы и выезды не переносятся. Дополнительные часы и поездки согласуются до выполнения.</p>
                <p>Крупные внедрения, переезды, аппаратный ремонт, лицензии, оборудование и расходные материалы оплачиваются отдельно.</p>
                <p>
                  <strong className="text-slate-800">Разовый выезд:</strong> в пределах МКАД с первым часом работ — 3 000 ₽, далее 2 000 ₽/час
                  с шагом 30 минут. Серверные и сложные сетевые работы — от 3 000 ₽/час.
                </p>
                <p className="text-[13px] text-slate-500">
                  Цены указаны по данным сайта партнёра. Актуальные условия уточняйте на{' '}
                  <PartnerLink href={PARTNER_PRICE_URL} source="conditions" className="text-brand-600 underline underline-offset-2">
                    странице тарифов HelpIT
                  </PartnerLink>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ────── ADVANTAGES ────── */}
        <section className="py-14 lg:py-16 bg-slate-50/70">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-center mb-10">
              Почему мы рекомендуем HelpIT
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ADVANTAGES.map(({ Icon, title, text }) => (
                <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <Icon className="w-7 h-7 text-brand-600 mb-4" />
                  <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-600 text-[15px] leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ────── CTA ────── */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-8 py-14 lg:px-16 lg:py-20 text-center shadow-[0_30px_80px_-20px_rgba(13,30,45,0.5)]">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                  Нужен системный администратор?
                </h2>
                <p className="text-brand-50/90 mt-4 text-[17px] leading-relaxed">
                  Свяжитесь с нашим партнёром HelpIT напрямую или оставьте заявку на их сайте.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                  <PartnerLink
                    source="final-cta"
                    className="w-full sm:w-auto sm:min-w-[260px] h-14 inline-flex items-center justify-center bg-white text-brand-700 hover:bg-brand-50 px-8 rounded-full text-[16px] font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    Открыть helpitmsk.ru
                    <ExternalLink className="ml-2 w-5 h-5" />
                  </PartnerLink>
                  <a
                    href={`tel:${PARTNER_PHONE}`}
                    onClick={() => trackGoal('partner_helpit_click', { source: 'phone' })}
                    className="w-full sm:w-auto sm:min-w-[260px] h-14 inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/40 text-white hover:bg-white/20 px-8 rounded-full text-[16px] font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Phone size={18} />
                    {PARTNER_PHONE_TEXT}
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-8 text-brand-50/80 text-[14px]">
                  <a href={`mailto:${PARTNER_EMAIL}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                    <Mail size={16} />
                    {PARTNER_EMAIL}
                  </a>
                  <span className="text-brand-200/40">•</span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={16} />
                    пн–пт, 9:00–19:00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PartnerItOutsourcing;

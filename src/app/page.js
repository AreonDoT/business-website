import Link from "next/link";
import Navigation from "./components/Navigation";

const services = [
  {
    title: "Акции",
    description:
      "Фундаментальный отбор, управление волатильностью и отчетность по каждой сделке.",
  },
  {
    title: "Облигации",
    description:
      "Надежный купонный поток, хеджирование ставок и дюрации под вашу цель.",
  },
  {
    title: "Стратегия",
    description:
      "Инвестиционный план, стресс-тесты портфеля и план ликвидности.",
  },
];

const portfolio = [
  {
    title: "Дивидендный рост",
    mix: "60% акции / 40% облигации",
    metric: "+14.2% YTD",
  },
  {
    title: "Сбалансированный",
    mix: "50% акции / 50% облигации",
    metric: "+10.1% YTD",
  },
  {
    title: "Доходный",
    mix: "35% акции / 65% облигации",
    metric: "7.4% купон",
  },
];

const plans = [
  {
    name: "Старт",
    price: "0.8% год",
    features: ["Портфель 50k+", "Ежемесячная аналитика", "Доступ к чату"],
  },
  {
    name: "Премиум",
    price: "1.1% год",
    features: [
      "Портфель 250k+",
      "Кастомная стратегия",
      "Риск-менеджмент 24/7",
    ],
  },
  {
    name: "Корпоративный",
    price: "по запросу",
    features: ["Казначейство", "Долговые решения", "Совет директоров"],
  },
];

const testimonials = [
  {
    quote: "Получили стабильный купон и защиту капитала без сюрпризов.",
    name: "Антон, CFO",
  },
  {
    quote: "Прозрачные отчеты и понятные решения по акциям.",
    name: "Мария, собственник",
  },
];

const posts = [
  {
    title: "Как сбалансировать акции и облигации в 2026",
    tag: "Стратегия",
  },
  {
    title: "Что делать с купоном при смене ставки",
    tag: "Рынок облигаций",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.12),transparent_25%)]">
        <Navigation />

        <main className="mx-auto flex max-w-6xl flex-col gap-14 px-6 pb-16">
          <section className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
                  Акции и облигации
                </span>
                <h1 className="text-4xl font-bold leading-[1.2] tracking-tight md:text-5xl">
                  Собираем портфель, который переживает циклы и дает понятный
                  результат
                </h1>
                <p className="text-lg leading-[1.75] text-slate-200">
                  Управление капиталом для бизнеса и частных инвесторов:
                  дисциплина в рисках, отчетность по каждой позиции и стратегия
                  под ваши цели.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:scale-[1.02]"
                  >
                    Запросить план
                  </Link>
                  <Link
                    href="/portfolios"
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-50 transition hover:border-emerald-300/60"
                  >
                    Смотреть портфели
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Что делаем
                </p>
                <h2 className="text-2xl font-bold leading-tight">
                  Стратегии под цели капитала
                </h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/50 px-5 py-6"
                >
                  <h3 className="text-lg font-bold text-emerald-100">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-slate-200">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Портфели
                </p>
                <h2 className="text-2xl font-bold leading-tight">
                  Прозрачные модели акций и облигаций
                </h2>
              </div>
              <Link
                href="/portfolios"
                className="text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
              >
                Все портфели →
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {portfolio.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900 to-slate-950 px-5 py-6"
                >
                  <p className="text-sm uppercase tracking-[0.18em] text-emerald-200">
                    {item.mix}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-2xl font-bold text-emerald-200">
                    {item.metric}
                  </p>
                  <p className="mt-2 text-sm leading-[1.6] text-slate-300">
                    Дисциплина по риску, ребаланс ежемесячно.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Тарифы
                </p>
                <h2 className="text-2xl font-bold leading-tight">Просто о комиссии</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/50 px-5 py-6"
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-bold text-emerald-100">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-slate-300">{plan.price}</p>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-auto rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-50 transition hover:border-emerald-300/60">
                    Обсудить
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Отзывы
                </p>
                <h2 className="text-2xl font-bold leading-tight">Доверие клиентов</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-6"
                >
                  <p className="text-lg leading-[1.7] text-slate-100">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-3 text-sm font-bold text-emerald-200">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Блог
                </p>
                <h2 className="text-2xl font-bold leading-tight">
                  Свежие наблюдения рынка
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
              >
                Все статьи →
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {posts.map((post) => (
                <div
                  key={post.title}
                  className="rounded-2xl border border-white/10 bg-slate-900/50 px-5 py-6"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-emerald-200">
                    {post.tag}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-tight text-white">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-slate-300">
                    Короткая заметка о подходе и рисках. Полная версия по
                    запросу.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900 to-slate-950 px-8 py-10 backdrop-blur">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                Связаться
              </p>
              <h2 className="text-2xl font-bold leading-tight">
                Запросите индивидуальный план
              </h2>
              <p className="leading-[1.7] text-slate-200">
                Оставьте контакты — вышлем драфт портфеля с акциями и
                облигациями под вашу цель и горизонт.
              </p>
            </div>
            <form className="grid gap-4 md:grid-cols-2">
              <input
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                placeholder="Имя"
                type="text"
              />
              <input
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                placeholder="Email"
                type="email"
              />
              <input
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                placeholder="Цель и горизонт"
                type="text"
              />
              <button className="h-full rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:scale-[1.01]">
                Получить план
              </button>
            </form>
          </section>
        </main>

        <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-6 pb-10 pt-4 text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
          <p>AreonDoT · Акции и облигации · 2026</p>
          <div className="flex gap-4">
            <span>Политика конфиденциальности</span>
            <span>Контакты</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

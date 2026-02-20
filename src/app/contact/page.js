import Navigation from "../components/Navigation";

const contacts = [
  {
    title: "Офис",
    info: "Москва, Пресненская наб., 12",
    detail: "Башня Федерация, 43 этаж",
  },
  {
    title: "Телефон",
    info: "+7 (495) 123-45-67",
    detail: "Пн-Пт, 9:00-19:00",
  },
  {
    title: "Email",
    info: "info@aurumcapital.ru",
    detail: "Отвечаем в течение 24 часов",
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.12),transparent_25%)]">
        <Navigation />

        <main className="mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-12 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              Контакты
            </span>
            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight md:text-5xl">
              Свяжитесь с нами
            </h1>
            <p className="text-lg leading-[1.75] text-slate-200">
              Готовы обсудить ваши инвестиционные цели и предложить решение.
              Оставьте заявку или свяжитесь напрямую.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900 to-slate-950 p-8">
                <h2 className="mb-6 text-2xl font-bold leading-tight">
                  Запросить консультацию
                </h2>
                <form className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Имя
                    </label>
                    <input
                      id="name"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                      placeholder="Ваше имя"
                      type="text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                      placeholder="your@email.com"
                      type="email"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Телефон
                    </label>
                    <input
                      id="phone"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                      placeholder="+7 (___) ___-__-__"
                      type="tel"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="goal"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Цель и горизонт инвестирования
                    </label>
                    <textarea
                      id="goal"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                      placeholder="Расскажите о ваших целях, сроках и объеме инвестиций"
                      rows={4}
                    />
                  </div>

                  <button className="w-full rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:scale-[1.01]">
                    Отправить заявку
                  </button>

                  <p className="text-xs text-slate-400">
                    Нажимая кнопку, вы соглашаетесь с политикой
                    конфиденциальности
                  </p>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                {contacts.map((contact) => (
                  <div
                    key={contact.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                  >
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-200">
                      {contact.title}
                    </h3>
                    <p className="mb-1 text-lg font-semibold text-white">
                      {contact.info}
                    </p>
                    <p className="text-sm text-slate-300">{contact.detail}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900 to-slate-950 p-8">
                <h3 className="mb-4 text-xl font-semibold">
                  Часто задаваемые вопросы
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-1 font-semibold text-emerald-200">
                      Какая минимальная сумма?
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-200">
                      Минимальный портфель для управления — $50,000. Для
                      корпоративных клиентов обсуждается индивидуально.
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-emerald-200">
                      Как часто отчитываетесь?
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-200">
                      Детальные отчеты ежемесячно, доступ к позициям в режиме
                      реального времени через личный кабинет.
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-emerald-200">
                      Какая комиссия?
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-200">
                      Комиссия за управление от 0.8% годовых в зависимости от
                      объема и стратегии. Без скрытых платежей.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

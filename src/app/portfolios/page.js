import Navigation from "../components/Navigation";

const portfolios = [
  {
    title: "Дивидендный рост",
    mix: "60% акции / 40% облигации",
    metric: "+14.2% YTD",
    description:
      "Портфель ориентирован на компании с растущими дивидендами и стабильный купонный доход. Подходит для долгосрочных инвесторов с горизонтом 5+ лет.",
    allocation: {
      stocks: ["Сбербанк", "Лукойл", "Газпром", "Новатэк"],
      bonds: ["ОФЗ 26234", "Корп. облигации ВТБ", "Газпром капитал"],
    },
    risk: "Средний",
  },
  {
    title: "Сбалансированный",
    mix: "50% акции / 50% облигации",
    metric: "+10.1% YTD",
    description:
      "Оптимальный баланс между доходностью и защитой капитала. Регулярная ребалансировка для поддержания пропорций.",
    allocation: {
      stocks: ["Сбербанк", "Яндекс", "ТМК", "X5 Retail"],
      bonds: ["ОФЗ 26238", "Субфедеральные облигации", "Корп. Сбер"],
    },
    risk: "Умеренный",
  },
  {
    title: "Доходный",
    mix: "35% акции / 65% облигации",
    metric: "7.4% купон",
    description:
      "Фокус на стабильный купонный доход с умеренной долей акций для защиты от инфляции. Консервативная стратегия.",
    allocation: {
      stocks: ["Префы Сбербанка", "Префы Сургутнефтегаза", "МТС"],
      bonds: ["ОФЗ короткие", "Корп. облигации ААА", "Мунициpalы"],
    },
    risk: "Низкий",
  },
];

export default function Portfolios() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.12),transparent_25%)]">
        <Navigation />

        <main className="mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-12 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              Портфели
            </span>
            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight md:text-5xl">
              Готовые модели акций и облигаций
            </h1>
            <p className="text-lg leading-[1.75] text-slate-200">
              Выбирайте стратегию под свою цель по доходности, риску и
              горизонту. Каждый портфель включает детальную структуру по
              позициям и ежемесячную ребалансировку.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {portfolios.map((portfolio) => (
              <article
                key={portfolio.title}
                className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900 to-slate-950 p-8"
              >
                <div className="mb-4">
                  <p className="text-sm uppercase tracking-[0.18em] text-emerald-200">
                    {portfolio.mix}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold leading-tight text-white">
                    {portfolio.title}
                  </h2>
                </div>

                <p className="mb-6 text-2xl font-bold text-emerald-200">
                  {portfolio.metric}
                </p>

                <p className="mb-6 leading-[1.7] text-slate-200">
                  {portfolio.description}
                </p>

                <div className="mb-6 space-y-4">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-200">
                      Акции
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {portfolio.allocation.stocks.map((stock) => (
                        <span
                          key={stock}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200"
                        >
                          {stock}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-200">
                      Облигации
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {portfolio.allocation.bonds.map((bond) => (
                        <span
                          key={bond}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200"
                        >
                          {bond}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Уровень риска
                    </p>
                    <p className="text-sm font-semibold text-slate-200">
                      {portfolio.risk}
                    </p>
                  </div>
                  <button className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-slate-50 transition hover:border-emerald-300/60">
                    Подробнее
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
            <h2 className="mb-3 text-2xl font-bold leading-tight">
              Нужна индивидуальная стратегия?
            </h2>
            <p className="mb-6 leading-[1.7] text-slate-200">
              Соберем портфель под ваши цели, горизонт и уровень риска
            </p>
            <button className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:scale-[1.02]">
              Запросить консультацию
            </button>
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

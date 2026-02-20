import Navigation from "../components/Navigation";

const posts = [
  {
    title: "Как сбалансировать акции и облигации в 2026",
    tag: "Стратегия",
    date: "15 февраля 2026",
    excerpt:
      "Соотношение акций и облигаций в портфеле зависит от вашего горизонта инвестирования, толерантности к риску и макроэкономической ситуации. Разбираем подходы к балансировке.",
  },
  {
    title: "Что делать с купоном при смене ставки",
    tag: "Рынок облигаций",
    date: "10 февраля 2026",
    excerpt:
      "Ставка ЦБ влияет на цены облигаций и доходность новых выпусков. Обсуждаем стратегии реинвестирования купонного дохода в разных процентных циклах.",
  },
  {
    title: "Дивидендные аристократы России: кто выплачивает стабильно",
    tag: "Акции",
    date: "5 февраля 2026",
    excerpt:
      "Обзор российских компаний с длинной историей роста дивидендов. Какие бумаги подходят для долгосрочного дивидендного портфеля и на что обращать внимание.",
  },
  {
    title: "ОФЗ vs корпоративные облигации: риск и доходность",
    tag: "Рынок облигаций",
    date: "1 февраля 2026",
    excerpt:
      "Сравниваем государственные и корпоративные облигации по критериям надежности, ликвидности и потенциальной доходности. Когда оправдан кредитный риск?",
  },
  {
    title: "Ребалансировка портфеля: когда и как",
    tag: "Стратегия",
    date: "25 января 2026",
    excerpt:
      "Почему важно поддерживать целевое соотношение активов и какие методы ребалансировки существуют. Календарная vs пороговая ребалансировка.",
  },
  {
    title: "Инфляция и защита капитала через акции",
    tag: "Макроэкономика",
    date: "20 января 2026",
    excerpt:
      "Как инфляция влияет на реальную доходность портфеля и какие типы акций лучше защищают покупательную способность капитала в периоды роста цен.",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.12),transparent_25%)]">
        <Navigation />

        <main className="mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-12 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              Блог
            </span>
            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight md:text-5xl">
              Наблюдения и аналитика рынка
            </h1>
            <p className="text-lg leading-[1.75] text-slate-200">
              Делимся опытом управления портфелями акций и облигаций,
              разбираем рыночные ситуации и подходы к инвестированию.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.title}
                className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900 to-slate-950 p-8 transition hover:border-emerald-300/30"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                    {post.tag}
                  </span>
                  <time className="text-sm text-slate-400">{post.date}</time>
                </div>

<h2 className="mb-4 text-xl font-bold leading-tight text-white">
                    {post.title}
                  </h2>

                  <p className="mb-6 leading-[1.7] text-slate-200">
                  {post.excerpt}
                </p>

                <button className="text-sm font-semibold text-emerald-300 transition hover:text-emerald-200">
                  Читать полностью →
                </button>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
            <h2 className="mb-3 text-2xl font-semibold">
              Подпишитесь на рассылку
            </h2>
            <p className="mb-6 text-slate-200">
              Получайте новые статьи и аналитику на почту раз в неделю
            </p>
            <form className="mx-auto flex max-w-md gap-3">
              <input
                className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-300/60 focus:outline-none"
                placeholder="Ваш email"
                type="email"
              />
              <button className="rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:scale-[1.01]">
                Подписаться
              </button>
            </form>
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

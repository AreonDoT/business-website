import Navigation from "../components/Navigation";

const team = [
  {
    name: "Александр Иванов",
    role: "Управляющий партнер",
    experience: "15 лет в управлении активами",
  },
  {
    name: "Мария Петрова",
    role: "Главный аналитик",
    experience: "12 лет анализа облигаций",
  },
  {
    name: "Дмитрий Соколов",
    role: "Портфельный менеджер",
    experience: "10 лет работы с акциями",
  },
];

const values = [
  {
    title: "Прозрачность",
    description: "Отчет по каждой сделке и позиции в режиме реального времени",
  },
  {
    title: "Дисциплина",
    description: "Строгое соблюдение лимитов риска и правил ребалансировки",
  },
  {
    title: "Результат",
    description: "Фокус на долгосрочной доходности с учетом рисков",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.12),transparent_25%)]">
        <Navigation />

        <main className="mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-12 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              О компании
            </span>
            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight md:text-5xl">
              Управление капиталом с фокусом на результат
            </h1>
            <p className="text-lg leading-[1.75] text-slate-200">
              AreonDoT — независимая компания по управлению портфелями
              акций и облигаций для частных инвесторов и бизнеса. Работаем с
              2014 года.
            </p>
          </div>

          <div className="mb-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <h2 className="mb-4 text-2xl font-bold leading-tight text-emerald-200">
                Наша миссия
              </h2>
              <p className="leading-[1.7] text-slate-200">
                Помогаем клиентам достигать финансовых целей через
                профессиональное управление портфелями. Верим в прозрачность,
                дисциплину и разумный баланс между доходностью и риском.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <h2 className="mb-4 text-2xl font-bold leading-tight text-emerald-200">
                Наш подход
              </h2>
              <p className="leading-[1.7] text-slate-200">
                Комбинируем фундаментальный анализ, количественные модели риска
                и макроэкономический контекст. Каждое решение проходит
                многоуровневую проверку перед исполнением.
              </p>
            </div>
          </div>

          <section className="mb-12">
            <h2 className="mb-8 text-3xl font-semibold">Наши ценности</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
                >
                  <h3 className="mb-3 text-xl font-semibold text-emerald-200">
                    {value.title}
                  </h3>
                  <p className="leading-relaxed text-slate-200">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-8 text-3xl font-semibold">Команда</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900 to-slate-950 p-6 text-center"
                >
                  <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-emerald-400 via-cyan-300 to-blue-500" />
                  <h3 className="mb-1 text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="mb-2 text-sm text-emerald-200">
                    {member.role}
                  </p>
                  <p className="text-sm text-slate-300">{member.experience}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <h2 className="mb-4 text-xl font-semibold">Активы под управлением</h2>
              <p className="mb-2 text-4xl font-bold text-emerald-200">$45M</p>
              <p className="text-sm text-slate-300">По состоянию на февраль 2026</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <h2 className="mb-4 text-xl font-semibold">Средняя доходность</h2>
              <p className="mb-2 text-4xl font-bold text-emerald-200">+18%</p>
              <p className="text-sm text-slate-300">Годовая с момента основания</p>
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

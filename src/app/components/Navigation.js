"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Главная" },
    { href: "/portfolios", label: "Портфели" },
    { href: "/about", label: "О нас" },
    { href: "/blog", label: "Блог" },
    { href: "/contact", label: "Контакты" },
  ];

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 pb-6 pt-10">
      <Link href="/" className="flex items-center gap-3">
        <div className="h-10 w-10 flex-shrink-0 rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-300 to-blue-500" />
        <div className="hidden sm:block">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-200">
            AreonDoT
          </p>
          <p className="text-sm leading-tight text-slate-300">
            Портфель акций и облигаций
          </p>
        </div>
      </Link>

      <nav className="hidden items-center gap-8 lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-medium transition hover:text-emerald-300 ${
              pathname === link.href
                ? "font-semibold text-emerald-300"
                : "text-slate-200"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/contact"
        className="flex-shrink-0 rounded-full bg-emerald-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/25 transition hover:scale-[1.02]"
      >
        Консультация
      </Link>
    </header>
  );
}

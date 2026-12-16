"use client";

import { useEffect, useRef, useState } from "react";

import { createAuthClient } from "better-auth/react";
import {
  ArrowUpRight,
  Clapperboard,
  Drama,
  Film,
  FolderOpen,
  Gamepad2,
  House,
  Images,
  LayoutDashboard,
  Link2,
  LoaderCircle,
  LogOut,
  type LucideIcon,
  Menu,
  MessageSquareQuote,
  Newspaper,
  Palette,
  PenLine,
  Settings,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const authClient = createAuthClient();

type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
};

type NavGroup = {
  title: string;
  number: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    title: "Панель керування",
    number: "01",
    items: [{ title: "Огляд", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "Головна сторінка",
    number: "02",
    items: [
      {
        title: "Новини",
        href: "/admin/news",
        icon: Newspaper,
        description: "Події та публікації",
      },
      { title: "Думка на сьогодні", href: "/admin/status", icon: MessageSquareQuote },
      { title: "Вступна гра", href: "/admin/intro", icon: Gamepad2 },
      { title: "Біографія", href: "/admin/bio", icon: UserRound },
    ],
  },
  {
    title: "Творчий архів",
    number: "03",
    items: [
      { title: "Кіно", href: "/admin/cinema", icon: Film },
      { title: "Театр", href: "/admin/theatre", icon: Drama },
      { title: "Моє кіно", href: "/admin/my-cinema", icon: Clapperboard },
      { title: "Я малюю", href: "/admin/painting", icon: Palette },
      { title: "Я пишу", href: "/admin/writing", icon: PenLine },
      { title: "Фотогалерея", href: "/admin/gallery", icon: Images },
    ],
  },
  {
    title: "Керування сайтом",
    number: "04",
    items: [
      {
        title: "Медіатека",
        href: "/admin/media",
        icon: FolderOpen,
        description: "Файли та зображення",
      },
      { title: "Контакти", href: "/admin/contacts", icon: Link2 },
      { title: "Налаштування", href: "/admin/settings", icon: Settings },
    ],
  },
];

type Props = {
  email?: string;
};

export function AdminSidebar({ email }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  // Закрываем мобильное меню после перехода на другую страницу админки.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Мобильное меню находится поверх страницы: прокрутка фона блокируется,
  // Escape закрывает панель и возвращает фокус кнопке открытия.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
        return;
      }

      // Не выпускаем клавиатурный фокус из мобильного меню поверх страницы.
      if (event.key !== "Tab") return;
      const panel = sidebarRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    setError("");

    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error("Не вдалося вийти");
      setIsOpen(false);
      router.replace("/login");
      router.refresh();
    } catch {
      setError("Помилка виходу. Спробуйте ще раз.");
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <>
      {/* Мобильная кнопка. Не влияет на ширину/высоту контента. */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Відкрити адміністративне меню"
        aria-controls="admin-sidebar"
        aria-expanded={isOpen}
        className="fixed top-4 left-4 z-[90] grid size-12 place-items-center rounded-2xl border border-[#9c795b]/40 bg-[#261b18] text-[#f1dfcb] shadow-[0_10px_28px_rgba(0,0,0,.4)] transition-colors hover:border-[#48bea5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48bea5] lg:hidden"
      >
        <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
      </button>

      {/* Затемнение под выдвижным меню, над содержимым страницы. */}
      {isOpen && (
        <button
          type="button"
          aria-label="Закрити адміністративне меню"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] cursor-default bg-[#080605]/75 backdrop-blur-[3px] lg:hidden"
        />
      )}

      {/* Десктопная ширина намеренно 270px: не меняем отступ существующего layout. */}
      <aside
        ref={sidebarRef}
        id="admin-sidebar"
        aria-label="Панель навігації адміністратора"
        className={`fixed inset-y-0 left-0 z-[110] flex w-[min(88vw,320px)] flex-col overflow-hidden border-r border-[#896449]/35 bg-[#201713] text-[#ecddcb] shadow-[18px_0_70px_rgba(0,0,0,.35)] transition-transform duration-300 ease-out motion-reduce:transition-none lg:w-[270px] lg:translate-x-0 lg:shadow-[8px_0_30px_rgba(0,0,0,.17)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(132,84,56,.15),transparent_48%),linear-gradient(180deg,rgba(255,255,255,.015),transparent_38%)]"
        />

        {/* Бренд: сохраняем настоящее лого сайта. */}
        <div className="relative shrink-0 border-b border-[#896449]/25 px-5 pt-6 pb-5">
          <div className="flex items-start justify-between gap-2">
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              aria-label="Адмін-панель — огляд"
              className="group flex min-w-0 items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#48bea5]"
            >
              <span className="relative grid size-[50px] shrink-0 place-items-center rounded-xl border border-[#946d51]/45 bg-[#37261f] shadow-[inset_0_1px_0_rgba(255,255,255,.07)]">
                <Image
                  src="/icons/logo.png"
                  alt=""
                  width={46}
                  height={46}
                  priority
                  className="size-[43px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0">
                <span className="block text-[9px] font-semibold tracking-[.22em] text-[#4ec1a8] uppercase">
                  Творча майстерня
                </span>
                <span className="mt-1 block font-serif text-[18px] leading-5 whitespace-nowrap text-[#f3e4d2]">
                  Слава Ніконоров
                </span>
                <span className="mt-1 block text-[10px] tracking-[.08em] text-[#aa9282]">
                  Панель керування
                </span>
              </span>
            </Link>

            <button
              ref={closeRef}
              type="button"
              aria-label="Закрити меню"
              onClick={() => setIsOpen(false)}
              className="-mt-2 -mr-2 grid size-10 shrink-0 place-items-center rounded-xl text-[#d3bdaa] transition-colors hover:bg-white/[.06] hover:text-[#f8eadb] focus-visible:outline-2 focus-visible:outline-[#48bea5] lg:hidden"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <Link
            href="/home"
            onClick={() => setIsOpen(false)}
            className="group mt-5 flex min-h-11 items-center justify-between rounded-xl border border-[#8b6b55]/35 bg-[#34251e]/75 px-3.5 text-[12px] text-[#dbc6b4] transition-colors hover:border-[#4ec1a8]/55 hover:bg-[#3b2b23] hover:text-[#f3e5d6] focus-visible:outline-2 focus-visible:outline-[#48bea5]"
          >
            <span className="flex items-center gap-2.5">
              <House size={16} className="text-[#5dcbb3]" aria-hidden="true" />
              Дивитися сайт
            </span>
            <ArrowUpRight
              size={16}
              className="text-[#ad907e] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Прокручивается только список разделов — верх и профиль остаются на месте. */}
        <nav
          aria-label="Адміністративне меню"
          className="relative min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:#62463a_transparent] space-y-6 overflow-y-auto overscroll-contain px-3 pt-5 pb-6"
        >
          {navGroups.map((group) => (
            <div key={group.number}>
              <div className="mb-2 flex items-center gap-2 px-3">
                <span className="font-mono text-[9px] text-[#846a59]" aria-hidden="true">
                  {group.number}
                </span>
                <p className="text-[10px] font-semibold tracking-[.16em] text-[#af9684] uppercase">
                  {group.title}
                </p>
                <span className="ml-1 h-px min-w-0 flex-1 bg-[#765542]/25" aria-hidden="true" />
              </div>

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2 text-[13px] transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[#48bea5] ${
                        active
                          ? "border-[#46bda3]/30 bg-[#21594d]/35 text-[#f5ece0] shadow-[inset_0_1px_0_rgba(255,255,255,.035)]"
                          : "border-transparent text-[#c0ac9b] hover:border-[#896449]/20 hover:bg-white/[.045] hover:text-[#f0e0cf]"
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-[#4ec1a8]"
                        />
                      )}

                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${
                          active
                            ? "bg-[#398f7c]/20 text-[#72d3bc]"
                            : "bg-[#fff4e8]/[.035] text-[#a48c7b] group-hover:text-[#69c7b0]"
                        }`}
                      >
                        <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block leading-tight">{item.title}</span>
                        {item.description && (
                          <span className="mt-0.5 block text-[10px] leading-4 text-[#9da094] group-hover:text-[#b2b7aa]">
                            {item.description}
                          </span>
                        )}
                      </span>
                      {active && (
                        <span
                          className="size-1.5 shrink-0 rounded-full bg-[#4ec1a8]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Профиль и выход всегда доступны внизу. */}
        <div className="relative shrink-0 border-t border-[#896449]/25 bg-[#1b1411]/75 px-4 pt-4 pb-[max(14px,env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-3 px-1 pb-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#47a994]/25 bg-[#1a473e]/50 font-serif text-lg font-bold text-[#66cbb3]">
              С
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#f0e0d0]">
                Адміністратор
                <ShieldCheck size={13} className="text-[#61bca7]" aria-hidden="true" />
              </span>
              <span className="mt-0.5 block truncate text-[11px] text-[#a89181]">
                {email || "Слава Ніконоров"}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#896449]/35 bg-[#392820]/35 text-[12px] font-medium text-[#cfb7a4] transition-colors hover:border-[#c27475]/40 hover:bg-[#5f3331]/20 hover:text-[#f5dddd] focus-visible:outline-2 focus-visible:outline-[#48bea5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {signingOut ? (
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <LogOut size={16} aria-hidden="true" />
            )}
            {signingOut ? "Вихід..." : "Вийти з панелі"}
          </button>
          {error && (
            <p role="alert" className="mt-2 px-1 text-xs leading-5 text-[#ffb2ad]">
              {error}
            </p>
          )}
        </div>
      </aside>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpenText,
  Info,
  MapPinned,
  ScrollText,
  Target,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { levelInfoForXp } from "@/lib/scoring";
import { useGame } from "@/lib/game-context";

export interface NavItem {
  href: string;
  label: string;
  icon: typeof MapPinned;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Target },
  { href: "/map", label: "Peta Eksplorasi", icon: MapPinned },
  { href: "/missions", label: "Daftar Misi", icon: BookOpenText },
  { href: "/results", label: "Hasil Permainan", icon: ScrollText },
  { href: "/achievements", label: "Pencapaian", icon: Award },
  { href: "/about", label: "Tentang", icon: Info },
];

interface AppSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function AppSidebar({ open, onClose }: AppSidebarProps) {
  const pathname = usePathname();
  const { profile, hydrated } = useGame();
  const level = levelInfoForXp(profile.xp);
  const completed = Object.keys(profile.results).length;

  return (
    <>
      {/* overlay mobile */}
      <div
        onClick={onClose}
        aria-hidden
        className={`fixed inset-0 z-40 bg-ink-deep/55 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[16.5rem] flex-col bg-ink-deep text-paper transition-transform duration-250 ease-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="rule-grid-dark absolute inset-0 pointer-events-none" aria-hidden />

        <div className="relative flex items-center justify-between gap-3 border-b border-white/12 px-5 py-5">
          <Link href="/dashboard" onClick={onClose} className="flex items-center gap-3 group">
            <span className="text-sea-light">
              <Logo size={30} />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[0.95rem] font-800 tracking-tight text-paper">
                GeoPharma
              </span>
              <span className="label-cap block text-[0.6rem] text-sea-light mt-1">Quest · v1.0</span>
            </span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Tutup menu"
            className="rounded-md p-2 text-paper/70 hover:bg-white/10 hover:text-paper lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="relative flex-1 overflow-y-auto px-3 py-4" aria-label="Navigasi utama">
          <p className="label-cap px-2 pb-3 text-[0.6rem] text-paper/40">Simpul navigasi</p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, i) => {
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors duration-150 ${
                      active
                        ? "bg-paper text-ink font-semibold"
                        : "text-paper/70 hover:bg-white/8 hover:text-paper"
                    }`}
                  >
                    <span
                      className={`label-cap text-[0.6rem] w-5 ${
                        active ? "text-stamp" : "text-paper/35"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon size={16} className={active ? "text-ink" : "text-sea-light"} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative border-t border-white/12 px-5 py-4">
          <p className="label-cap text-[0.6rem] text-paper/40">Progres tersimpan</p>
          <p className="mt-2 font-mono text-sm tnum text-paper">
            {hydrated ? `${completed}/5 misi` : "—/5 misi"}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full bg-sea-light transition-[width] duration-700 ease-out"
              style={{ width: `${(completed / 5) * 100}%` }}
            />
          </div>
          <p className="label-cap mt-3 text-[0.6rem] text-paper/45">
            {hydrated ? level.label : "Memuat…"}
          </p>
        </div>
      </aside>
    </>
  );
}

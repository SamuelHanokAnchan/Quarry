"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Home,
  LayoutTemplate,
  Menu,
  Plus,
  Search,
  X,
  type LucideIcon,
} from "lucide-react";
import Logo from "../Logo";
import UserMenu from "./UserMenu";

function SidebarLink({
  icon: Icon,
  label,
  active,
  soon,
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  soon?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={soon}
      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
        active
          ? "bg-white/[0.06] text-white"
          : "text-white/60 hover:bg-white/[0.04] hover:text-white"
      } ${soon ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <Icon size={16} className={active ? "text-accent" : ""} />
      <span className="flex-1 text-left">{label}</span>
      {soon && (
        <span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[10px] text-white/40">
          Soon
        </span>
      )}
    </button>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        className="fixed left-4 top-4 z-40 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-background/80 text-white backdrop-blur-md md:hidden"
      >
        <Menu size={18} />
      </button>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-full w-72 shrink-0 flex-col border-r border-white/5 bg-[#0a0f0d] transition-transform duration-300 md:relative md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4">
          <Link href="/">
            <Logo markHeight={26} textClassName="text-lg" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="text-white/50 md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-3">
          <Link
            href="/dashboard/new"
            className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
          >
            <Plus size={16} className="text-accent" />
            New Project
          </Link>
        </div>

        <div className="mt-4 px-3">
          <div className="relative">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
            />
            <input
              type="text"
              placeholder="Search projects"
              className="w-full rounded-lg border border-white/10 bg-white/[0.02] py-2 pl-8 pr-3 text-sm text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none"
            />
          </div>
        </div>

        <nav className="mt-5 flex flex-col gap-0.5 px-3">
          <SidebarLink icon={Home} label="Overview" active />
          <SidebarLink icon={LayoutTemplate} label="Templates" soon />
        </nav>

        <div className="scrollbar-hide mt-6 flex-1 overflow-y-auto px-3">
          <p className="px-2 text-xs font-semibold uppercase tracking-wider text-white/30">
            Projects
          </p>
          <div className="mt-3 flex flex-col items-center gap-2 rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
            <FolderKanban size={20} className="text-white/20" />
            <p className="text-xs text-white/35">Nothing here yet</p>
          </div>
        </div>

        <div className="border-t border-white/5 p-3">
          <UserMenu />
        </div>
      </aside>
    </>
  );
}

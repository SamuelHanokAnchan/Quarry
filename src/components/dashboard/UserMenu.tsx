"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronsUpDown, LogOut, Settings, User } from "lucide-react";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      {open && (
        <div className="absolute bottom-full left-0 mb-2 w-full rounded-xl border border-white/10 bg-[#0d1311] p-1.5 shadow-2xl">
          <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white">
            <Settings size={15} />
            Settings
          </button>
          <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white">
            <LogOut size={15} />
            Log out
          </button>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/[0.04]"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
          <User size={15} />
        </span>
        <span className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">Guest workspace</p>
          <p className="truncate text-xs text-white/40">Free plan</p>
        </span>
        <ChevronsUpDown size={14} className="shrink-0 text-white/30" />
      </button>
    </div>
  );
}

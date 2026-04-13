"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell, LayoutDashboard, UtensilsCrossed, BookOpen, User, LogIn, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/training", label: "Training", icon: Dumbbell },
  { href: "/meal-plan", label: "Meal Plan", icon: UtensilsCrossed },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/profile", label: "Profile", icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const navLabel = user ? user.displayName?.trim() || user.email?.split("@")[0] || "Member" : "";
  const visibleLinks = user ? links : links.filter((l) => l.href === "/dashboard");

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Dumbbell className="h-6 w-6 text-[var(--fit-deep)]" />
          <span className="text-[var(--fit-deep)]">Fit</span>
          <span className="text-[var(--fit-lilac)]">Fuel</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {visibleLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === href
                  ? "bg-[var(--fit-lilac)]/40 text-[var(--fit-deep)]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
          <div className="ml-3 flex items-center gap-2 border-l border-border pl-3">
            {user ? (
              <>
                <div className="flex max-w-[200px] items-center gap-2">
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
                    {user.avatarDataUrl ? (
                      <Image src={user.avatarDataUrl} alt="" fill className="object-cover" unoptimized />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-xs font-bold text-[var(--fit-deep)]">
                        {navLabel.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="truncate text-sm font-medium text-foreground">{navLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/signup"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--fit-deep)] hover:bg-[var(--fit-lilac)]/40"
                >
                  Sign Up
                </Link>
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 rounded-lg bg-[var(--fit-deep)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--fit-lilac)] hover:text-[var(--fit-deep)]"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {user ? (
            <span className="max-w-[100px] truncate text-xs font-medium">{navLabel}</span>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-[var(--fit-deep)] px-3 py-1.5 text-xs font-medium text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

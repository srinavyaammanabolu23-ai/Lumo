"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useAccount } from "@/modules/account/AccountProvider";
export function MainNavigation({ brand }: { brand: ReactNode }) {
  const path = usePathname();
  const account = useAccount();
  if (path.startsWith("/preview/") || path.startsWith("/app/"))
    return (
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
    );
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header ref-site-header">
        <Link
          href={account.status === "ready" ? "/app/dashboard" : "/"}
          className="wordmark"
          aria-label="LUMO home"
        >
          {brand}
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#features">Features</Link>
          <Link
            href={
              account.status === "ready"
                ? "/app/programming"
                : "/explore/programming-languages"
            }
          >
            Courses
          </Link>
          <Link href="/#about">About</Link>
          <Link
            className="ref-login"
            href={account.status === "ready" ? "/app/dashboard" : "/login"}
          >
            {account.status === "ready" ? "My dashboard" : "Login"}
          </Link>
          <Link className="button button-small" href="/register">
            Get Started
          </Link>
        </nav>
      </header>
    </>
  );
}

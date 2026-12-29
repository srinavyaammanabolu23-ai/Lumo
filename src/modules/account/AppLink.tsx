"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
export function accountHref(href: string) {
  return href.startsWith("/preview/")
    ? href.replace("/preview/", "/app/")
    : href;
}
export default function AppLink(props: ComponentProps<typeof NextLink>) {
  const path = usePathname();
  const href =
    !path.startsWith("/preview/") && typeof props.href === "string"
      ? accountHref(props.href)
      : props.href;
  return <NextLink {...props} href={href} />;
}

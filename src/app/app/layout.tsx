import type { ReactNode } from "react";
import { AccountGate } from "@/modules/account/AccountGate";
export default function Layout({ children }: { children: ReactNode }) {
  return <AccountGate>{children}</AccountGate>;
}

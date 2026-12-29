import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { parseEnvironment } from "@/lib/env/config";
import { PlannerNotifications } from "@/modules/workspace/Planner";
export default function Layout({ children }: { children: ReactNode }) {
  if (parseEnvironment(process.env).name === "production") notFound();
  return (
    <>
      <PlannerNotifications />
      {children}
    </>
  );
}

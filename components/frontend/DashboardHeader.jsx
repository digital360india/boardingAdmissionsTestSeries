"use client";
import React, { useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut, GraduationCap, Presentation } from "lucide-react";
import { UserContext } from "@/providers/userProvider";

// Replace with real data later
const name = "spam";
const reminderCount = 0;
const showSwitch = true;

const outline = "flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent";
const tab = "flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition";

export default function DashboardHeader() {
  const { handleLogout } = useContext(UserContext);
  const isTeacher = usePathname().startsWith("/teacher");
  const active = "bg-primary text-primary-foreground shadow-sm";
  const inactive = "text-primary hover:bg-accent";

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="mb-1 inline-block rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-primary">
            {isTeacher ? "TEACHER DASHBOARD" : "STUDENT DASHBOARD"}
          </span>
          <h1 className="text-2xl font-semibold text-primary md:text-3xl">Welcome back, {name}</h1>
          <p className="text-sm text-muted-foreground">Ace Entrance Exam · Doon School batch 2027</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {reminderCount > 0 && (
            <Link href="/dashboard/fees" className={outline}>
              <Bell className="h-4 w-4" />
              {reminderCount === 1 ? "Fee reminder" : `${reminderCount} fee reminders`}
            </Link>
          )}
          <button type="button" className={outline} onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </header>

      {showSwitch && (
        <section className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white p-3 shadow-sm">
          <div className="px-1">
            <p className="text-sm font-semibold text-primary">Dashboard view</p>
            <p className="text-xs text-muted-foreground">Switch views to review both dashboards. Your account permissions stay the same.</p>
          </div>
          <nav aria-label="Switch dashboard" className="grid w-full grid-cols-2 gap-1 rounded-xl bg-muted p-1 sm:w-auto">
            <Link href="/dashboard" aria-current={!isTeacher ? "page" : undefined} className={`${tab} ${!isTeacher ? active : inactive}`}>
              <GraduationCap className="h-4 w-4 shrink-0" />
              Student dashboard
            </Link>
            <Link href="/teacher" aria-current={isTeacher ? "page" : undefined} className={`${tab} ${isTeacher ? active : inactive}`}>
              <Presentation className="h-4 w-4 shrink-0" />
              Teacher dashboard
            </Link>
          </nav>
        </section>
      )}
    </>
  );
}
'use client';
import Logo from '@/components/logo';
import UserNav from '@/components/dashboard/user-nav';
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6">
        <div className="flex items-center gap-6">
          <Logo />
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/dashboard"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard/explore"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Explore
          </Link>
          <Link
            href="/dashboard/projects"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Projects
          </Link>
          <Link
            href="/dashboard/teams"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Teams
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <UserNav />
        </div>
      </header>
      <main className="flex-1 p-6 lg:p-8 bg-background overflow-auto">
        {children}
      </main>
    </div>
  );
}

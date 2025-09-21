'use client';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import Logo from '@/components/logo';
import UserNav from '@/components/dashboard/user-nav';
import { NavLinks } from '@/components/dashboard/nav-links';
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6">
          <div className="flex items-center gap-6">
            <Logo />
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link
                href="/dashboard"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Dashboard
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
              <Link
                href="/dashboard/portfolio"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Portfolio
              </Link>
              <Link
                href="/dashboard/settings"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Settings
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
             <div className="md:hidden">
              <SidebarTrigger />
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="#">Log In</Link>
              </Button>
              <Button asChild>
                <Link href="/onboarding">Get Started</Link>
              </Button>
            </div>
            <UserNav />
          </div>
        </header>
        <div className="flex-1 flex">
          <Sidebar
            variant="sidebar"
            collapsible="icon"
            className="bg-sidebar text-sidebar-foreground border-r border-sidebar-border"
          >
            <SidebarHeader className="md:hidden">
              <Logo />
            </SidebarHeader>
            <SidebarContent className="p-2">
              <NavLinks />
            </SidebarContent>
            <SidebarFooter>
              {/* Sidebar footer content can go here if needed */}
            </SidebarFooter>
          </Sidebar>

          <main className="flex-1 p-6 lg:p-8 bg-background overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

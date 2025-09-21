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
      <div className="min-h-screen flex">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="bg-sidebar text-sidebar-foreground border-r border-sidebar-border"
        >
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent className="p-2">
            <NavLinks />
          </SidebarContent>
          <SidebarFooter>
            <UserNav />
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6">
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
            <div className="hidden md:block">{/* Placeholder */}</div>
            <div className="flex items-center gap-4 ml-auto">
              <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <Link
                  href="#"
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
                <Link
                  href="/dashboard/portfolio"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Profile
                </Link>
              </nav>
              <div className="flex items-center gap-4">
                <Button variant="ghost" asChild>
                  <Link href="#">Log In</Link>
                </Button>
                <Button asChild>
                  <Link href="/onboarding">Get Started</Link>
                </Button>
              </div>
            </div>
          </header>
          <main className="flex-1 p-6 lg:p-8 bg-background">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Github, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-accent-foreground"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-xl font-bold text-foreground">CodeForge</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1 text-muted-foreground hover:text-foreground">
                Product <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem>Repositories</DropdownMenuItem>
              <DropdownMenuItem>GPU Compute</DropdownMenuItem>
              <DropdownMenuItem>Model Hub</DropdownMenuItem>
              <DropdownMenuItem>Spaces</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="#pricing">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Pricing
            </Button>
          </Link>

          <Link href="#docs">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Docs
            </Button>
          </Link>

          <Link href="#community">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Community
            </Button>
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
            <Github className="h-4 w-4" />
            GitHub
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Sign in
          </Button>
          <Button size="sm" className="bg-foreground text-background hover:bg-foreground/90">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="text-foreground md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            <Link href="#product" className="rounded-md px-3 py-2 text-foreground hover:bg-secondary">
              Product
            </Link>
            <Link href="#pricing" className="rounded-md px-3 py-2 text-foreground hover:bg-secondary">
              Pricing
            </Link>
            <Link href="#docs" className="rounded-md px-3 py-2 text-foreground hover:bg-secondary">
              Docs
            </Link>
            <Link href="#community" className="rounded-md px-3 py-2 text-foreground hover:bg-secondary">
              Community
            </Link>
            <div className="mt-4 flex flex-col gap-2">
              <Button variant="outline" className="w-full">Sign in</Button>
              <Button className="w-full bg-foreground text-background">Get Started</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

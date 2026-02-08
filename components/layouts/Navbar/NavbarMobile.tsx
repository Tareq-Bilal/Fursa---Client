"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface NavLink {
  href: string;
  label: string;
}

interface NavbarMobileProps {
  navItems: NavLink[];
}

export default function NavbarMobile({ navItems }: NavbarMobileProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="ghost" size="icon">
          <svg
            className="h-6 w-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-75 sm:w-100">
        <div className="flex flex-col gap-4 mt-8">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-4 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-4 border-t px-2">
            <Button variant="outline" asChild className="w-full h-11 px-6">
              <Link href="/signin">Sign In</Link>
            </Button>
            <Button
              variant="default"
              className="cursor-pointer w-full h-11 px-6"
            >
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

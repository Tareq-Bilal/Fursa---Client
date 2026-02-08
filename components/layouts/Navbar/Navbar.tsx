"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import NavbarMobile from "./NavbarMobile";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/sections", label: "Sections" },
  { href: "/services", label: "Services" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-3 md:px-12 lg:px-16">
        <div className="flex justify-between w-full md:w-auto">
          <NavbarMobile navItems={navItems} />
          <NavLogo />
        </div>

        <div className="hidden md:flex items-center gap-3">
          <NavLinks items={navItems} />
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/signin">Sign In</Link>
          </Button>
          <Button variant="default" className="cursor-pointer">
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

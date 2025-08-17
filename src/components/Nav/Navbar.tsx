"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "../Logo";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50  px-4 sm:px-6 md:px-20 lg:px-40">
      <div className="flex items-center justify-between h-16">
        {/* Logo */}
        <div>
          <Link
            href="/"
            className="text-xl font-bold text-primary tracking-wide"
          >
            <Logo />
          </Link>
        </div>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center space-x-8 font-heading font-regular">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link
            href="/services"
            className="hover:text-primary transition-colors"
          >
            Services
          </Link>
          <Link href="/about" className="hover:text-primary transition-colors">
            About Us
          </Link>
        </div>

        {/* CTA - Desktop */}
        <div className="hidden md:block font-heading">
          <Link
            href="/contact"
            className="px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
          >
            Contact Us
          </Link>
        </div>

        {/* Hamburger - Mobile */}
        <div className="md:hidden flex justify-between w-full">
          <div></div> {/* empty div to push hamburger to right */}
          <button
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 border-t border-border px-6 py-4 space-y-4">
          <Link href="/" className="block hover:text-primary transition-colors">
            Home
          </Link>
          <Link
            href="/services"
            className="block hover:text-primary transition-colors"
          >
            Services
          </Link>
          <Link
            href="/about"
            className="block hover:text-primary transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="block px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}

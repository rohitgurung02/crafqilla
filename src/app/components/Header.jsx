"use client";

import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "How it works", href: "#" },
    { label: "Shop", href: "#" },
    { label: "Inspiration", href: "#" },
    { label: "About us", href: "#" },
  ];

  return (
  <header className="flex items-center justify-between px-8 py-5  bg-white">
  <div className="text-xl font-semibold tracking-tight">Craftquila</div>
  <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
    {navLinks.map(link => (
      <a key={link.label} href={link.href} className="hover:text-indigo-600">
        {link.label}
      </a>
    ))}
    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-medium transition">
      Create my bottle
    </button>
    <a href="#" className="text-sm">Sign In</a>
    <ShoppingCart className="w-5 h-5" />
  </nav>
</header>

  );
}

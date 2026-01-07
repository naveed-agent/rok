'use client'

import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-black px-4 sm:px-10 py-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LOGO */}
        <h1 className="text-white font-bold text-lg">
          AI ONE
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-slate-300 text-sm font-medium">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <Link href="/Login" className="hover:text-white transition">Login</Link>
          <Link href="/Register" className="hover:text-white transition">Register</Link>
          <Link href="/Forgot-password" className="hover:text-white transition">Forgot-password</Link>
          <Link href="/documentation" className="hover:text-white transition">Documentation</Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl focus:outline-none"
        >
          ☰
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden mt-4 bg-black border-t border-gray-700">
          <div className="flex flex-col gap-4 px-4 py-6 text-slate-300 text-sm font-medium">
            <Link onClick={() => setOpen(false)} href="/" className="hover:text-white">Home</Link>
            <Link onClick={() => setOpen(false)} href="/Login" className="hover:text-white">Login</Link>
            <Link onClick={() => setOpen(false)} href="/Register" className="hover:text-white">Register</Link>
            <Link onClick={() => setOpen(false)} href="/Forgot-password" className="hover:text-white">Forgot-password</Link>
            <Link onClick={() => setOpen(false)} href="/documentation" className="hover:text-white">Documentation</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

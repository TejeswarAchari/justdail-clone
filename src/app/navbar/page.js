import React from "react";
import Image from "next/image";
import Link from "next/link";


const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/justDail-image.svg"
            alt="Justdial"
            width={110}
            height={32}
            priority
          />
        </Link>

        {/* Right: Nav items */}
        <nav className="flex items-center gap-6 text-sm text-gray-700">
          <select
            className="text-sm text-gray-700 bg-transparent border-none outline-none cursor-pointer hover:text-black"
            defaultValue="EN"
          >
            <option value="EN">EN</option>
            <option value="HI">हिंदी</option>
          </select>

          <Link href="/investors" className="hover:text-black">
            Investor Relations
          </Link>

          <Link
            href="/leads"
            className="hover:text-black flex items-center gap-1"
          >
            Leads
          </Link>

          <Link
            href="/business"
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 text-blue-700 font-medium hover:bg-blue-100"
          >
            <span>💼</span>
            My Business
          </Link>

      <Link href="/notifications" > <button className="relative cursor-pointer hover:text-black">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          </button> </Link>

        <Link href="/profile">  <Image
            src="/avatar.png"
            alt="Profile"
            width={32}
            height={32}
            className="rounded-full cursor-pointer"
          /> </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

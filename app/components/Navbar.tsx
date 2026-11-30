
"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Consulting", href: "/consulting" },
  { label: "Product Development", href: "/product-development" },
  { label: "Digital Solutions", href: "/digital-solutions" },
  { label: "Marketing & Growth", href: "/marketing-growth" },
  { label: "Products", href: "/products" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

const automationLinks = [
  {
    label: "Industrial Automation",
    description: "Smart industrial systems & manufacturing",
    href: "/industrial-automation",
  },
  {
    label: "Aquaculture Automation",
    description: "Smart fish farming & monitoring solutions",
    href: "/aquaculture-automation",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [automationOpen, setAutomationOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2"
          onClick={() => {
            setMenuOpen(false);
            setAutomationOpen(false);
          }}
        >
          <span className="text-[29px] font-extrabold tracking-[-1.8px] text-[#101828]">
            DELL<span className="text-[#1769FF]">VE</span>
          </span>

          <span className="hidden border-l border-gray-300 pl-3 text-[9px] font-semibold uppercase leading-[1.5] tracking-[1.5px] text-gray-500 sm:block">
            Business
            <br />
            Innovation
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 xl:flex">

          {navLinks.slice(0, 6).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#344054] transition-colors duration-200 hover:text-[#1769FF]"
            >
              {item.label}
            </Link>
          ))}

          {/* Automation Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 whitespace-nowrap text-[13px] font-medium text-[#344054] transition-colors hover:text-[#1769FF]"
            >
              Automation
              <svg
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </button>

            <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-3 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-2xl shadow-slate-900/10">
                {automationLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl p-4 transition hover:bg-blue-50"
                  >
                    <span className="block text-sm font-bold text-[#101828]">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-gray-500">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.slice(6).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#344054] transition-colors duration-200 hover:text-[#1769FF]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-md bg-[#1769FF] px-5 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0755E8] hover:shadow-lg hover:shadow-blue-500/20 xl:inline-flex"
        >
          Let's Talk
          <span aria-hidden="true">↗</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 text-2xl text-[#101828] transition hover:border-[#1769FF] hover:text-[#1769FF] xl:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 xl:hidden ${
          menuOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] flex-col px-5 py-4 sm:px-8">

          {navLinks.slice(0, 6).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-gray-100 py-3.5 text-[14px] font-medium text-[#344054] transition-colors hover:text-[#1769FF]"
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile Automation Dropdown */}
          <div className="border-b border-gray-100">
            <button
              type="button"
              onClick={() => setAutomationOpen(!automationOpen)}
              aria-expanded={automationOpen}
              className="flex w-full items-center justify-between py-3.5 text-left text-[14px] font-medium text-[#344054] transition hover:text-[#1769FF]"
            >
              Automation

              <svg
                className={`h-4 w-4 transition-transform duration-200 ${
                  automationOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                automationOpen
                  ? "max-h-60 pb-3 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {automationLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMenuOpen(false);
                    setAutomationOpen(false);
                  }}
                  className="ml-3 block rounded-lg px-4 py-3 transition hover:bg-blue-50"
                >
                  <span className="block text-sm font-semibold text-[#344054]">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">
                    {item.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(6).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-gray-100 py-3.5 text-[14px] font-medium text-[#344054] transition-colors hover:text-[#1769FF]"
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile CTA */}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-md bg-[#1769FF] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0755E8]"
          >
            Let's Talk
            <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

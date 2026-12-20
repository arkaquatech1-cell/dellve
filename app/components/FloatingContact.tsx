
"use client";

import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-5 z-[9999] flex flex-col gap-3">

      {/* WhatsApp */}
      <a
        href="https://wa.me/917799319555"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110"
      >
        <FaWhatsapp size={32} />
      </a>

      {/* Call */}
      <a
        href="tel:+917799319555"
        aria-label="Call"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1769FF] text-white shadow-xl transition-transform duration-300 hover:scale-110"
      >
        <FiPhone size={26} />
      </a>

    </div>
  );
}

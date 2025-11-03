import React from 'react';
import { FaEnvelope, FaLinkedin, FaTelegram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 text-center relative">
   
      <div className="absolute top-0 left-0 w-full h-1 bg-amber-600"></div>

      
      <div className="flex justify-center gap-10 mb-6">
        <a
          href="mailto:lydiakebede546@gmail.com"

          aria-label="Send email"
          className="flex items-center gap-2 hover:text-amber-400 transition transform hover:scale-105"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaEnvelope size={22} />
          <span className="hidden sm:inline">Email</span>
        </a>

        <a
          href="https://www.linkedin.com/in/lydia-kebede-mare-5700a5370/"
          aria-label="LinkedIn Profile"
          className="flex items-center gap-2 hover:text-amber-400 transition transform hover:scale-105"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin size={22} />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>

        <a
          href="https://t.me/Lydia_kebede"

          aria-label="Telegram Profile"
          className="flex items-center gap-2 hover:text-amber-400 transition transform hover:scale-105"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTelegram size={22} />
          <span className="hidden sm:inline">Telegram</span>
        </a>
      </div>

      <p className="text-gray-400">
        © {new Date().getFullYear()} <span className="text-amber-400 font-semibold">My Portfolio</span>. All rights reserved.
      </p>
      <p className="mt-2 text-sm text-gray-500">
        Designed & Developed by <span className="text-amber-300 font-medium">Lydia Kebede Mare</span>.
      </p>
    </footer>
  );
}

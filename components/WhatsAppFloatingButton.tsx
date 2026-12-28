'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

export default function WhatsAppFloatingButton() {
  return (
    <aside
      dir="ltr"
      aria-label="WhatsApp chat"
      className="fixed bottom-20 md:bottom-6 z-40 right-4 sm:right-6"
    >
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white shadow-xl shadow-green-900/25 hover:scale-105 active:scale-95 transition-all p-3.5 border-2 border-white"
      >
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
        <MessageSquare className="w-7 h-7 fill-white text-green-950" />
      </a>
    </aside>
  );
}

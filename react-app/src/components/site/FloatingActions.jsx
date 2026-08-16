import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { GYM_DATA } from '../../data/content';

export const FloatingActions = () => {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-2.5 items-end pointer-events-auto">
      {/* PHONE CALL BUTTON */}
      <a
        href={GYM_DATA.phoneHref}
        aria-label="Direct Phone Call"
        className="w-11 h-11 rounded-full bg-accent hover:bg-accent-hover text-white flex items-center justify-center shadow-[0_6px_20px_rgba(255,59,48,0.5)] transition-transform hover:scale-110 active:scale-95"
      >
        <Phone size={19} className="fill-white" />
      </a>

      {/* WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${GYM_DATA.whatsappNumber}?text=Hi%20The%20Fitness%20World%2C%20I%20want%20to%20inquire%20about%20gym%20membership.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(37,211,102,0.5)] transition-transform hover:scale-110 active:scale-95"
      >
        <MessageSquare size={22} className="fill-white" />
      </a>
    </div>
  );
};

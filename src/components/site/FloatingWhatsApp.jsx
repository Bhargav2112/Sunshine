import React from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "./siteData";

export default function FloatingWhatsApp() {
  return (
    <a href={whatsappLink} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_18px_45px_rgba(19,73,42,0.35)] transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" aria-label="WhatsApp Support">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
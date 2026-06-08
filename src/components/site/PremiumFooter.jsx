import React from "react";
import { Instagram, Leaf, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { whatsappLink } from "./siteData";

export default function PremiumFooter() {
  const quickLinks = [
    { label: "હોમ", href: "#home" },
    { label: "ડૉક્ટર", href: "#doctor" },
    { label: "સારવાર", href: "#treatments" },
    { label: "પ્રક્રિયા", href: "#process" },
    { label: "બુકિંગ", href: "#booking" }
  ];
  const treatments = ["વજન ઘટાડવું", "ડાયાબિટીસ", "PCOD / PCOS", "સાંધાનો દુખાવો", "સ્ટ્રેસ"];
  const socials = [
    { icon: Instagram, href: "https://www.instagram.com/_sunshine_ayurveda_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
    { icon: MapPin, href: "https://maps.app.goo.gl/fc5gamZ3F5khisSK9", label: "Find Us On Map" },
    { icon: Youtube, href: "https://youtube.com/@sunshineayurveda1?si=8rgJo6L9CnZ8iiv8", label: "YouTube" }
  ];

  return (
    <footer className="bg-primary px-4 pt-16 text-primary-foreground md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary"><Leaf className="h-6 w-6" /></span>
            <span className="font-heading text-2xl">Sunshine Ayurveda</span>
          </div>
          <p className="mt-5 text-lg leading-8 text-primary-foreground/70">પ્રાકૃતિક ઉપચાર, વિશ્વાસભર્યું માર્ગદર્શન અને વ્યક્તિગત આયુર્વેદિક કાળજી માટે Sunshine Ayurveda.</p>
        </div>
        <div>
          <h3 className="font-heading text-2xl text-accent">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {quickLinks.map((link) => <a key={link.href} href={link.href} className="text-primary-foreground/75 hover:text-accent">{link.label}</a>)}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-2xl text-accent">Treatments</h3>
          <div className="mt-5 grid gap-3">
            {treatments.map((item) => <a key={item} href="#treatments" className="text-primary-foreground/75 hover:text-accent">{item}</a>)}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-2xl text-accent">Contact</h3>
          <div className="mt-5 space-y-4 text-primary-foreground/75">
            <p className="flex gap-3"><Phone className="h-5 w-5 text-accent shrink-0" /> +91 94296 21753</p>
            <p className="flex gap-3"><Mail className="h-5 w-5 text-accent shrink-0" /> sunshineorganik@gmail.com</p>
            <a href="https://maps.app.goo.gl/fc5gamZ3F5khisSK9" target="_blank" rel="noreferrer" className="flex gap-3 hover:text-accent transition-colors group">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span>22, First Floor, Matrushri Building, Serena Villa, Jamnaba Bhavan to Atulay Road, Valak Patiya, Surat</span>
            </a>
          </div>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 font-bold text-primary"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
          <div className="mt-6 flex gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <div key={social.label} className="relative group/social">
                  <a href={social.href} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-accent hover:bg-accent hover:text-primary transition-all duration-200" aria-label={social.label}>
                    <Icon className="h-5 w-5" />
                  </a>
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white/20 backdrop-blur-md px-2.5 py-1 text-xs text-primary-foreground opacity-0 group-hover/social:opacity-100 transition-opacity pointer-events-none">
                    {social.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 py-6 text-sm text-primary-foreground/65 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Sunshine Ayurveda. All Rights Reserved.</p>
        <p>Designed with Trust & Care</p>
      </div>
    </footer>
  );
}
"use client";

const footerLinks = [
  {
    title: "Menú",
    links: [
      { label: "Sandwiches", href: "#menu" },
      { label: "Boneless", href: "#menu" },
      { label: "Fries Panink", href: "#menu" },
      { label: "Entradas", href: "#menu" },
      { label: "Bebidas", href: "#menu" },
    ],
  },
  {
    title: "Marca",
    links: [
      { label: "Historia", href: "#historia" },
      { label: "Destacados", href: "#destacados" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "Ubicación", href: "#ubicacion" },
      { label: "WhatsApp", href: "https://wa.me/573209639322", external: true },
      { label: "Instagram", href: "https://instagram.com/panikofood", external: true },
      { label: "TikTok", href: "https://tiktok.com/@panikosyb", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[#1E1A24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <img src="/images/logo.jpeg" alt="Paniko" className="h-8 w-auto rounded" />
            <p className="text-white/20 text-sm leading-relaxed">
              Sabores que no encuentras en otro lado.
              <br />
              Bogotá, Colombia.
            </p>
            <div className="flex gap-2.5">
              <a href="https://instagram.com/panikofood" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#151218] border border-[#1E1A24] rounded-lg flex items-center justify-center text-white/25 hover:text-paniko hover:border-paniko/25 transition-all duration-200" aria-label="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" /></svg>
              </a>
              <a href="https://tiktok.com/@panikosyb" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#151218] border border-[#1E1A24] rounded-lg flex items-center justify-center text-white/25 hover:text-paniko hover:border-paniko/25 transition-all duration-200" aria-label="TikTok">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.43v-7.15a8.16 8.16 0 005.58 2.2V11.2a4.85 4.85 0 01-3.58-1.42V6.69h3.58z" /></svg>
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="font-display text-[10px] text-white/40 tracking-[0.2em] uppercase">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target={(link as { external?: boolean }).external ? "_blank" : undefined} rel={(link as { external?: boolean }).external ? "noopener noreferrer" : undefined} className="text-white/20 hover:text-white/70 text-sm transition-colors duration-200">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#1E1A24] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/10 text-[11px]">© {new Date().getFullYear()} Paniko Sandwich & Boneless</p>
          <p className="text-white/10 text-[11px]">Hecho con sabor en Bogotá</p>
        </div>
      </div>
    </footer>
  );
}

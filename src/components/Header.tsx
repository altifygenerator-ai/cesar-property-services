export default function Header() {
  return (
<header className="absolute top-0 left-0 z-50 w-full">
  <div className="container flex items-center justify-between py-6">
    
    {/* LEFT: LOGO */}
    <div className="leading-tight">
      <p className="text-xl font-black tracking-tight text-[var(--cream)]">
        Cesar Aguirre
      </p>
      <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.28em] text-[var(--moss)]">
        Evergreen Solutions
      </p>
    </div>

    {/* RIGHT: NAV */}
    <div className="flex items-center gap-6">
      <a
        href="#services"
        className="hidden md:block text-sm font-semibold text-[var(--cream)] hover:text-[var(--gold)]"
      >
        Services
      </a>

      <a href="tel:15017621842" className="btn-primary">
        Call Now
      </a>
    </div>

  </div>
</header>
  );
}
import Link from "next/link";

function LogoSvg() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" style={{ width: 40, height: 40 }}>
      <rect x="12" y="23" width="18" height="65" rx="9" fill="#4563ef" />
      <rect x="64" y="23" width="18" height="65" rx="9" fill="#4563ef" />
      <path d="M21 32 73 79" fill="none" stroke="#23c8df" strokeWidth="18" strokeLinecap="round" />
      <circle cx="73" cy="12" r="5.562" fill="#ff8058" />
    </svg>
  );
}

export function NewDesignHeader() {
  return (
    <header className="site-nav-new">
      <div className="wrap">
        <Link className="nd-brand" href="/" aria-label="NPImark Provider Data home">
          <LogoSvg /><span>NPImark<small>Provider Data</small></span>
        </Link>
        <nav className="top-menu" aria-label="Primary">
          <Link href="/search">Search</Link>
          <Link href="/directory">Directory</Link>
          <Link href="/tour">Tour</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/docs/api">API</Link>
        </nav>
        <div className="nav-actions">
          <Link className="icon-btn" href="/search" aria-label="Search"><i className="ph ph-magnifying-glass" /></Link>
          <Link className="btn-solid" href="/#cta">Get Started <i className="ph ph-arrow-right" /></Link>
        </div>
      </div>
    </header>
  );
}

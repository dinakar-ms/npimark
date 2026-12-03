import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { siteUrl, socialCard } from "@/lib/site";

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

export const metadata: Metadata = {
  title: "Report a problem with a listing — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/report-a-problem" },
  openGraph: socialCard(
    "/report-a-problem",
    "Report a problem with a listing — NPImark Provider Data",
    "If a phone number, specialty, practice address or employer on one of our listings is wrong, tell us here.",
  ),
};

export default function ReportAProblemPage() {
  return (
    <>
      <main className="nd-report nd-home">
        <div className="hero2 rp-top">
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

          <section className="rp-hero">
            <div className="wrap">
              <div className="rp-banner">
                <span className="rp-dots" aria-hidden="true" />
                <div className="rp-copy">
                  <div className="sp-kicker">Corrections</div>
                  <h1>Report a problem with a listing</h1>
                  <p className="rp-sub">If a phone number, specialty, practice address or employer on one of our listings is wrong, tell us here. A person reads every report, and nothing on a listing changes until they do.</p>
                  <p className="rp-sub-s">If you would rather your details were not listed at all, use <Link href="/remove-my-information">Remove my information</Link> instead &#8211; a correction fixes a field, that takes the whole record out.</p>
                </div>
                <div className="rp-art" aria-hidden="true">
                  <div className="rp-card">
                    <div className="rp-card-h"><span className="rp-av"><i className="ph-fill ph-user" /></span><div><b>Provider listing</b><em>Last confirmed · field by field</em></div></div>
                    <div className="rp-f"><i className="ph ph-stethoscope" /><span>Specialty</span><b className="ok"><i className="ph-bold ph-check" /></b></div>
                    <div className="rp-f bad"><i className="ph ph-phone" /><span>Phone number</span><b className="flag"><i className="ph-fill ph-flag" />Wrong</b></div>
                    <div className="rp-f"><i className="ph ph-map-pin" /><span>Practice address</span><b className="ok"><i className="ph-bold ph-check" /></b></div>
                    <div className="rp-f"><i className="ph ph-buildings" /><span>Employer</span><b className="ok"><i className="ph-bold ph-check" /></b></div>
                    <div className="rp-link"><i className="ph ph-flag" />Report a problem</div>
                  </div>
                  <div className="rp-review"><span className="rp-review-ic"><i className="ph-fill ph-user-focus" /></span><span><b>Read by a person</b><em>before anything changes</em></span></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="rp-sec">
          <div className="wrap rp-layout">
            <div className="rp-main">
              <div className="rp-start">
                <div className="rp-start-h">
                  <span className="rp-start-ic"><i className="ph-duotone ph-map-trifold" /></span>
                  <p><b>Start from the listing.</b> This form needs to know which listing you mean, and the &ldquo;Report a problem&rdquo; link on the listing carries that for you. Find it from <Link href="/search">search</Link> or the <Link href="/directory">directory</Link>.</p>
                </div>
                <ol className="rp-path" aria-hidden="true">
                  <li><span><i className="ph-bold ph-magnifying-glass" /></span><b>Find the listing</b></li>
                  <li><span><i className="ph-bold ph-cursor-click" /></span><b>Open &ldquo;Report a problem&rdquo;</b></li>
                  <li><span><i className="ph-bold ph-pencil-simple-line" /></span><b>Tell us what is wrong</b></li>
                </ol>
                <div className="rp-btns">
                  <Link className="rp-btn solid" href="/search"><i className="ph ph-magnifying-glass" />Search</Link>
                  <Link className="rp-btn line" href="/directory"><i className="ph ph-list-magnifying-glass" />Directory</Link>
                </div>
              </div>
              <div className="rp-vs">
                <article className="rp-vs-c"><span className="rp-vs-ic"><i className="ph-duotone ph-wrench" /></span><h3>Report a problem</h3><p>A correction fixes a field.</p></article>
                <span className="rp-vs-or" aria-hidden="true">or</span>
                <Link className="rp-vs-c alt" href="/remove-my-information"><span className="rp-vs-ic"><i className="ph-duotone ph-user-circle-minus" /></span><h3>Remove my information</h3><p>That takes the whole record out.</p><i className="ph ph-arrow-up-right rp-vs-go" /></Link>
              </div>
            </div>
            <aside className="rp-next">
              <h2>What happens next</h2>
              <ol>
                <li><span className="rp-n"><i className="ph-bold ph-tray" /></span><p>Your report goes into a queue a person works through. Nothing a form says can change a listing on its own &#8211; that would let anybody edit anybody&#8217;s record.</p></li>
                <li><span className="rp-n"><i className="ph-bold ph-eye-slash" /></span><p>If we agree, the detail you told us about stops being shown, revealed or included in anything we hand to a customer, and the listing is queued to be looked at again the next time we refresh it.</p></li>
                <li><span className="rp-n"><i className="ph-bold ph-bank" /></span><p>We do not overwrite what the public registries publish about you. Where a listing disagrees with us, the registry is still the registry &#8211; what changes is what we will hand out.</p></li>
                <li><span className="rp-n"><i className="ph-bold ph-envelope-simple-open" /></span><p>If you gave an email address and confirmed it, we write and tell you what we decided. We will not tell you anything else about the listing.</p></li>
              </ol>
              <p className="rp-note"><i className="ph-duotone ph-info" /><span>To have your details taken out altogether, use <Link href="/remove-my-information">Remove my information</Link>, or write to <a href="mailto:privacy@npimark.com">privacy@npimark.com</a>.</span></p>
            </aside>
          </div>
        </section>
      </main>

      <section className="nd-home next-step" id="cta" aria-labelledby="next-title">
        <div className="wrap">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="cta-rule" aria-hidden="true" />
              <span className="cta-eyebrow">Your next step</span>
              <h2 id="next-title">Start with the providers you need to reach.</h2>
              <p>Explore the public records, check your target segment, then choose the account or API access that fits your workflow.</p>
              <div className="cta-actions">
                <Link className="btn-solid btn-green" href="/search">Find providers <i className="ph ph-arrow-up-right" /></Link>
                <Link className="cta-outline" href="/contact">Discuss your use case</Link>
              </div>
              <Link className="cta-ghost" href="/docs/api">Building an integration? Explore the API →</Link>
            </div>
            <svg className="cta-art" viewBox="0 0 320 220" aria-hidden="true">
              <defs>
                <linearGradient id="crossG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b8cff" stopOpacity=".55" /><stop offset="1" stopColor="#23c8df" stopOpacity=".18" /></linearGradient>
                <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              </defs>
              <path d="M120 20h80a8 8 0 0 1 8 8v52h52a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8h-52v52a8 8 0 0 1-8 8h-80a8 8 0 0 1-8-8v-52H60a8 8 0 0 1-8-8V88a8 8 0 0 1 8-8h52V28a8 8 0 0 1 8-8z" fill="url(#crossG)" stroke="#8fe6f3" strokeOpacity=".5" />
              <path className="ecg" d="M10 112h110l12-26 16 58 16-90 16 74 10-16h120" fill="none" stroke="#5be08a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
            </svg>
          </div>
        </div>
      </section>

      <DarkFooter />

      <NewDesignScripts />
      <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
    </>
  );
}

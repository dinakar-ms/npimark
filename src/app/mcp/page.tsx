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
  title: "NPIMARK for AI assistants (MCP) — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/mcp" },
  openGraph: socialCard(
    "/mcp",
    "NPIMARK for AI assistants (MCP) — NPImark Provider Data",
    "Bring provider research into your assistant.",
  ),
};

export default function McpPage() {
  return (
    <>
      <main className="nd-mcp nd-home">
        <div className="hero2 idn-top">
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

          <section className="idn-hero">
            <div className="wrap">
              <div className="idn-banner mc-banner">
                <span className="idn-grid" aria-hidden="true" />
                <div className="idn-copy">
                  <div className="sp-kicker">NPIMARK for AI assistants</div>
                  <h1>Bring provider research <span className="sp-hl">into your assistant.</span></h1>
                  <p className="sp-sub">Model Context Protocol connects AI applications to external tools and data. The NPIMARK integration is designed to let your assistant query provider information through your account instead of relying on an answer from memory.</p>
                  <div className="idn-btns">
                    <Link className="idn-btn solid" href="/mcp">Discuss MCP access</Link>
                    <Link className="idn-btn ghost" href="/docs/api">Read the API reference</Link>
                  </div>
                </div>
                <div className="mc-chat" aria-hidden="true">
                  <div className="mc-chat-bar"><span className="mc-av"><i className="ph-fill ph-sparkle" /></span><b>Your assistant</b><span className="mc-conn"><i />NPIMARK connected</span></div>
                  <div className="mc-msg me">Cardiologists in Boston with a work email on file?</div>
                  <div className="mc-tool"><i className="ph-bold ph-plugs-connected" /><span>Calling <code>providers.read</code></span><em className="mc-spin" /></div>
                  <div className="mc-msg ai">
                    <span className="mc-res"><i className="ph-fill ph-check-circle" />Records returned from your account</span>
                    <span className="mc-bar b1" /><span className="mc-bar b2" /><span className="mc-bar b3" />
                    <span className="mc-meta">Filters · dates · usage shown</span>
                  </div>
                  <div className="mc-key"><i className="ph-fill ph-key" />Scoped key · read-only<span className="mc-lock"><i className="ph-fill ph-lock-simple" />reveal not granted</span></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="idn-steps-sec">
          <div className="wrap">
            <div className="mc-start">
              <div className="mc-start-h">
                <span className="mc-start-dot" />
                <h2>Where to start</h2>
                <p>MCP integration — contact us for setup and availability</p>
              </div>
              <ol className="mc-start-list">
                <li><span>1</span><p>Confirm availability and a supported client with our team.</p></li>
                <li><span>2</span><p>Create a limited-scope key in your account and configure it privately.</p></li>
                <li><span>3</span><p>Start with a small read-only query and inspect the result and usage.</p></li>
              </ol>
            </div>
            <ol className="idn-steps">
              <li><span className="idn-step-ic"><i className="ph-duotone ph-chat-circle-text" /><em>01</em></span><h3>Ask a focused question</h3><p>Find providers by specialty and location, inspect a known NPI, or explore health systems using supported tools.</p></li>
              <li><span className="idn-step-ic"><i className="ph-duotone ph-key" /><em>02</em></span><h3>Use scoped access</h3><p>The local integration uses an account API key. Your permissions and usage limits continue to apply.</p></li>
              <li><span className="idn-step-ic"><i className="ph-duotone ph-magnifying-glass-plus" /><em>03</em></span><h3>Review the evidence</h3><p>Check the returned records, filters and dates. An assistant&rsquo;s summary is not independent verification of the underlying data.</p></li>
            </ol>
          </div>
        </section>

        <section className="idn-sec">
          <div className="wrap mc-conn-wrap">
            <div className="mc-conn-left">
              <div className="sp-kicker">How the connection works</div>
              <h2>A deliberate connection to your account</h2>
              <div className="mc-flow" aria-hidden="true">
                <div className="mc-node"><i className="ph-fill ph-sparkle" /><span>Your assistant</span></div>
                <span className="mc-pipe" />
                <div className="mc-node"><i className="ph-fill ph-plugs-connected" /><span>Local MCP integration</span></div>
                <span className="mc-pipe" />
                <div className="mc-node key"><i className="ph-fill ph-key" /><span>Your scoped API key</span></div>
                <span className="mc-pipe" />
                <div className="mc-node end"><LogoSvg /><span>NPIMARK records</span></div>
              </div>
            </div>
            <ul className="mc-rows">
              <li><span className="mc-row-ic"><i className="ph-duotone ph-wrench" /></span><div><h3>Setup</h3><p>Confirm the supported client, package version and API origin with support. No hosted MCP endpoint is advertised on this page.</p></div></li>
              <li><span className="mc-row-ic"><i className="ph-duotone ph-magnifying-glass" /></span><div><h3>Provider research</h3><p>The integration source includes read-only research tools. Confirm the deployed tool list before relying on a workflow.</p></div></li>
              <li><span className="mc-row-ic"><i className="ph-duotone ph-lock-key" /></span><div><h3>Contact details</h3><p>Provider read access does not grant contact reveal access. Do not assume an assistant can bypass reveal permissions or metering.</p></div></li>
              <li><span className="mc-row-ic"><i className="ph-duotone ph-paper-plane-tilt" /></span><div><h3>External delivery</h3><p>CRM writes, email campaigns and exports require their own supported workflow and explicit authorization. Asking a question is not permission to send data.</p></div></li>
            </ul>
          </div>
        </section>

        <section className="idn-sec idn-faq-sec">
          <div className="wrap">
            <div className="idn-faq-card">
              <div className="idn-faq-head"><span className="idn-faq-ic"><i className="ph-duotone ph-chats-circle" /></span><h2>Before you get started</h2></div>
              <div className="idn-faq">
                <details><summary><span>Is MCP the same as the REST API?</span><i className="ph ph-plus" /></summary><p>No. MCP is a protocol that lets an AI application call external tools. The NPIMARK integration uses an account API key underneath, so the same permissions, scopes and usage limits apply, but the REST API is what your own code calls directly.</p></details>
                <details><summary><span>Should I paste my API key into a prompt?</span><i className="ph ph-plus" /></summary><p>No. Configure the key privately in the integration, not in a conversation. Create a limited-scope key for it, so it can only do what the workflow needs.</p></details>
                <details><summary><span>Can I install it from this page?</span><i className="ph ph-plus" /></summary><p>No. No hosted MCP endpoint is advertised on this page. Contact us to confirm availability, a supported client and the package version before you set it up.</p></details>
              </div>
            </div>
          </div>
        </section>

        <section className="idn-sec idn-more-sec">
          <div className="wrap">
            <h2>Explore more of NPIMARK</h2>
            <div className="idn-more">
              <Link href="/idn-data"><span className="idn-more-ic"><i className="ph-duotone ph-tree-structure" /></span><span>IDN &amp; health system intelligence</span><i className="ph ph-arrow-up-right idn-more-go" /></Link>
              <Link href="/pbm-data"><span className="idn-more-ic"><i className="ph-duotone ph-handshake" /></span><span>PBMs &amp; payer relationships</span><i className="ph ph-arrow-up-right idn-more-go" /></Link>
              <Link href="/mobile-app"><span className="idn-more-ic"><i className="ph-duotone ph-device-mobile" /></span><span>NPIMARK on mobile</span><i className="ph ph-arrow-up-right idn-more-go" /></Link>
              <Link href="/ehr-data"><span className="idn-more-ic"><i className="ph-duotone ph-desktop-tower" /></span><span>EHR &amp; EMR intelligence</span><i className="ph ph-arrow-up-right idn-more-go" /></Link>
            </div>
          </div>
        </section>
      </main>

      {/* CTA */}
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

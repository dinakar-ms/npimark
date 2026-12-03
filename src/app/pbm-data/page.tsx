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
  title: "PBMs & payer relationships — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/pbm-data" },
  openGraph: socialCard(
    "/pbm-data",
    "PBMs & payer relationships — NPImark Provider Data",
    "Know which relationship you are looking at.",
  ),
};

export default function PbmDataPage() {
  return (
    <>
      <main className="nd-pbm nd-home">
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
              <div className="idn-banner">
                <span className="idn-grid" aria-hidden="true" />
                <div className="idn-copy">
                  <div className="sp-kicker">PBMs &amp; payer relationships</div>
                  <h1>Know which relationship <span className="sp-hl">you&rsquo;re looking at.</span></h1>
                  <p className="sp-sub">Pharmacy benefit managers help administer prescription drug benefits. That is a different relationship from a provider participating in a health plan, and different again from what a plan actually covers. We hold the last of those three. Keep them separate when building your research brief.</p>
                  <div className="idn-btns">
                    <Link className="idn-btn solid" href="/contact">Request a coverage review</Link>
                    <Link className="idn-btn ghost" href="/data">Explore available data</Link>
                  </div>
                </div>
                <aside className="idn-start">
                  <span className="idn-start-dot" />
                  <h2>Where to start</h2>
                  <p className="idn-start-sub">Plan formulary coverage held — no PBM relationship data</p>
                  <ol>
                    <li><span>1</span>Describe the business question and required relationship.</li>
                    <li><span>2</span>Request a sample and review dates, definitions and missing fields.</li>
                    <li><span>3</span>Agree on coverage before purchasing or integrating a dataset.</li>
                  </ol>
                </aside>
              </div>
            </div>
          </section>
        </div>

        <section className="idn-steps-sec">
          <div className="wrap">
            <ol className="idn-steps">
              <li><span className="idn-step-ic"><i className="ph-duotone ph-target" /><em>01</em></span><h3>Define the relationship</h3><p>Specify whether you need a PBM organization, plan administrator, pharmacy network or provider participation record.</p></li>
              <li><span className="idn-step-ic"><i className="ph-duotone ph-database" /><em>02</em></span><h3>Start with what is held</h3><p>Plan formulary coverage, plus health plan, issuer and provider-network research. Availability must be confirmed for your account and deployment.</p></li>
              <li><span className="idn-step-ic"><i className="ph-duotone ph-prohibit" /><em>03</em></span><h3>Avoid unsupported conclusions</h3><p>Provider participation does not reveal a PBM contract, negotiated rebate, formulary or share of a practice&rsquo;s revenue.</p></li>
            </ol>
          </div>
        </section>

        <section className="idn-sec pb-three-sec">
          <div className="wrap">
            <div className="sp-kicker">Three relationships, kept apart</div>
            <div className="pb-three" aria-label="Three different relationships">
              <div className="pb-lane">
                <div className="pb-ends"><span className="pb-node"><i className="ph-fill ph-briefcase" />PBM</span><span className="pb-link no" /><span className="pb-node"><i className="ph-fill ph-pill" />Drug benefit</span></div>
                <p>Administers prescription drug benefits</p>
                <span className="pb-tag no"><i className="ph-bold ph-x" />Not held</span>
              </div>
              <div className="pb-lane">
                <div className="pb-ends"><span className="pb-node"><i className="ph-fill ph-stethoscope" />Provider</span><span className="pb-link ob" /><span className="pb-node"><i className="ph-fill ph-identification-badge" />Health plan</span></div>
                <p>Participates in a plan&rsquo;s network</p>
                <span className="pb-tag ob"><i className="ph-bold ph-eye" />Observed connection</span>
              </div>
              <div className="pb-lane held">
                <div className="pb-ends"><span className="pb-node"><i className="ph-fill ph-identification-badge" />Health plan</span><span className="pb-link held" /><span className="pb-node"><i className="ph-fill ph-list-checks" />Formulary</span></div>
                <p>What a plan actually covers</p>
                <span className="pb-tag held"><i className="ph-bold ph-check" />We hold this</span>
              </div>
            </div>
          </div>
        </section>

        <section className="idn-sec pb-data-sec">
          <div className="wrap pb-data">
            <div className="pb-data-left">
              <div className="sp-kicker">Scope</div>
              <h2>What the data can—and cannot—answer</h2>
              <div className="pb-legend">
                <span><i className="d held" />Held</span><span><i className="d ob" />Observed / where available</span><span><i className="d no" />Not held</span>
              </div>
            </div>
            <ul className="pb-list">
              <li className="pb-row av"><span className="pb-ic"><i className="ph-duotone ph-identification-badge" /></span><div><div className="pb-row-h"><h3>Plan and issuer records</h3><span className="pb-st av">where available</span></div><p>A starting point for health-plan research where records are available. These are not PBM ownership records.</p></div></li>
              <li className="pb-row ob"><span className="pb-ic"><i className="ph-duotone ph-handshake" /></span><div><div className="pb-row-h"><h3>Provider-network participation</h3><span className="pb-st ob">observed</span></div><p>An observed plan/provider connection. It does not establish current acceptance for a particular patient or service.</p></div></li>
              <li className="pb-row held"><span className="pb-ic"><i className="ph-duotone ph-pill" /></span><div><div className="pb-row-h"><h3>Plan formulary coverage</h3><span className="pb-st held">held · on request</span></div><p>Which drugs a plan covers, the tier each sits on, and whether one carries prior authorization, step therapy or a quantity limit — attributable to a plan in a county. Delivered as a dataset on request; it is not searchable in the app.</p></div></li>
              <li className="pb-row no"><span className="pb-ic"><i className="ph-duotone ph-prohibit" /></span><div><div className="pb-row-h"><h3>PBM relationships and rebates</h3><span className="pb-st no">not held</span></div><p>Not held. A PBM relationship graph, PBM ownership and negotiated rebate terms are separate questions that need their own evidence, and none of them follow from a formulary.</p></div></li>
              <li className="pb-row req"><span className="pb-ic"><i className="ph-duotone ph-envelope-simple" /></span><div><div className="pb-row-h"><h3>Coverage requests</h3><span className="pb-st req">talk to us</span></div><p>Tell us the entities, relationships, geography and dates you need. We will confirm availability before proposing a dataset.</p></div></li>
            </ul>
          </div>
        </section>

        <section className="idn-sec idn-faq-sec">
          <div className="wrap">
            <div className="idn-faq-card">
              <div className="idn-faq-head"><span className="idn-faq-ic"><i className="ph-duotone ph-chats-circle" /></span><h2>Before you get started</h2></div>
              <div className="idn-faq">
                <details><summary><span>Can I download a complete PBM database here?</span><i className="ph ph-plus" /></summary><p>No. PBM relationships, PBM ownership and negotiated rebate terms are not held. What we hold is plan formulary coverage, delivered as a dataset on request, alongside health plan, issuer and provider-network research.</p></details>
                <details><summary><span>Does a plan record identify its PBM?</span><i className="ph ph-plus" /></summary><p>No. Plan and issuer records are a starting point for health-plan research; they are not PBM ownership records, and a PBM relationship does not follow from a formulary.</p></details>
                <details><summary><span>What should I send for a coverage review?</span><i className="ph ph-plus" /></summary><p>The entities, relationships, geography and dates you need. We will confirm availability before proposing a dataset, and you can review a sample with its dates, definitions and missing fields first.</p></details>
              </div>
            </div>
          </div>
        </section>

        <section className="idn-sec idn-more-sec">
          <div className="wrap">
            <h2>Explore more of NPIMARK</h2>
            <div className="idn-more">
              <Link href="/idn-data"><span className="idn-more-ic"><i className="ph-duotone ph-tree-structure" /></span><span>IDN &amp; health system intelligence</span><i className="ph ph-arrow-up-right idn-more-go" /></Link>
              <Link href="/mcp"><span className="idn-more-ic"><i className="ph-duotone ph-robot" /></span><span>NPIMARK for AI assistants</span><i className="ph ph-arrow-up-right idn-more-go" /></Link>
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

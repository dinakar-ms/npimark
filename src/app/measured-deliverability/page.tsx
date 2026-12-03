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
  title: "Measured deliverability — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/measured-deliverability" },
  openGraph: socialCard(
    "/measured-deliverability",
    "Measured deliverability — NPImark Provider Data",
    "We check our own email data at random and publish what we find.",
  ),
};

export default function MeasuredDeliverabilityPage() {
  return (
    <>
      <main className="nd-measured-deliverability nd-home">
        <div className="hero2 dt-top">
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

          <section className="dt-hero">
            <div className="wrap">
              <div className="dt-banner md-banner">
                <span className="dt-grid-bg" aria-hidden="true" />
                <div className="dt-copy">
                  <div className="dt-kicker">Measured deliverability</div>
                  <h1>We check our own email data at random <span className="sp-hl">and publish what we find.</span></h1>
                  <p className="dt-sub">&ldquo;How accurate is your data?&rdquo; is the first question we get asked, and everywhere else in this industry the answer is an adjective. So here is ours as a number instead: a random sample of our email library, drawn separately from each trust tier, put through an independent verification service, and published with the sample size, the date, the margin of error and the method that produced it. Nothing on this page is estimated, and nothing is rounded in our favor. If the answer were 91%, the page would say 91%.</p>
                </div>
                <div className="md-art" aria-hidden="true">
                  <div className="md-sample">
                    <div className="md-sample-h"><i className="ph-fill ph-shuffle" />Random sample<em>by trust tier</em></div>
                    <div className="md-dots">
                      <i style={{"--d":0} as React.CSSProperties} /><i style={{"--d":37} as React.CSSProperties} /><i style={{"--d":74} as React.CSSProperties} /><i style={{"--d":15} as React.CSSProperties} /><i style={{"--d":52} as React.CSSProperties} /><i style={{"--d":89} as React.CSSProperties} /><i style={{"--d":30} as React.CSSProperties} /><i style={{"--d":67} as React.CSSProperties} /><i style={{"--d":8} as React.CSSProperties} /><i style={{"--d":45} as React.CSSProperties} /><i style={{"--d":82} as React.CSSProperties} /><i style={{"--d":23} as React.CSSProperties} /><i style={{"--d":60} as React.CSSProperties} /><i style={{"--d":1} as React.CSSProperties} /><i style={{"--d":38} as React.CSSProperties} /><i style={{"--d":75} as React.CSSProperties} />
                      <i style={{"--d":16} as React.CSSProperties} /><i style={{"--d":53} as React.CSSProperties} /><i style={{"--d":90} as React.CSSProperties} /><i style={{"--d":31} as React.CSSProperties} /><i style={{"--d":68} as React.CSSProperties} /><i style={{"--d":9} as React.CSSProperties} /><i style={{"--d":46} as React.CSSProperties} /><i style={{"--d":83} as React.CSSProperties} /><i style={{"--d":24} as React.CSSProperties} /><i style={{"--d":61} as React.CSSProperties} /><i style={{"--d":2} as React.CSSProperties} /><i style={{"--d":39} as React.CSSProperties} /><i style={{"--d":76} as React.CSSProperties} /><i style={{"--d":17} as React.CSSProperties} /><i style={{"--d":54} as React.CSSProperties} /><i style={{"--d":91} as React.CSSProperties} />
                      <i style={{"--d":32} as React.CSSProperties} /><i style={{"--d":69} as React.CSSProperties} /><i style={{"--d":10} as React.CSSProperties} /><i style={{"--d":47} as React.CSSProperties} /><i style={{"--d":84} as React.CSSProperties} /><i style={{"--d":25} as React.CSSProperties} /><i style={{"--d":62} as React.CSSProperties} /><i style={{"--d":3} as React.CSSProperties} /><i style={{"--d":40} as React.CSSProperties} /><i style={{"--d":77} as React.CSSProperties} /><i style={{"--d":18} as React.CSSProperties} /><i style={{"--d":55} as React.CSSProperties} /><i style={{"--d":92} as React.CSSProperties} /><i style={{"--d":33} as React.CSSProperties} /><i style={{"--d":70} as React.CSSProperties} /><i style={{"--d":11} as React.CSSProperties} />
                      <i style={{"--d":48} as React.CSSProperties} /><i style={{"--d":85} as React.CSSProperties} /><i style={{"--d":26} as React.CSSProperties} /><i style={{"--d":63} as React.CSSProperties} /><i style={{"--d":4} as React.CSSProperties} /><i style={{"--d":41} as React.CSSProperties} /><i style={{"--d":78} as React.CSSProperties} /><i style={{"--d":19} as React.CSSProperties} /><i style={{"--d":56} as React.CSSProperties} /><i style={{"--d":93} as React.CSSProperties} /><i style={{"--d":34} as React.CSSProperties} /><i style={{"--d":71} as React.CSSProperties} /><i style={{"--d":12} as React.CSSProperties} /><i style={{"--d":49} as React.CSSProperties} /><i style={{"--d":86} as React.CSSProperties} /><i style={{"--d":27} as React.CSSProperties} />
                      <i style={{"--d":64} as React.CSSProperties} /><i style={{"--d":5} as React.CSSProperties} /><i style={{"--d":42} as React.CSSProperties} /><i style={{"--d":79} as React.CSSProperties} /><i style={{"--d":20} as React.CSSProperties} /><i style={{"--d":57} as React.CSSProperties} /><i style={{"--d":94} as React.CSSProperties} /><i style={{"--d":35} as React.CSSProperties} /><i style={{"--d":72} as React.CSSProperties} /><i style={{"--d":13} as React.CSSProperties} /><i style={{"--d":50} as React.CSSProperties} /><i style={{"--d":87} as React.CSSProperties} /><i style={{"--d":28} as React.CSSProperties} /><i style={{"--d":65} as React.CSSProperties} /><i style={{"--d":6} as React.CSSProperties} /><i style={{"--d":43} as React.CSSProperties} />
                      <i style={{"--d":80} as React.CSSProperties} /><i style={{"--d":21} as React.CSSProperties} /><i style={{"--d":58} as React.CSSProperties} /><i style={{"--d":95} as React.CSSProperties} /><i style={{"--d":36} as React.CSSProperties} /><i style={{"--d":73} as React.CSSProperties} /><i style={{"--d":14} as React.CSSProperties} /><i style={{"--d":51} as React.CSSProperties} /><i style={{"--d":88} as React.CSSProperties} /><i style={{"--d":29} as React.CSSProperties} /><i style={{"--d":66} as React.CSSProperties} /><i style={{"--d":7} as React.CSSProperties} /><i style={{"--d":44} as React.CSSProperties} /><i style={{"--d":81} as React.CSSProperties} /><i style={{"--d":22} as React.CSSProperties} /><i style={{"--d":59} as React.CSSProperties} />
                    </div>
                    <div className="md-tiers"><span className="t1">Trusted</span><span className="t2">Probable</span><span className="t3">Doubtful</span></div>
                  </div>
                  <div className="md-gauge">
                    <div className="md-ring"><b>&mdash;</b><span>awaiting<br />first run</span></div>
                    <ul><li><em>Sample size</em><b>&mdash;</b></li><li><em>Margin of error</em><b>&plusmn; &mdash;</b></li><li><em>Date</em><b>&mdash;</b></li></ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="dt-sec md-now">
          <div className="wrap">
            <div className="md-status" role="status">
              <span className="md-status-ic"><i className="ph-duotone ph-hourglass-medium" /></span>
              <div>
                <h2>No measurement has been published yet.</h2>
                <p>This page has no number on it today, and we would rather leave it empty than fill it with one nobody took. The measurement is built and scheduled to run monthly; it needs an account with an email verification service, which we are in the middle of arranging. The first run will appear here with its date, its sample size and its margin of error, whatever it says.</p>
                <p className="md-status-fine">The method is set out below. In the meantime you can measure us yourself, on your own list, without paying anything or talking to anybody: <Link href="/test-your-list">test your list</Link> and we will tell you how much of it we hold and how full each field is.</p>
              </div>
              <span className="md-pill"><i />Scheduled monthly</span>
            </div>
          </div>
        </section>

        <section className="dt-sec dt-tint">
          <div className="wrap">
            <div className="dt-head">
              <div><div className="dt-kicker">What this does not mean</div><h2>A deliverable address is not a correct address.</h2></div>
            </div>
            <div className="md-two">
              <article className="dt-c md-limit">
                <span className="dt-g-ic md-warn-ic"><i className="ph-duotone ph-warning-diamond" /></span>
                <h3>The limit, in full</h3>
                <p>A deliverable address is not a correct one. This measures whether mail arrives at the mailbox, and nothing else: an address can be deliverable and still belong to the wrong person, or be a shared departmental mailbox rather than the clinician. It says nothing about whether a specialty, an employer or a license on the record is right, and nothing about whether a phone number is answered. It is one measurement of one field.</p>
              </article>
              <article className="dt-c">
                <span className="dt-g-ic"><i className="ph-duotone ph-thumbs-up" /></span>
                <h3>What it is still good for</h3>
                <p>It is the number that decides whether a campaign lands or gets your sending domain in trouble, and it is the one figure in this industry that is usually asserted rather than shown. Read it as what it is: evidence about one field, taken the same way every month, that you can watch move rather than take on trust.</p>
                <p className="md-small">For the accuracy of the rest of a record &mdash; specialty, employer, address, license &mdash; the honest answer is a different one: every field carries the date it was last confirmed, and you can check any of it against the public record yourself. That is on <Link href="/fields">what is in the data</Link>, and anything you find wrong can be <Link href="/report-a-problem">reported</Link> and will be fixed for everybody.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="dt-sec">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">The method</div><h2>Written down, so you can argue with it.</h2></div>
              <p>A number without a method is a claim. This is the method, in the order it happens, and it is the same one every month &mdash; which is what makes one run comparable with the next.</p>
            </div>
            <ol className="md-steps">
              <li className="md-step">
                <div className="md-step-rail"><span>01</span></div>
                <div className="md-step-card"><span className="dt-g-ic"><i className="ph-duotone ph-shuffle" /></span><div><h3>The sample is random and reproducible</h3><p>Each run records the seed it drew with, the size it drew, and the population it drew from. The same seed over the same population draws the same addresses &mdash; not a similar set, the same rows &mdash; so any figure here can be redrawn and recounted rather than taken on faith.</p></div></div>
              </li>
              <li className="md-step">
                <div className="md-step-rail"><span>02</span></div>
                <div className="md-step-card"><span className="dt-g-ic"><i className="ph-duotone ph-equals" /></span><div><h3>The same sample size from every tier</h3><p>The same number from each tier rather than a share of each, so every published figure carries the same precision. Sampling in proportion to size would put nearly the whole sample into the largest tier and leave a smaller one with a handful of addresses and an interval too wide to mean anything &mdash; and the small tiers are exactly where somebody needs to know what they are getting.</p></div></div>
              </li>
              <li className="md-step">
                <div className="md-step-rail"><span>03</span></div>
                <div className="md-step-card"><span className="dt-g-ic"><i className="ph-duotone ph-plus-minus" /></span><div><h3>Stated as points</h3><p>Every figure carries the margin of error that goes with its sample size, computed by a method that cannot produce an impossible bound &mdash; no interval here reaches above 100%, which the textbook formula does at the rates the trusted tier measures. A measurement without its interval is a number pretending to be exact.</p></div></div>
              </li>
              <li className="md-step">
                <div className="md-step-rail"><span>04</span></div>
                <div className="md-step-card"><span className="dt-g-ic"><i className="ph-duotone ph-prohibit" /></span><div><h3>Suppression wins, before anything is sent anywhere</h3><p>An address covered by a suppression is never drawn and never submitted to anybody, and it is checked twice &mdash; once when the sample is drawn, and again immediately before each check, so a request filed in between is still honored. Addresses we have taken out of use are excluded too. Somebody who asked not to be contacted is not quietly included in our accuracy measurement.</p></div></div>
              </li>
              <li className="md-step">
                <div className="md-step-rail"><span>05</span></div>
                <div className="md-step-card"><span className="dt-g-ic"><i className="ph-duotone ph-hash" /></span><div><h3>The result is a count, never a list</h3><p>What we keep from a run is how many addresses were checked and how many of them each answer applied to. No address appears in the record, on this page, or in any log. An exported list of &ldquo;addresses that bounced&rdquo; would be a contact file with a tidier name, so it does not exist.</p></div></div>
              </li>
              <li className="md-step">
                <div className="md-step-rail"><span>06</span></div>
                <div className="md-step-card"><span className="dt-g-ic"><i className="ph-duotone ph-calendar-check" /></span><div><h3>Monthly, and dated</h3><p>It runs once a month, every month, so the figure on this page has an age you can see rather than one you have to ask about. A measurement does not get quietly kept because it was flattering: the date is beside the number, and the runs before it are below.</p></div></div>
              </li>
            </ol>
          </div>
        </section>

        <section className="dt-sec dt-tint">
          <div className="wrap">
            <div className="md-check">
              <div className="md-check-art" aria-hidden="true"><i className="ph-duotone ph-list-checks" /></div>
              <div>
                <div className="dt-kicker">Check us yourself</div>
                <h2>Do not take this page&rsquo;s word for it.</h2>
                <p>Paste your own identifiers into <Link href="/test-your-list">test your list</Link> and we will tell you, before you pay anything or speak to anybody, how much of your list we hold and how full each field is on it. Coverage per specialty and per state is published on the <Link href="/lists">list pages</Link>, and what a record actually contains is on <Link href="/fields">what is in the data</Link>.</p>
              </div>
            </div>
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

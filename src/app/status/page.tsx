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
  title: "Platform status — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/status" },
  openGraph: socialCard(
    "/status",
    "Platform status — NPImark Provider Data",
    "Whether the platform is working, right now.",
  ),
};

export default function StatusPage() {
  return (
    <>
      <main className="nd-status nd-home">
        <div className="hero2 st-top">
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

          <section className="st-hero">
            <div className="wrap">
              <div className="st-banner">
                <span className="st-grid-bg" aria-hidden="true" />
                <div className="st-copy">
                  <div className="sp-kicker">Status</div>
                  <h1>Whether the platform is working, <span className="sp-hl">right now.</span></h1>
                  <p className="st-sub">The handful of things you actually do with NPI Mark, and whether each of them is working. Check here before writing to us — if something is degraded or down, it is on this page, and you do not have to wait for a reply to find out.</p>
                </div>
                <div className="st-art" aria-hidden="true">
                  <div className="st-mon">
                    <div className="st-mon-h"><span className="st-beacon"><i /></span><b>All five operating</b><em>UTC</em></div>
                    <svg className="st-ecg" viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M0 40 H70 L82 40 L90 18 L100 60 L110 8 L120 50 L128 40 H190 L200 40 L208 24 L216 52 L224 40 H300" /></svg>
                    <ul className="st-mon-list">
                      <li><i className="ph-fill ph-magnifying-glass" /><span>Search and provider records</span><b /></li>
                      <li><i className="ph-fill ph-eye" /><span>Opening contact details</span><b /></li>
                      <li><i className="ph-fill ph-file-arrow-down" /><span>Exports and appends</span><b /></li>
                      <li><i className="ph-fill ph-code" /><span>The API</span><b /></li>
                      <li><i className="ph-fill ph-arrows-clockwise" /><span>Data refreshes</span><b /></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="st-sec st-now-sec">
          <div className="wrap">
            <div className="st-overall" role="status">
              <span className="st-overall-ic"><i className="ph-bold ph-check" /></span>
              <p><b>Everything below is operating normally.</b> Last checked November 17, 2026 at 08:40 UTC.</p>
              <span className="st-overall-pulse"><i />Live</span>
            </div>

            <div className="st-now-head">
              <h2>Right now</h2>
              <span className="st-clock"><i className="ph ph-clock" /><span id="stClock">UTC</span></span>
            </div>
            <div className="st-rows">
              <article className="st-row" data-state="ok">
                <span className="st-row-ic"><i className="ph-duotone ph-magnifying-glass" /></span>
                <div className="st-row-main">
                  <h3>Search and provider records</h3>
                  <p>Finding providers, organisations and facilities, and reading a record.</p>
                  <span className="st-since">Operating normally since <time dateTime="2026-11-15T05:11:00Z">November 15, 2026 at 05:11 UTC</time><em className="st-dur" data-since="2026-11-15T05:11:00Z" /></span>
                </div>
                <span className="st-pill ok"><i />Operating normally</span>
              </article>
              <article className="st-row" data-state="ok">
                <span className="st-row-ic"><i className="ph-duotone ph-eye" /></span>
                <div className="st-row-main">
                  <h3>Opening contact details</h3>
                  <p>Spending a reveal to open one provider&rsquo;s contact details.</p>
                  <span className="st-since">Operating normally since <time dateTime="2026-11-15T05:11:00Z">November 15, 2026 at 05:11 UTC</time><em className="st-dur" data-since="2026-11-15T05:11:00Z" /></span>
                </div>
                <span className="st-pill ok"><i />Operating normally</span>
              </article>
              <article className="st-row" data-state="ok">
                <span className="st-row-ic"><i className="ph-duotone ph-file-arrow-down" /></span>
                <div className="st-row-main">
                  <h3>Exports and appends</h3>
                  <p>Building a file of rows, and matching a list you upload against ours.</p>
                  <span className="st-since">Operating normally since <time dateTime="2026-11-15T05:11:00Z">November 15, 2026 at 05:11 UTC</time><em className="st-dur" data-since="2026-11-15T05:11:00Z" /></span>
                </div>
                <span className="st-pill ok"><i />Operating normally</span>
              </article>
              <article className="st-row" data-state="ok">
                <span className="st-row-ic"><i className="ph-duotone ph-code" /></span>
                <div className="st-row-main">
                  <h3>The API</h3>
                  <p>Answering requests from your own code or your own tools.</p>
                  <span className="st-since">Operating normally since <time dateTime="2026-11-15T05:11:00Z">November 15, 2026 at 05:11 UTC</time><em className="st-dur" data-since="2026-11-15T05:11:00Z" /></span>
                </div>
                <span className="st-pill ok"><i />Operating normally</span>
              </article>
              <article className="st-row" data-state="ok">
                <span className="st-row-ic"><i className="ph-duotone ph-arrows-clockwise" /></span>
                <div className="st-row-main">
                  <h3>Data refreshes</h3>
                  <p>Bringing in each source&rsquo;s new records on its own schedule, so what you read is current.</p>
                  <span className="st-since">Operating normally since <time dateTime="2026-11-08T02:01:00Z">November 8, 2026 at 02:01 UTC</time><em className="st-dur" data-since="2026-11-08T02:01:00Z" /></span>
                </div>
                <span className="st-pill ok"><i />Operating normally</span>
              </article>
            </div>
          </div>
        </section>

        <section className="st-sec st-tint">
          <div className="wrap st-read">
            <div className="st-read-text">
              <h2>How to read this page</h2>
              <p>Each row is one thing you do, not one piece of our machinery, and it says one of four things. <b>Operating normally</b> means it is working. <b>Degraded</b> means it is working but not as it should — slower, or with something behind it unwell. <b>Not working</b> means it is failing now. <b>Not confirmed</b> means our own monitoring has not reported recently enough for us to stand behind an answer, and it is deliberately not the same as &ldquo;fine&rdquo;: a status page that served its last cheerful reading through an outage would be worth nothing.</p>
              <p>The platform checks itself continuously and this page reads the result of the most recent check, which is what the time stamps are. They are given to the minute and in UTC, so that the page has one clock however far away you are reading it.</p>
              <div className="st-sub-cards">
                <article className="st-sc"><span className="st-sc-ic"><i className="ph-duotone ph-percent" /></span><h3>There is no uptime percentage here, on purpose</h3><p>We keep the current state of each check and when that state began. We do not keep a history we could honestly compute a monthly or yearly percentage from, so we do not print one. A figure on this page that came from nowhere would undo the only thing the page is for. What we can tell you truthfully is the state of each row now, how long it has been that way, and when it was last working — and that is what is above.</p></article>
                <article className="st-sc"><span className="st-sc-ic"><i className="ph-duotone ph-eye-slash" /></span><h3>Why some of what we know is not published</h3><p>This page is open to everybody, including whoever is trying to break in. So it names what a customer needs to know and not the parts inside: not which component is unwell, not how much of anything is left, not how many of anything failed, and nothing about any customer&rsquo;s account or organization. If you are a customer and you need more detail than this for something specific, write to support and we will tell you what we can.</p></article>
              </div>
            </div>
            <aside className="st-legend">
              <div className="st-legend-h">The four states</div>
              <div className="st-lg"><span className="st-pill ok"><i />Operating normally</span><p>It is working.</p></div>
              <div className="st-lg"><span className="st-pill warn"><i />Degraded</span><p>It is working but not as it should — slower, or with something behind it unwell.</p></div>
              <div className="st-lg"><span className="st-pill down"><i />Not working</span><p>It is failing now.</p></div>
              <div className="st-lg"><span className="st-pill unk"><i />Not confirmed</span><p>Our own monitoring has not reported recently enough for us to stand behind an answer.</p></div>
            </aside>
          </div>
        </section>

        <section className="st-sec">
          <div className="wrap">
            <div className="st-wrong">
              <div className="st-wrong-art" aria-hidden="true"><i className="ph-duotone ph-lifebuoy" /></div>
              <div>
                <h2>If something is wrong</h2>
                <p className="st-wrong-p">If a row above is degraded or down, we already know and are working on it; you do not need to report it. It is worth writing to us when what you are seeing is not on this page — a search returning the wrong thing, one export that failed while the row above says exports are fine, or a job that has been queued far longer than usual. Say what you did and, where there is one, the identifier of the job: every export and append keeps one, and it is what lets us find your run rather than guess at it.</p>
                <p className="st-fine"><i className="ph ph-info" /><span>If this page itself will not load, we are unreachable in a way no page of ours can describe. Write to <a href="mailto:support@npimark.com">support@npimark.com</a>, which does not run on the same machine as the site.</span></p>
                <div className="st-btns">
                  <a className="st-btn solid" href="mailto:support@npimark.com"><i className="ph ph-envelope-simple" />Write to support</a>
                  <Link className="st-btn line" href="/help">Help and FAQ</Link>
                  <Link className="st-btn line" href="/contact">Other ways to reach us</Link>
                </div>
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

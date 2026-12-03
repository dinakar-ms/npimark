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
  title: "Security and trust — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/security" },
  openGraph: socialCard(
    "/security",
    "Security and trust — NPImark Provider Data",
    "What is actually implemented, and what is not.",
  ),
};

export default function SecurityPage() {
  return (
    <>
      <main className="nd-security nd-home">
        <div className="hero2 sc-top">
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

          <section className="sc-hero">
            <div className="wrap">
              <div className="sc-banner">
                <span className="sc-grid-bg" aria-hidden="true" />
                <div className="sc-copy">
                  <div className="sp-kicker">Security and trust</div>
                  <h1>What is actually implemented, <span className="sp-hl">and what is not.</span></h1>
                  <p className="sc-sub">This page answers the questions a security review sends us, and it is written from the code rather than from a template. Where a control exists it is described by what it does; where one does not exist it is missing from this page, and where the honest answer is uncomfortable it is on the page anyway. Parameters are deliberately absent: how many attempts, over how long, and how anything is constructed are not published, because publishing them would be publishing the way round them.</p>
                </div>
                <div className="sc-art" aria-hidden="true">
                  <span className="sc-ring r1" /><span className="sc-ring r2" /><span className="sc-ring r3" />
                  <span className="sc-shield"><i className="ph-fill ph-shield-check" /></span>
                  <span className="sc-orb o1"><i className="ph-fill ph-lock-key" /></span>
                  <span className="sc-orb o2"><i className="ph-fill ph-fingerprint" /></span>
                  <span className="sc-orb o3"><i className="ph-fill ph-key" /></span>
                  <div className="sc-log">
                    <div className="sc-log-h"><i className="ph-fill ph-scroll" />Audit log<span className="sc-live"><i />recording</span></div>
                    <div className="sc-log-win"><ul className="sc-log-list">
                      <li><b>reveal</b><span>contacts.reveal · org</span></li>
                      <li><b>export</b><span>file hashed · ref</span></li>
                      <li><b>sign-in</b><span>two-step accepted</span></li>
                      <li><b>key</b><span>revoked · by admin</span></li>
                      <li><b>reveal</b><span>contacts.reveal · org</span></li>
                      <li><b>export</b><span>file hashed · ref</span></li>
                      <li><b>sign-in</b><span>two-step accepted</span></li>
                      <li><b>key</b><span>revoked · by admin</span></li>
                    </ul></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <nav className="sc-toc" aria-label="On this page">
          <div className="wrap"><div className="sc-toc-in">
            <a href="#signin"><em>01</em>Sign-in</a>
            <a href="#keys"><em>02</em>API keys</a>
            <a href="#audit"><em>03</em>Auditing</a>
            <a href="#abuse"><em>04</em>Anti-scraping</a>
            <a href="#supp"><em>05</em>Suppression</a>
            <a href="#held"><em>06</em>What is held</a>
            <a href="#edge"><em>07</em>Transport</a>
            <a href="#report"><em>08</em>Report</a>
          </div></div>
        </nav>

        <section className="sc-sec" id="signin">
          <div className="wrap">
            <div className="sc-head">
              <div><div className="sp-kicker">Accounts and sign-in</div><h2>A session is a record we can end, not a token you carry.</h2></div>
            </div>
            <div className="sc-grid">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-database" /></span><h3>Sessions are server-side and revocable</h3><p>Every session is a row in our database, and the cookie holds a random token of which only a hash is stored - a stolen database does not yield usable sessions. The cookie is HTTP-only, same-site, and marked secure outside local development. A session expires both on idle and at an absolute age, checked every time it is used, and a session belonging to a disabled user stops working immediately.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-sign-out" /></span><h3>Signing out everywhere is one action</h3><p>A user can end every other session on their account from the application. It also happens on its own where it matters: changing a password ends the other sessions, turning on two-step sign-in ends them, and a password reset ends all of them including the one that asked. An administrator can end a colleague&rsquo;s sessions, and that is written to the audit log.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-password" /></span><h3>Passwords are hashed with Argon2id</h3><p>Stored as an Argon2id hash and re-hashed transparently when the parameters move on. Sign-in does the same work whether or not the address exists, so the form cannot be used to find out who has an account. Every state-changing request also carries a CSRF token, compared in constant time.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-device-mobile-camera" /></span><h3>Two-step sign-in, honestly described</h3><p>Available to every user with an authenticator app. The shared secret is encrypted at rest, a code is accepted once and a replayed code is refused, comparisons are constant-time, and recovery codes are single-use and stored only as hashes. It is a per-user setup that an organization admin can require from the Team page after enabling it on their own account. Members must complete setup before accessing protected workspace features. This sign-in policy does not change API-key access. Where an account has it on, single sign-on is refused for that account rather than bypassing the code.</p></article>
            </div>
          </div>
        </section>

        <section className="sc-sec sc-tint" id="keys">
          <div className="wrap">
            <div className="sc-head two">
              <div><div className="sp-kicker">API keys</div><h2>A key reaches one organization, through the scopes you gave it.</h2></div>
              <p>A key is shown once, at creation, and only its hash is stored - there is no way to read one back, including for us. It carries an organization and no user identity, so anything that needs a person is closed to it by design rather than by a list of exceptions: passwords, invitations, billing, and creating or revoking keys cannot be done with a key at all. A key can never be given a scope the person who created it did not hold, and asking for one is refused rather than quietly narrowed.</p>
            </div>
            <div className="sc-scopes">
              <div className="sc-scopes-bar"><span /><span /><span /><b>Scopes a customer key can carry</b></div>
              <div className="sc-scopes-head"><span>Scope</span><span>What it grants</span></div>
              <div className="sc-scope"><code>providers.read</code><span>Search and read providers, organizations and facilities.</span></div>
              <div className="sc-scope"><code>providers.export</code><span>Start an export and download the file it produces.</span></div>
              <div className="sc-scope"><code>contacts.reveal</code><span>Open the contact details of one provider at a time, metered and logged.</span></div>
              <div className="sc-scope"><code>append.run</code><span>Submit a file to the append tool and collect the result.</span></div>
              <div className="sc-scope"><code>jobs.read</code><span>Read the status and result of jobs this key started.</span></div>
              <div className="sc-scope"><code>usage.read</code><span>Read the organization plan and its month-to-date usage.</span></div>
            </div>
            <div className="sc-grid two">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-gauge" /></span><h3>Pace and quota, reported rather than hidden</h3><p>Calls are paced per minute and counted against a monthly quota, and both are in the response headers of every call so your own code can see where it stands. A call refused for pace or quota is not charged against the monthly quota. It does count against the per-minute window, so ignoring a refusal does not earn a fresh allowance. The per-minute count is shared across our servers rather than held in one process, so the limit is the limit.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-arrows-clockwise" /></span><h3>Revoking, expiring, and what rotation means here</h3><p>A key can carry an expiry date and can be revoked at any time; the row is never deleted, so who revoked what and when has an answer. Each key records when and from where it was last used, so &ldquo;is anything still calling with this&rdquo; can be answered before you revoke it. There is no rotate-in-place operation: rotation is creating the new key, moving your callers, then revoking the old one. Every refused call answers the same way whatever was wrong with the key, so a probe learns nothing from the difference.</p></article>
            </div>
            <p className="sc-note">Scopes for other data domains exist in the platform for our own operations and are outside what any customer account can hold, so a customer key cannot be given one. The API reference is at <Link href="/docs/api">/docs/api</Link>.</p>
          </div>
        </section>

        <section className="sc-sec sc-dark" id="audit">
          <div className="wrap">
            <div className="sc-head">
              <div><div className="sp-kicker">Auditing and exports</div><h2>Every reveal, export and append is recorded against the organization.</h2></div>
            </div>
            <div className="sc-grid">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-list-checks" /></span><h3>What the log holds</h3><p>Contact reveals, exports and their downloads, append runs, sign-ins and failed sign-ins, single sign-on, two-step changes, key creation and revocation, user invitations and changes, suppression and removal-request decisions, and billing changes. Each entry names the organization it belongs to. The action must be one the code knows, and an entry carrying anything that looks like a password or a token is refused rather than written - a log is not a second place secrets live.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-hourglass-medium" /></span><h3>What the log is not, yet</h3><p>It is internal. There is no endpoint that hands a customer their own audit log today, so treat it as evidence we can produce rather than a report you can run. Its retention is being settled with counsel and will be stated in the Privacy Policy rather than guessed at here.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-path" /></span><h3>An export is traceable to the export</h3><p>Each row of a provider export carries a reference that resolves to the export that produced it, and the file name carries the same reference so a file is recognisable even with the column removed. The file is hashed and recorded against the organization, the user, the job and the data loads it read, and a file of ours coming back to us - in an append, for instance - is recognized as one of ours.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-fingerprint" /></span><h3>Provider exports are fingerprinted to you</h3><p>A provider export carries a small number of synthetic records unique to the organization that exported it. They are not real people and cannot collide with a real provider or a real phone line, they are not charged against your allowance, and every placement is recorded internally. If a file turns up where it should not be, they say whose export it was. How they are made and where they sit is not published, for the obvious reason.</p></article>
            </div>
          </div>
        </section>

        <section className="sc-sec" id="abuse">
          <div className="wrap">
            <div className="sc-head two">
              <div><div className="sp-kicker">Anti-scraping and abuse</div><h2>The controls that make bulk extraction fail rather than succeed slowly.</h2></div>
              <p>Described by effect only. The thresholds, the windows and the order things happen in are not published anywhere on this site.</p>
            </div>
            <div className="sc-grid">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-prohibit" /></span><h3>Repeated failures stop being answered</h3><p>Enough failed sign-ins and the attempts stop being answered. Wrong two-step codes stop being answered for that account however many places they arrive from, so spreading the attempt around does not walk past the control. Sign-ups, password resets, single sign-on callbacks and public removal requests are paced too, and the sign-up and password-reset forms can require a human check. These are pauses that lift themselves rather than permanent locks.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-timer" /></span><h3>Contact reveals are paced, and can be suspended</h3><p>New reveals are paced per organization and per actor, whether the actor is a person or a key, so one API key cannot outrun what a browser could do. An organization that keeps hitting that pace, or opens an unusual volume of new contacts in a day, has new reveals suspended: records already opened still read back, nothing new opens, and only we can clear it - after looking at what happened. The lock, its reason and the clearing are all in the audit log.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-stack" /></span><h3>Contact details are never in bulk anywhere</h3><p>No public page carries a work email, a direct phone, a home address or a cell phone, and no page names a person who does not hold an NPI - leadership is counted by role in public and named only for signed-in customers. A contact is opened one record at a time, against an allowance, and written to the log. There is no endpoint, and no plan, that hands over a file of contact details.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-globe-simple" /></span><h3>The public surface is deliberately small</h3><p>On the public API host, only the versioned API, its schema, a health check and one signature-checked billing webhook are served. Everything else answers 404 rather than redirecting or proxying, so the administrative side of the platform is not reachable by guessing a URL. The internal application is not published to the internet at all. Client addresses are read only from a proxy we trust, so a forwarded header cannot be forged to defeat the pacing above.</p></article>
            </div>
          </div>
        </section>

        <section className="sc-sec sc-tint" id="supp">
          <div className="wrap">
            <div className="sc-head">
              <div><div className="sp-kicker">Suppression</div><h2>One definition of suppressed, used by everything that reads the data.</h2></div>
            </div>
            <div className="sc-grid">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-equals" /></span><h3>One rule, two languages, no drift</h3><p>Suppression is defined once and compiled into both the database queries and the application code, so search, a record page, the published counts, exports, append and the API cannot disagree about whether something is suppressed. Values are normalized on both sides, so a phone number written one way on a request matches the same number written another way on a record.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-globe-hemisphere-west" /></span><h3>Global, and at the grain the person asked for</h3><p>A suppression can cover a value wherever it appears, one field of one subject, or a subject entirely. It applies to every customer, because an opt-out one team honors and another does not is not an opt-out, and it takes effect on the next request rather than when a cache expires. Customers cannot add or lift one.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-bookmark-simple" /></span><h3>Never a deletion</h3><p>Records are rebuilt from filings regularly, so a removal has to survive the rebuild: the mark is held against the identifier rather than the row. Lifting a suppression keeps the record of it too, so &ldquo;why did this start appearing again&rdquo; has an answer. What each kind of request does is set out in <Link href="/privacy-choices">your privacy choices</Link>, and the form is <Link href="/remove-my-information">remove my information</Link>.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-user-check" /></span><h3>A public form that does not write to the database</h3><p>The removal form is open and anonymous, so it confirms the request by email and a person reviews it before anything is suppressed. A form that acted on submission would let anyone suppress somebody else&rsquo;s listing.</p></article>
            </div>
          </div>
        </section>

        <section className="sc-sec" id="held">
          <div className="wrap">
            <div className="sc-head">
              <div><div className="sp-kicker">What is held</div><h2>The data that is not here is the answer to half the review.</h2></div>
            </div>
            <div className="sc-grid">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-heartbeat" /></span><h3>No patient or clinical data</h3><p>There is no patient-level record in the platform in any form - not identified, not de-identified, not aggregated - and no clinical note, diagnosis or outcome. Published Medicare utilization statistics are held as provider-level figures exactly as the federal publisher released them, including that publisher&rsquo;s suppression of small counts, which is preserved rather than filled in.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-house-line" /></span><h3>Home address and cell phone are gated three ways</h3><p>Provider-matched home address and cell phone require a platform setting, a plan that carries the contract flag, and a per-reveal charge against the allowance - all three, not any one. A payment event can never move an organization onto a contract-only plan, so it cannot be bought online. Only a confirmed match is ever sellable: a probable one reads as nothing on file, so you are not charged for a guess. Where the gate refuses, it says which gate refused.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-lock-key" /></span><h3>Other data domains are not reachable from a customer account</h3><p>The platform serves our own operations as well as this product, and the permissions for those other domains sit outside what any customer account can hold - not behind a plan, outside the ceiling entirely. A customer account cannot be configured into them, and no customer API key can carry their scopes.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-eye-slash" /></span><h3>No advertising or analytics scripts</h3><p>This site loads no advertising, analytics or session-recording script. That is not a promise in a policy: the names of the common ones are in a check that runs on every lint, so a pull request that added one would fail. The one third party a form loads is the human check, and the Privacy Policy names it.</p></article>
            </div>
          </div>
        </section>

        <section className="sc-sec sc-tint" id="edge">
          <div className="wrap">
            <div className="sc-head">
              <div><div className="sp-kicker">Transport and secrets</div><h2>What the edge enforces, and what is encrypted.</h2></div>
            </div>
            <div className="sc-grid two">
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-globe-hemisphere-east" /></span><h3>At the edge</h3><p>TLS with automatically renewed certificates, HTTP Strict Transport Security including subdomains, and a content security policy that permits no inline script - every page is rendered on the server, so none is needed. Framing is denied, content-type sniffing is off, the referrer policy is strict on cross-origin, camera, microphone and location are denied, and the server banner is stripped. Form submissions are restricted to us and the payment provider.</p></article>
              <article className="sc-c"><span className="sc-c-ic"><i className="ph-duotone ph-vault" /></span><h3>How secrets are stored</h3><p>Passwords and API key secrets are Argon2 hashes. Session, CSRF, invitation, password reset, email verification and recovery-code tokens are stored only as hashes. Two-step secrets and organization settings are held with authenticated encryption. Backups are encrypted before they leave the server. We are not going to claim database or full-disk encryption at rest: what the hosting layer does underneath is not something we can evidence to you, so we do not put it on this page.</p></article>
            </div>
          </div>
        </section>

        <section className="sc-sec" id="report">
          <div className="wrap">
            <div className="sc-report">
              <div className="sc-report-art" aria-hidden="true"><i className="ph-duotone ph-bug-beetle" /></div>
              <div>
                <div className="sp-kicker">Reporting a vulnerability</div>
                <h2>Tell us, and we will confirm we have it.</h2>
                <p className="sc-report-p">Send what you found and enough to reproduce it. In scope: this site, the customer API, and the application behind sign-in. Please do not test against other people&rsquo;s accounts or records, do not run load or denial-of-service tests, and take no more data than the minimum that demonstrates the problem - if a single record proves it, one record is the right amount. Tell us before you tell anybody else, and we will tell you when it is fixed.</p>
                <Link className="sc-btn solid" href="/contact"><i className="ph ph-paper-plane-tilt" />Contact routes</Link>
                <p className="sc-fine">An email address for this team is not currently listed. The button above opens the available resource.</p>
                <div className="sc-assure">
                  <h3>Assurance, and whether a report earns anything</h3>
                  <p>If the problem is that your own details are in the database, that is not a security report and you do not need to write to anybody: use <Link href="/remove-my-information">remove my information</Link>. If a login or an API key has been compromised, tell support and revoke the key - the contact page has the route.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sc-sec sc-tint">
          <div className="wrap sc-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What security reviews ask us.</h2></div>
            <div className="sc-faq">
              <details><summary><span>Is two-step sign-in available, and can we require it?</span><i className="ph ph-plus" /></summary><p>Yes. It is available to every user with an authenticator app, and an organization admin can require it from the Team page after enabling it on their own account. Members must complete setup before accessing protected workspace features. It does not change API-key access.</p></details>
              <details><summary><span>What can somebody do with a stolen API key?</span><i className="ph ph-plus" /></summary><p>Only what its scopes allow, for the one organization it belongs to. A key carries no user identity, so it cannot change passwords, invitations or billing, or create or revoke keys. Reveals made with it are paced and logged like any other, and you can see when and from where it was last used before you revoke it.</p></details>
              <details><summary><span>Can we get an audit trail of what our team revealed and exported?</span><i className="ph ph-plus" /></summary><p>The log records every reveal, export and download against your organization. It is internal today - there is no endpoint that hands a customer their own log - so treat it as evidence we can produce on request rather than a report you can run.</p></details>
              <details><summary><span>How do you know an export file came from us?</span><i className="ph ph-plus" /></summary><p>Each row carries a reference that resolves to the export that produced it, and the file name carries the same reference. The file is hashed and recorded against the organization, user and job, and a provider export carries synthetic records unique to the organization that exported it.</p></details>
              <details><summary><span>Is there any patient data in the platform?</span><i className="ph ph-plus" /></summary><p>No. There is no patient-level record in any form - not identified, not de-identified, not aggregated - and no clinical note, diagnosis or outcome.</p></details>
              <details><summary><span>What happens to data about a person who asks to be removed?</span><i className="ph ph-plus" /></summary><p>The request is confirmed by email and reviewed by a person. Once suppressed, the mark is held against the identifier rather than the row, so it applies to search, record pages, counts, exports, append and the API for every customer, and survives every rebuild.</p></details>
            </div>
          </div>
        </section>

        <section className="sc-sec sc-rest-sec">
          <div className="wrap">
            <div className="sc-rest">
              <div>
                <h2>The rest of the review is the data itself.</h2>
                <p>What a record holds, how current each part of it is and what the platform does not hold are on the data page. What a customer may and may not do with it is in the terms.</p>
              </div>
              <div className="sc-btns">
                <Link className="sc-btn solid" href="/data">What is in the data</Link>
                <Link className="sc-btn line" href="/terms">Terms of Service</Link>
                <Link className="sc-btn line" href="/privacy">Privacy Policy</Link>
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

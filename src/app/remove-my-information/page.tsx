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
  title: "Remove my information — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/remove-my-information" },
  openGraph: socialCard(
    "/remove-my-information",
    "Remove my information — NPImark Provider Data",
    "Opt out of the sale and sharing of your personal information, ask us to delete it, or have particular fields removed.",
  ),
};

export default function RemoveMyInformationPage() {
  return (
    <>
      <main className="nd-remove nd-home">
        <div className="hero2 rm-top">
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

          <section className="rm-hero">
            <div className="wrap">
              <div className="rm-banner">
                <span className="rm-dots" aria-hidden="true" />
                <div className="rm-copy">
                  <div className="sp-kicker">Privacy</div>
                  <h1>Remove my information</h1>
                  <p className="rm-sub">If you are a healthcare professional, or you lead a healthcare organization, you can opt out of the sale and sharing of your personal information, ask us to delete it, or have particular fields removed.</p>
                  <p className="rm-sub-s">What each choice means is set out under <Link href="/privacy-choices">Your Privacy Choices</Link>.</p>
                  <a className="rm-jump" href="#form">Start your request<i className="ph ph-arrow-down" /></a>
                </div>
                <div className="rm-art" aria-hidden="true">
                  <div className="rm-card">
                    <div className="rm-card-h"><span className="rm-av"><i className="ph-fill ph-user" /></span><div><b>Provider record</b><em>NPI &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;</em></div><span className="rm-sup"><i className="ph-fill ph-eye-slash" />Suppressed</span></div>
                    <div className="rm-row r1"><i className="ph ph-identification-card" /><span className="rm-bar w70" /></div>
                    <div className="rm-row r2"><i className="ph ph-envelope-simple" /><span className="rm-bar w85" /></div>
                    <div className="rm-row r3"><i className="ph ph-phone" /><span className="rm-bar w55" /></div>
                    <div className="rm-row r4"><i className="ph ph-house-line" /><span className="rm-bar w75" /></div>
                    <div className="rm-hash"><i className="ph ph-hash" /><code>9f2c…e71a</code><span>one-way hash kept</span></div>
                  </div>
                  <span className="rm-eraser"><i className="ph-fill ph-eraser" /></span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="rm-sec" id="form">
          <div className="wrap rm-layout">
            <form className="rm-form" id="rmForm" noValidate>
              <fieldset className="rm-group">
                <legend><span className="rm-gn">1</span>What are you asking for?</legend>
                <div className="rm-opts">
                  <label className="rm-opt"><input type="radio" name="ask" value="optout" defaultChecked /><span className="rm-opt-ic"><i className="ph-duotone ph-prohibit" /></span><span className="rm-opt-t"><b>Do Not Sell or Share My Personal Information</b><span>opt out of the sale and sharing of my personal information</span></span><span className="rm-opt-r" aria-hidden="true" /></label>
                  <label className="rm-opt"><input type="radio" name="ask" value="delete" /><span className="rm-opt-ic"><i className="ph-duotone ph-trash" /></span><span className="rm-opt-t"><b>Delete my information</b><span>suppress my record now, and erase my name, address, email, phone and cell phone from your copies afterwards</span></span><span className="rm-opt-r" aria-hidden="true" /></label>
                  <label className="rm-opt"><input type="radio" name="ask" value="fields" /><span className="rm-opt-ic"><i className="ph-duotone ph-eraser" /></span><span className="rm-opt-t"><b>Remove specific fields only</b><span>listed below</span></span><span className="rm-opt-r" aria-hidden="true" /></label>
                </div>
              </fieldset>

              <fieldset className="rm-group">
                <legend><span className="rm-gn">2</span>Who is this about?</legend>
                <div className="rm-opts">
                  <label className="rm-opt"><input type="radio" name="who" value="provider" defaultChecked /><span className="rm-opt-ic"><i className="ph-duotone ph-stethoscope" /></span><span className="rm-opt-t"><b>I am a healthcare provider with an NPI</b></span><span className="rm-opt-r" aria-hidden="true" /></label>
                  <label className="rm-opt"><input type="radio" name="who" value="leader" /><span className="rm-opt-ic"><i className="ph-duotone ph-buildings" /></span><span className="rm-opt-t"><b>I am listed as an owner, executive or leader of a healthcare organization</b></span><span className="rm-opt-r" aria-hidden="true" /></label>
                  <label className="rm-opt"><input type="radio" name="who" value="contact" /><span className="rm-opt-ic"><i className="ph-duotone ph-at" /></span><span className="rm-opt-t"><b>My email address or phone number appears, whoever it is listed against</b></span><span className="rm-opt-r" aria-hidden="true" /></label>
                </div>
              </fieldset>

              <fieldset className="rm-group">
                <legend><span className="rm-gn">3</span>How we find you</legend>
                <p className="rm-intro"><b>How we find you.</b> Give us what you can. We use these details to match your record and for nothing else, and we never add them to the database.</p>
                <div className="rm-grid">
                  <div className="rm-field" data-span="2"><label htmlFor="fullName">Your full name</label><input className="rm-input" id="fullName" name="fullName" type="text" /></div>
                  <div className="rm-field"><label htmlFor="email">Email address</label><input className="rm-input" id="email" name="email" type="email" /><p className="rm-help">Leave blank if it is the same as your contact email below.</p></div>
                  <div className="rm-field"><label htmlFor="phone">Phone number</label><input className="rm-input" id="phone" name="phone" type="tel" /></div>
                  <div className="rm-field" data-span="2"><label htmlFor="street">Street address</label><input className="rm-input" id="street" name="street" type="text" /></div>
                  <div className="rm-field"><label htmlFor="zip">ZIP code</label><input className="rm-input" id="zip" name="zip" type="text" placeholder="78701" /></div>
                  <div className="rm-field" data-for="provider"><label htmlFor="npi">NPI (optional)</label><input className="rm-input" id="npi" name="npi" type="text" placeholder="10 digits" /><p className="rm-help">If you are a healthcare provider.</p></div>
                  <div className="rm-field" data-span="2" data-for="leader"><label htmlFor="org">Organization (organization leaders)</label><input className="rm-input" id="org" name="org" type="text" /></div>
                </div>
              </fieldset>

              <fieldset className="rm-group" id="fieldsGroup">
                <legend><span className="rm-gn">4</span>If you chose &ldquo;Remove specific fields&rdquo;, which ones?</legend>
                <div className="rm-checks">
                  <label className="rm-chk"><input type="checkbox" name="rf" value="email" /><span className="rm-chk-b"><i className="ph-bold ph-check" /></span><i className="ph-duotone ph-envelope-simple" /><span>My work email address</span></label>
                  <label className="rm-chk"><input type="checkbox" name="rf" value="phone" /><span className="rm-chk-b"><i className="ph-bold ph-check" /></span><i className="ph-duotone ph-phone" /><span>My phone number</span></label>
                  <label className="rm-chk"><input type="checkbox" name="rf" value="home" /><span className="rm-chk-b"><i className="ph-bold ph-check" /></span><i className="ph-duotone ph-house-line" /><span>My home address and cell phone (providers only)</span></label>
                </div>
                <p className="rm-help">Opting out and deleting always cover the whole record, so these are only read for &ldquo;remove specific fields&rdquo;.</p>
              </fieldset>

              <fieldset className="rm-group">
                <legend><span className="rm-gn">5</span>Where we reach you</legend>
                <div className="rm-field"><label htmlFor="contactEmail">Your contact email</label><input className="rm-input" id="contactEmail" name="contactEmail" type="email" required /><p className="rm-help">We send a confirmation link here and write to it about this request. We never use it for anything else.</p><p className="rm-err" id="ceErr" hidden><i className="ph-fill ph-warning-circle" />Enter an email address we can send the confirmation link to.</p></div>
                <div className="rm-field"><label htmlFor="notes">Anything we should know (optional)</label><textarea className="rm-input rm-ta" id="notes" name="notes" rows={4} /></div>
                <div className="rm-human" id="human" role="checkbox" aria-checked="false" tabIndex={0}>
                  <span className="rm-human-b"><i className="ph-bold ph-check" /></span>
                  <span className="rm-human-t">Human check</span>
                  <span className="rm-human-s">Security check loads here</span>
                </div>
              </fieldset>

              <div className="rm-submit">
                <button type="submit" className="rm-send"><i className="ph ph-paper-plane-tilt" />Send privacy request</button>
                <p className="rm-summary" id="rmSummary" aria-live="polite" />
              </div>
            </form>

            <div className="rm-done" id="rmDone" hidden tabIndex={-1}>
              <span className="rm-done-ic"><i className="ph-duotone ph-envelope-simple-open" /></span>
              <h2>Check your inbox</h2>
              <p>We have sent a confirmation link to <b id="doneEmail" />. Nothing is reviewed until you follow it.</p>
              <button type="button" className="rm-again" id="rmAgain"><i className="ph ph-arrow-counter-clockwise" />Start another request</button>
            </div>

            <aside className="rm-next">
              <h2>What happens next</h2>
              <ol>
                <li><span className="rm-n"><i className="ph-bold ph-envelope-open" /></span><p>We email a confirmation link to the contact address you give. Nothing is reviewed until you follow it, so nobody can remove someone else&rsquo;s listing.</p></li>
                <li><span className="rm-n"><i className="ph-bold ph-user-focus" /></span><p>A member of our team checks the request against our records. If we can&rsquo;t match it, we will write to you before deciding.</p></li>
                <li><span className="rm-n"><i className="ph-bold ph-calendar-check" /></span><p>Our target is to complete requests within 45 days. We will email you the outcome.</p></li>
                <li><span className="rm-n"><i className="ph-bold ph-eye-slash" /></span><p>Once removed, the information no longer appears in search, contact reveals, exports, list append or the API. We keep a minimal note of what was removed so it stays removed when our data is next refreshed.</p></li>
                <li><span className="rm-n"><i className="ph-bold ph-hash" /></span><p>For a deletion, erasing your name, address, email, phone and cell phone from our own copies follows as a second step. Until it runs we still hold them, suppressed and supplied to nobody, and your request is recorded as awaiting erasure. When it runs, all that is kept is a one-way hash of them, so the same details are never loaded again.</p></li>
              </ol>
              <div className="rm-notes">
                <p><i className="ph-duotone ph-broadcast" /><span>If your browser sends Global Privacy Control we already treat that as an opt-out of sale and sharing for that browser - see <Link href="/privacy-choices#gpc">Your Privacy Choices</Link>.</span></p>
                <p><i className="ph-duotone ph-info" /><span>We can&rsquo;t recall copies a customer obtained before your request. Read more in our Privacy Policy, or write to <a href="mailto:privacy@npimark.com">privacy@npimark.com</a>.</span></p>
              </div>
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

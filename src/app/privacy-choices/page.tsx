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
  title: "Your Privacy Choices — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/privacy-choices" },
  openGraph: socialCard(
    "/privacy-choices",
    "Your Privacy Choices — NPImark Provider Data",
    "Opt out, delete or remove fields from your listing.",
  ),
};

export default function PrivacyChoicesPage() {
  return (
    <>
      <main className="nd-privacy-choices nd-home">
        <div className="hero2 pc-top">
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

          <section className="pc-hero">
            <div className="wrap">
              <div className="pc-banner">
                <span className="pc-dots" aria-hidden="true" />
                <div className="pc-copy">
                  <div className="sp-kicker">Privacy</div>
                  <h1>Your Privacy Choices</h1>
                  <p className="pc-sub">Lorann LLC, which operates NPI Mark, holds a database of US healthcare providers. If your information is in it you can opt out of its sale and sharing, ask us to delete it, or ask us to remove particular fields - whether or not you are a customer. These rights are the same whichever state registry we appear on.</p>
                  <div className="pc-btns">
                    <Link className="pc-btn solid" href="/remove-my-information"><i className="ph ph-hand-palm" />Opt out, delete or remove fields</Link>
                  </div>
                </div>
                <aside className="pc-short">
                  <div className="pc-short-art" aria-hidden="true">
                    <span className="pc-sw on"><i /></span>
                    <span className="pc-short-ic"><i className="ph-fill ph-user-circle-minus" /></span>
                    <span className="pc-sw"><i /></span>
                  </div>
                  <h2>In short</h2>
                  <ul>
                    <li><span className="pc-li-ic"><i className="ph-bold ph-prohibit" /></span><p><b>Opt out of sale and sharing.</b> A suppression across everything our customers can see. Nothing is deleted.</p></li>
                    <li><span className="pc-li-ic"><i className="ph-bold ph-trash" /></span><p><b>Delete my information.</b> The suppression immediately - we stop using your details and stop supplying them - with erasure from our own copies to follow.</p></li>
                    <li><span className="pc-li-ic"><i className="ph-bold ph-eraser" /></span><p><b>Remove specific fields.</b> Email, phone, or home address and cell.</p></li>
                    <li><span className="pc-li-ic"><i className="ph-bold ph-broadcast" /></span><p><b>Global Privacy Control</b> is honored as an opt-out on its own.</p></li>
                  </ul>
                  <Link className="pc-short-go" href="/remove-my-information">Go to the request form<i className="ph ph-arrow-right" /></Link>
                </aside>
              </div>
            </div>
          </section>
        </div>

        <section className="pc-sec" id="opt-out">
          <div className="wrap pc-split">
            <div className="pc-split-h">
              <span className="pc-badge"><i className="ph-duotone ph-prohibit" /></span>
              <h2>Do Not Sell or Share My Personal Information</h2>
            </div>
            <div className="pc-split-b">
              <p>Making a record available to our customers can count as a sale or a share under California and other state privacy laws. You can tell us not to. An opt-out is a suppression: your details stop being returned in search, contact reveals, exports, list append and the API, and stay suppressed when our data is next refreshed. Nothing is deleted, because the suppression is what keeps the opt-out working.</p>
              <div className="pc-surfaces" aria-label="Where a suppression applies">
                <span><i className="ph ph-magnifying-glass" />Search</span>
                <span><i className="ph ph-eye" />Contact reveals</span>
                <span><i className="ph ph-file-arrow-down" />Exports</span>
                <span><i className="ph ph-arrows-merge" />List append</span>
                <span><i className="ph ph-code" />API</span>
                <span className="hold"><i className="ph ph-arrows-clockwise" />Holds through refresh</span>
              </div>
              <Link className="pc-btn solid" href="/remove-my-information?type=optout">Opt out, delete or remove fields</Link>
            </div>
          </div>
        </section>

        <section className="pc-sec pc-tint">
          <div className="wrap pc-duo">
            <article className="pc-panel" id="gpc">
              <div className="pc-panel-h"><span className="pc-badge"><i className="ph-duotone ph-broadcast" /></span><h2>Global Privacy Control</h2></div>
              <p>We honor the Global Privacy Control signal. If your browser or a browser extension sends <code>Sec-GPC</code>, we treat it as an opt-out of the sale and sharing of your personal information for that browser - you do not need to fill in anything. When the signal reaches us, the footer of every page says so, and if your browser is sending it now the note above this appears too.</p>
              <div className="pc-live" id="gpcStatus" data-on="false">
                <span className="pc-live-dot" />
                <span className="pc-live-t" id="gpcText">Your browser is not sending Global Privacy Control.</span>
              </div>
              <p className="pc-fine">We use only essential cookies and no advertising or tracking. Page-view analytics runs only if you allow it, and you can switch it off at any time.</p>
            </article>
            <article className="pc-panel" id="analytics">
              <div className="pc-panel-h"><span className="pc-badge"><i className="ph-duotone ph-chart-line" /></span><h2>Analytics</h2></div>
              <p>On our public pages we may ask whether we can measure which pages are read, using Google Analytics. Nothing is loaded or sent until you allow it; provider pages, searches and your account are never measured; and a browser sending Global Privacy Control is treated as having said no. Your choice is kept in this browser only.</p>
              <div className="pc-toggle-row">
                <p id="anText">Analytics is on for this browser: page views of our public pages are sent to Google Analytics.</p>
                <button type="button" className="pc-switch" id="anSwitch" role="switch" aria-checked="true"><span className="pc-switch-k" /><span className="pc-switch-l" id="anBtn">Turn analytics off</span></button>
              </div>
            </article>
          </div>
        </section>

        <section className="pc-sec" id="delete">
          <div className="wrap">
            <div className="pc-head">
              <span className="pc-badge"><i className="ph-duotone ph-trash" /></span>
              <h2>Delete my information</h2>
            </div>
            <ol className="pc-flow">
              <li><span className="pc-step"><i className="ph-bold ph-shield-check" /></span><div><em>Immediately</em><p>You can ask us to delete your information. Once we have verified the request we suppress the record immediately: from that moment we stop using your details and stop supplying them to anybody. They are out of search, contact reveals, exports, list append and the API, and the suppression holds when our data is next refreshed.</p></div></li>
              <li><span className="pc-step"><i className="ph-bold ph-eraser" /></span><div><em>Then</em><p>Erasing the values from our own copies is a second step, and it follows rather than happening in the same moment. Until it runs we still hold them, suppressed and supplied to nobody, and your request is recorded as awaiting erasure so that the step cannot be lost. When it runs, all that is kept is a one-way hash of those identifiers, used for nothing except making sure the same details are never loaded again.</p></div></li>
              <li><span className="pc-step"><i className="ph-bold ph-bank" /></span><div><em>California</em><p>If you are a California resident you may also send a deletion request through the state&rsquo;s Delete Request and Opt-out Platform (DROP), and we process what arrives there in the same way.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="pc-sec pc-tint" id="fields">
          <div className="wrap pc-split">
            <div className="pc-split-h">
              <span className="pc-badge"><i className="ph-duotone ph-eraser" /></span>
              <h2>Remove specific fields</h2>
            </div>
            <div className="pc-split-b">
              <p>If you would rather keep a listing but take particular details out of it, ask for those instead: your work email address, your phone number, or - for providers - your home address and cell phone.</p>
              <div className="pc-fields" aria-hidden="true">
                <div className="pc-f"><i className="ph-fill ph-envelope-simple" /><span>Work email address</span><b className="pc-strike" /></div>
                <div className="pc-f"><i className="ph-fill ph-phone" /><span>Phone number</span><b className="pc-strike" /></div>
                <div className="pc-f"><i className="ph-fill ph-house-line" /><span>Home address and cell phone</span><b className="pc-strike" /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="pc-sec pc-dark" id="verify">
          <div className="wrap pc-verify">
            <div>
              <span className="pc-badge dark"><i className="ph-duotone ph-seal-check" /></span>
              <h2>How we verify a request, and authorized agents</h2>
              <p>We email a confirmation link to the address you give and review the request once you follow it, so nobody can opt out or delete on someone else&rsquo;s behalf without permission. If we cannot confirm by email we will verify you another way before acting. Our target is to complete a request within 45 days, and we write to tell you the outcome. An authorized agent may make a request for you with your written permission.</p>
            </div>
            <div className="pc-timeline" aria-hidden="true">
              <div className="pc-t"><span><i className="ph-fill ph-paper-plane-tilt" /></span><b>Request</b></div>
              <div className="pc-t"><span><i className="ph-fill ph-envelope-open" /></span><b>Confirmation link</b></div>
              <div className="pc-t"><span><i className="ph-fill ph-user-focus" /></span><b>Reviewed</b></div>
              <div className="pc-t"><span><i className="ph-fill ph-check-circle" /></span><b>Outcome in writing</b></div>
              <div className="pc-days"><b>45</b><span>day target</span></div>
            </div>
          </div>
        </section>

        <section className="pc-sec" id="request">
          <div className="wrap">
            <div className="pc-final">
              <span className="pc-final-ic" aria-hidden="true"><i className="ph-duotone ph-hand-heart" /></span>
              <div>
                <p className="pc-final-p">We never charge for using these choices and never treat you differently for having used them. Read the detail in our Privacy Policy, or write to <a href="mailto:privacy@npimark.com">privacy@npimark.com</a>.</p>
                <div className="pc-btns">
                  <Link className="pc-btn solid" href="/remove-my-information">Opt out, delete or remove fields</Link>
                  <a className="pc-btn line" href="mailto:privacy@npimark.com"><i className="ph ph-envelope-simple" />privacy@npimark.com</a>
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

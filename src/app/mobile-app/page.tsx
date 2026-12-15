import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignHeader } from "@/components/NewDesignHeader";
import { NewDesignCta } from "@/components/NewDesignCta";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { siteUrl, socialCard } from "@/lib/site";

export const metadata: Metadata = {
  title: "NPIMARK on mobile — Keep your next conversation in view",
  description:
    "Learn about NPIMARK mobile access and the planned iPhone and Android app. Use the web workspace today and request mobile pilot information.",
  alternates: { canonical: siteUrl("/mobile-app") },
  openGraph: socialCard(
    "/mobile-app",
    "NPIMARK on mobile",
    "Learn about NPIMARK mobile access and the planned iPhone and Android app. Use the web workspace today and request mobile pilot information.",
  ),
};

export default function Page() {
  return (
    <main className="nd-home">
      {/* ── Hero ── */}
      <div className="hero2 idn-top">
        <NewDesignHeader />
        <section className="idn-hero">
          <div className="wrap">
            <div className="idn-banner mb-banner">
              <span className="idn-grid" aria-hidden="true" />
              <div className="idn-copy">
                <div className="sp-kicker">NPIMARK on mobile</div>
                <h1>
                  Keep your next{" "}
                  <span className="sp-hl">conversation in view.</span>
                </h1>
                <p className="sp-sub">
                  Research does not always happen at a desk. Use the web
                  workspace from your phone, and talk to us about the mobile
                  pilot for provider research and account workflows.
                </p>
                <div className="idn-btns">
                  <Link className="idn-btn solid" href="/sign-in">
                    Open the web workspace
                  </Link>
                  <Link className="idn-btn ghost" href="/contact">
                    Ask about the mobile pilot
                  </Link>
                </div>
              </div>

              {/* Phone mockup art */}
              <div className="mb-art" aria-hidden="true">
                <div className="mb-phone">
                  <span className="mb-notch" />
                  <div className="mb-screen">
                    <div className="mb-bar">
                      <b>NPI Mark</b>
                      <i className="ph ph-list" />
                    </div>
                    <div className="mb-search">
                      <i className="ph ph-magnifying-glass" />
                      <span className="mb-typed">Cardiology · Boston</span>
                    </div>
                    <div className="mb-res">
                      <div className="mb-r">
                        <span className="mb-av">
                          <i className="ph-fill ph-user" />
                        </span>
                        <div>
                          <b />
                          <em />
                        </div>
                        <i className="ph-fill ph-bookmark-simple" />
                      </div>
                      <div className="mb-r">
                        <span className="mb-av c2">
                          <i className="ph-fill ph-user" />
                        </span>
                        <div>
                          <b />
                          <em />
                        </div>
                        <i className="ph ph-bookmark-simple" />
                      </div>
                      <div className="mb-r">
                        <span className="mb-av c3">
                          <i className="ph-fill ph-buildings" />
                        </span>
                        <div>
                          <b />
                          <em />
                        </div>
                        <i className="ph ph-bookmark-simple" />
                      </div>
                    </div>
                    <div className="mb-reveal">
                      <i className="ph-fill ph-lock-key" />
                      <span>Reveal counts against your plan</span>
                    </div>
                  </div>
                </div>
                <span className="mb-pill p1">
                  <i className="ph-fill ph-globe" />
                  Web workspace · now
                </span>
                <span className="mb-pill p2">
                  <span className="mb-dot" />
                  Native app · in development
                </span>
              </div>
            </div>

            <aside className="idn-start mb-start">
              <span className="idn-start-dot" />
              <h2>Where to start</h2>
              <p className="idn-start-sub">
                Native app in development — no public app-store release
                announced
              </p>
              <ol>
                <li>
                  <span>1</span>Open the web workspace on your phone.
                </li>
                <li>
                  <span>2</span>Share the tasks and devices your team uses.
                </li>
                <li>
                  <span>3</span>Request pilot details before planning a
                  native-app rollout.
                </li>
              </ol>
            </aside>
          </div>
        </section>
      </div>

      {/* ── Steps ── */}
      <section className="idn-steps-sec">
        <div className="wrap">
          <ol className="idn-steps">
            <li>
              <span className="idn-step-ic">
                <span className="idn-step-tile">
                  <i className="ph-duotone ph-globe" />
                </span>
                <em>01</em>
              </span>
              <h3>Start on the web</h3>
              <p>
                Sign in through your mobile browser to access the existing
                workspace. Feature availability follows your account and
                permissions.
              </p>
            </li>
            <li>
              <span className="idn-step-ic">
                <span className="idn-step-tile">
                  <i className="ph-duotone ph-path" />
                </span>
                <em>02</em>
              </span>
              <h3>Shape the mobile workflow</h3>
              <p>
                Tell us which tasks matter in the field: looking up a provider,
                reviewing an organization or returning to a saved audience.
              </p>
            </li>
            <li>
              <span className="idn-step-ic">
                <span className="idn-step-tile">
                  <i className="ph-duotone ph-lock-key" />
                </span>
                <em>03</em>
              </span>
              <h3>Keep account controls</h3>
              <p>
                The planned native experience must preserve permission checks,
                contact reveal rules and usage accounting across devices.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* ── Availability ── */}
      <section className="idn-sec">
        <div className="wrap mb-av-wrap">
          <div>
            <div className="sp-kicker">Availability</div>
            <h2>Availability without the guesswork</h2>
            <div className="mb-key">
              <span>
                <i className="live" />
                Available now
              </span>
              <span>
                <i className="dev" />
                In development
              </span>
              <span>
                <i className="scope" />
                In scope
              </span>
              <span>
                <i className="plan" />
                Not live
              </span>
            </div>
          </div>
          <ul className="mb-list">
            <li>
              <span className="mb-l-ic">
                <i className="ph-duotone ph-browser" />
              </span>
              <div className="mb-l-t">
                <h3>Mobile browser</h3>
                <p>
                  The web workspace is the current entry point. Use your
                  existing account; device-specific usability should be checked
                  during your pilot.
                </p>
              </div>
              <span className="mb-st live">
                <i />
                Available now
              </span>
            </li>
            <li>
              <span className="mb-l-ic">
                <i className="ph-duotone ph-device-mobile" />
              </span>
              <div className="mb-l-t">
                <h3>iPhone and Android</h3>
                <p>
                  A shared native app is in development. There are no confirmed
                  public store links or release dates on this page.
                </p>
              </div>
              <span className="mb-st dev">
                <i />
                In development
              </span>
            </li>
            <li>
              <span className="mb-l-ic">
                <i className="ph-duotone ph-arrows-left-right" />
              </span>
              <div className="mb-l-t">
                <h3>Saved work and reveals</h3>
                <p>
                  Cross-device workflows are part of the implementation scope
                  and require end-to-end testing before release.
                </p>
              </div>
              <span className="mb-st scope">
                <i />
                In scope
              </span>
            </li>
            <li>
              <span className="mb-l-ic">
                <i className="ph-duotone ph-paper-plane-tilt" />
              </span>
              <div className="mb-l-t">
                <h3>CRM and email destinations</h3>
                <p>
                  HubSpot, Salesforce, Smartlead and Instantly are priority
                  destinations. Direct mobile delivery is not advertised as
                  live.
                </p>
              </div>
              <span className="mb-st plan">
                <i />
                Priority, not live
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="idn-sec idn-faq-sec">
        <div className="wrap">
          <div className="idn-faq-card">
            <div className="idn-faq-head">
              <span className="idn-faq-ic">
                <i className="ph-duotone ph-device-mobile-speaker" />
              </span>
              <h2>Before you get started</h2>
            </div>
            <div className="idn-faq">
              <details>
                <summary>
                  <span>
                    Where are the App Store and Google Play links?
                  </span>
                  <i className="ph ph-plus" />
                </summary>
                <p>
                  There are none yet. A shared native app is in development,
                  and there are no confirmed public store links or release
                  dates. Until then, open the web workspace in your
                  phone&rsquo;s browser.
                </p>
              </details>
              <details>
                <summary>
                  <span>
                    Does mobile include extra free contact reveals?
                  </span>
                  <i className="ph ph-plus" />
                </summary>
                <p>
                  No. The planned native experience must preserve contact reveal
                  rules and usage accounting across devices, so a reveal on your
                  phone counts against the same allowance as one on the web.
                </p>
              </details>
              <details>
                <summary>
                  <span>
                    Will the app send my selected contacts automatically?
                  </span>
                  <i className="ph ph-plus" />
                </summary>
                <p>
                  No. HubSpot, Salesforce, Smartlead and Instantly are priority
                  destinations, but direct mobile delivery is not advertised as
                  live.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* ── Explore more ── */}
      <section className="idn-sec idn-more-sec">
        <div className="wrap">
          <h2>Explore more of NPIMARK</h2>
          <div className="idn-more">
            <Link href="/idn-data">
              <span className="idn-more-ic">
                <i className="ph-duotone ph-tree-structure" />
              </span>
              <span>IDN &amp; health system intelligence</span>
              <i className="ph ph-arrow-up-right idn-more-go" />
            </Link>
            <Link href="/pbm-data">
              <span className="idn-more-ic">
                <i className="ph-duotone ph-handshake" />
              </span>
              <span>PBMs &amp; payer relationships</span>
              <i className="ph ph-arrow-up-right idn-more-go" />
            </Link>
            <Link href="/docs/mcp">
              <span className="idn-more-ic">
                <i className="ph-duotone ph-robot" />
              </span>
              <span>NPIMARK for AI assistants</span>
              <i className="ph ph-arrow-up-right idn-more-go" />
            </Link>
            <Link href="/ehr-data">
              <span className="idn-more-ic">
                <i className="ph-duotone ph-desktop-tower" />
              </span>
              <span>EHR &amp; EMR intelligence</span>
              <i className="ph ph-arrow-up-right idn-more-go" />
            </Link>
          </div>
        </div>
      </section>

      <NewDesignCta />
      <DarkFooter />
      <NewDesignScripts />
      <Script
        src="https://unpkg.com/@phosphor-icons/web@2.1.1"
        strategy="beforeInteractive"
      />
    </main>
  );
}

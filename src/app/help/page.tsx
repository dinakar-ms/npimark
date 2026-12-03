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
  title: "Help and FAQ — NPImark Provider Data",
  description:
    "How reveals, plan limits, search filters, email trust tiers, suppression, API keys, exports, accounts and contracted contact data actually work.",
  alternates: { canonical: "/help" },
  openGraph: socialCard(
    "/help",
    "Help and FAQ — NPImark Provider Data",
    "How reveals, limits, filters, trust tiers, suppression, keys and exports work.",
  ),
};

export default function HelpPage() {
  return (
    <>
      <main className="nd-help nd-home">
        <div className="hero2 hp-top">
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

          <section className="hp-hero">
            <div className="wrap">
              <div className="hp-banner">
                <span className="hp-grid" aria-hidden="true" />
                <div className="hp-copy">
                  <div className="hp-pill"><i />Nine answers · No sign in needed to read them</div>
                  <h1>How this works, <span className="sp-hl">in plain words.</span></h1>
                  <p className="hp-sub">Everything below is how the platform actually behaves, not how a brochure would like it to. Where the honest answer is a limit, an absence or a refusal, it says so — because the version you find out later is the expensive one.</p>
                  <div className="hp-chips">
                    <a href="#sa-0" data-open="sa-0">What is a reveal?</a>
                    <a href="#sa-1" data-open="sa-1">What happens when I reach a plan limit?</a>
                    <a href="#sa-2" data-open="sa-2">What is the difference between a classification and a specialization?</a>
                    <a href="#sa-3" data-open="sa-3">How do I get my own details removed?</a>
                    <a href="#sa-4" data-open="sa-4">Are home address and cell phone available?</a>
                  </div>
                </div>
                <div className="hp-art" aria-hidden="true">
                  <span className="hp-q q1">?</span><span className="hp-q q2">?</span><span className="hp-q q3">?</span>
                  <div className="hp-ask"><i className="ph ph-magnifying-glass" /><span id="hpTyped" /><b className="hp-caret" /></div>
                  <div className="hp-ans">
                    <div className="hp-ans-h"><span className="hp-ans-ic"><i className="ph-fill ph-lightbulb" /></span><span><b>Straight answer</b><em>Help center</em></span></div>
                    <span className="hp-line l1" /><span className="hp-line l2" /><span className="hp-line l3" />
                    <div className="hp-ans-tags"><span className="tag tag-ok">Limit stated</span><span className="tag tag-lock">No sign in</span></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="hp-sec hp-center-sec">
          <div className="wrap">
            <div className="hp-center">
              <div className="hp-center-head">
                <div>
                  <div className="sp-kicker">NPImark help center</div>
                  <h2>What would you like to do?</h2>
                </div>
                <label className="hp-search">
                  <span className="hp-search-l">Search how-to answers</span>
                  <span className="hp-search-box"><i className="ph ph-magnifying-glass" /><input type="search" id="hpFind" placeholder="Try contact reveals, exports, or API keys" autoComplete="off" /></span>
                </label>
              </div>
              <p className="hp-count" aria-live="polite"><b id="hpCount">11</b> matching answers</p>
              <div className="hp-howto" id="hpHowto">
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-magnifying-glass" /></span><span className="hp-h-q">How do I start a provider search?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Open Search — no account needed. Type a name, an NPI, a specialty or a place, then narrow with the filters for specialty, state, city and ZIP.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-git-fork" /></span><span className="hp-h-q">Why does a specialty match a different primary specialty?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>A provider can file several taxonomies. A search matches any of them, while the record shows the one marked primary, so the two can differ.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-eye" /></span><span className="hp-h-q">How do contact reveals work?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Signed-in customers on an eligible plan open a work email one provider at a time. Each reveal counts against your allowance and is written to an audit log.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-gauge" /></span><span className="hp-h-q">Where can I see my plan and remaining allowance?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>In your account, under Plan. It shows each metered allowance, what you have used and when it resets.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-export" /></span><span className="hp-h-q">How do I export a list or match my own file?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Build a list, check the row count, then export it in the column set your CRM expects. To match your own file, upload it and get your columns back with the fields you asked for added.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-key" /></span><span className="hp-h-q">How do API keys and permissions work?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Create a key in your account and give it only the scopes it needs. Each key has a per-minute pace and a monthly quota, both reported in the response headers.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-user-plus" /></span><span className="hp-h-q">How do I give a teammate access?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Invite them from your account by email. Seats belong to the account, and only the owner can change billing.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-shield-check" /></span><span className="hp-h-q">How do I protect my sign-in?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Turn on two-step sign-in in your account settings, and sign out other sessions from the same page if you see one you do not recognize.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-seal-check" /></span><span className="hp-h-q">What do email trust tiers mean?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Every work email is scored trusted, probable, doubtful or rejected, with the date it was checked. An address that has not been scored is treated as unusable.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-user-minus" /></span><span className="hp-h-q">How do I request removal of my information?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Use Remove my information. The removal applies to search, pages, counts, exports, append and the API, for every customer, and holds through every refresh.</p></details>
                <details className="hp-h"><summary><span className="hp-h-ic"><i className="ph-duotone ph-device-mobile" /></span><span className="hp-h-q">Are cell phones and home addresses included?</span><i className="ph ph-caret-down hp-h-c" /></summary><p>Only under a signed contract with a stated permissible use, matched to the named provider and revealed one at a time. They are never in an export or a list.</p></details>
              </div>
              <p className="hp-empty" id="hpEmpty" hidden>No how-to answer matches that. Try fewer words, or browse the guides below.</p>
              <p className="hp-assist"><i className="ph-duotone ph-sparkle" /><span><Link href="/mcp">Ask the assistant</Link> after signing in, or browse the guides below.</span></p>
            </div>
          </div>
        </section>

        <section className="hp-sec hp-tint">
          <div className="wrap">
            <div className="hp-head">
              <div><div className="sp-kicker">Pick your question</div><h2>Nine pages, one question each.</h2></div>
            </div>
            <div className="hp-nine">
              <Link className="hp-n" href="/help/reveals"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-eye" /></span><span className="hp-n-num">01</span></span><h3>Reveals</h3><p>What a reveal is, what it costs, when it is free, and why a refused reveal is never counted.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/plans-and-limits"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-gauge" /></span><span className="hp-n-num">02</span></span><h3>Plans and limits</h3><p>The four things every plan meters, how to see what you have left, and what happens when one runs out.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/search-and-filters"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-funnel" /></span><span className="hp-n-num">03</span></span><h3>Search and filters</h3><p>How the filters combine, and the difference between a classification and a specialization.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/email-trust"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-seal-check" /></span><span className="hp-n-num">04</span></span><h3>Email trust tiers</h3><p>What trusted, probable, doubtful and rejected mean, and what an unscored address counts as.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/suppression"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-user-minus" /></span><span className="hp-n-num">05</span></span><h3>Suppression and removal</h3><p>How an opt-out is applied everywhere, why nothing is deleted, and how someone gets removed.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/api-keys"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-key" /></span><span className="hp-n-num">06</span></span><h3>API keys</h3><p>Scopes, the per-minute pace, the monthly quota, the headers that report both, and where the reference is.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/exports-and-append"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-file-arrow-down" /></span><span className="hp-n-num">07</span></span><h3>Exports and append</h3><p>What lands in a file, how rows are counted, how your own file is matched, and how files are marked.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/accounts"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-users" /></span><span className="hp-n-num">08</span></span><h3>Accounts and sign-in</h3><p>Seats and invitations, two-step sign-in, signing other sessions out, and who can change billing.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
              <Link className="hp-n" href="/help/premium-contact-data"><span className="hp-n-top"><span className="hp-n-ic"><i className="ph-duotone ph-house-line" /></span><span className="hp-n-num">09</span></span><h3>Home address and cell</h3><p>The contracted product: how it is matched, what the confidence score means, and where it never appears.</p><span className="hp-n-go">Read the guide<i className="ph ph-arrow-right" /></span></Link>
            </div>
          </div>
        </section>

        <section className="hp-sec">
          <div className="wrap hp-short-wrap">
            <div className="hp-short-l">
              <div className="sp-kicker">Asked most often</div>
              <h2>The short answers.</h2>
              <div className="hp-big-q" aria-hidden="true">?</div>
            </div>
            <div className="hp-faq">
              <details id="sa-0"><summary><span className="hp-faq-n">01</span><span>What is a reveal?</span><i className="ph ph-plus" /></summary><p>Opening one contact detail — a work email — for one provider. It is counted against your plan allowance and written to an audit log. A reveal that is refused, because nothing usable is on file, is never counted.</p></details>
              <details id="sa-1"><summary><span className="hp-faq-n">02</span><span>What happens when I reach a plan limit?</span><i className="ph ph-plus" /></summary><p>The action that would go over the limit is refused, and nothing is counted for it. Everything else keeps working, and your plan page shows what is left and when it resets.</p></details>
              <details id="sa-2"><summary><span className="hp-faq-n">03</span><span>What is the difference between a classification and a specialization?</span><i className="ph ph-plus" /></summary><p>A classification is the broader heading in the provider taxonomy; a specialization sits beneath it. Asking for a classification matches every specialization beneath it, while asking for a specialization matches only that one.</p></details>
              <details id="sa-3"><summary><span className="hp-faq-n">04</span><span>How do I get my own details removed?</span><i className="ph ph-plus" /></summary><p>Use Remove my information. The record is marked rather than deleted, so the removal applies to search, pages, counts, exports, append and the API, for every customer, and keeps holding through the weekly rebuild.</p></details>
              <details id="sa-4"><summary><span className="hp-faq-n">05</span><span>Are home address and cell phone available?</span><i className="ph ph-plus" /></summary><p>Only as a contracted product with a stated permissible use. They are matched to the named provider, revealed one at a time, and never appear in an export or a list.</p></details>
            </div>
          </div>
        </section>

        <section className="hp-sec hp-else-sec">
          <div className="wrap">
            <div className="sp-kicker">Elsewhere on the site</div>
            <h2>Where the rest of the answers live.</h2>
            <div className="hp-else">
              <Link className="hp-e" href="/pricing"><span className="hp-e-ic"><i className="ph-duotone ph-tag" /></span><span className="hp-e-t">Pricing<i className="ph ph-arrow-up-right" /></span><span className="hp-e-p">The plans, what each one includes, and the allowances behind the limits described here.</span></Link>
              <Link className="hp-e" href="/data"><span className="hp-e-ic"><i className="ph-duotone ph-database" /></span><span className="hp-e-t">What is in the data<i className="ph ph-arrow-up-right" /></span><span className="hp-e-p">The fields a record carries, how often each is refreshed, and what the platform does not hold at all.</span></Link>
              <Link className="hp-e" href="/docs/api"><span className="hp-e-ic"><i className="ph-duotone ph-code" /></span><span className="hp-e-t">API reference<i className="ph ph-arrow-up-right" /></span><span className="hp-e-p">Every endpoint, the scopes each needs, and the headers that report your pace and your quota.</span></Link>
              <Link className="hp-e" href="/status"><span className="hp-e-ic"><i className="ph-duotone ph-pulse" /></span><span className="hp-e-t">Platform status<i className="ph ph-arrow-up-right" /></span><span className="hp-e-p">Whether search, reveals, exports and the API are working right now — the page to check before writing to us about something being slow.</span></Link>
              <Link className="hp-e" href="/remove-my-information"><span className="hp-e-ic"><i className="ph-duotone ph-user-minus" /></span><span className="hp-e-t">Remove my information<i className="ph ph-arrow-up-right" /></span><span className="hp-e-p">For a healthcare professional who wants their own details taken out.</span></Link>
              <Link className="hp-e" href="/terms"><span className="hp-e-ic"><i className="ph-duotone ph-scales" /></span><span className="hp-e-t">Terms and Privacy<i className="ph ph-arrow-up-right" /></span><span className="hp-e-p">What you agree to, and what we do with what we hold. Help explains; those two govern.</span></Link>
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
      <script dangerouslySetInnerHTML={{ __html: `
        document.body.addEventListener('input', function(e) {
          if (e.target.id !== 'hpFind') return;
          var v = e.target.value.trim().toLowerCase();
          var n = 0;
          document.querySelectorAll('.hp-h').forEach(function(d) {
            var q = d.querySelector('.hp-h-q');
            var txt = (q ? q.textContent : '').toLowerCase();
            var on = !v || txt.indexOf(v) !== -1;
            d.style.display = on ? '' : 'none';
            if (on) n++;
          });
          var cnt = document.getElementById('hpCount');
          if (cnt) cnt.textContent = String(n);
          var empty = document.getElementById('hpEmpty');
          if (empty) empty.hidden = n > 0;
        });
        document.body.addEventListener('click', function(e) {
          var chip = e.target.closest('[data-open]');
          if (!chip) return;
          e.preventDefault();
          var id = chip.getAttribute('data-open');
          var det = document.getElementById(id);
          if (det) { det.open = true; det.scrollIntoView({behavior:'smooth', block:'center'}); }
        });
      `}} />
    </>
  );
}

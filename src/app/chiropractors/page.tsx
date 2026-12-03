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
  title: "Chiropractor data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/chiropractors" },
  openGraph: socialCard(
    "/chiropractors",
    "Chiropractor data — NPImark Provider Data",
    "Every practicing chiropractor in the country, clinic by clinic.",
  ),
};

export default function ChiropractorsPage() {
  return (
    <>
      <main className="nd-chiropractors nd-home">
        <div className="hero2 py-top">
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

          <section className="py-hero">
            <div className="wrap">
              <div className="py-banner">
                <div className="py-photo dent" aria-hidden="true">
                  <div className="dn-art ch">
                    <span className="dn-ring r1" /><span className="dn-ring r2" /><span className="dn-ring r3" />
                    <span className="ch-spine" aria-hidden="true"><i style={{ "--i": 0 } as React.CSSProperties} /><i style={{ "--i": 1 } as React.CSSProperties} /><i style={{ "--i": 2 } as React.CSSProperties} /><i style={{ "--i": 3 } as React.CSSProperties} /><i style={{ "--i": 4 } as React.CSSProperties} /><i style={{ "--i": 5 } as React.CSSProperties} /><i style={{ "--i": 6 } as React.CSSProperties} /><i style={{ "--i": 7 } as React.CSSProperties} /><i style={{ "--i": 8 } as React.CSSProperties} /></span>
                    <span className="dn-orb o1"><i className="ph-fill ph-storefront" /></span>
                    <span className="dn-orb o2"><i className="ph-fill ph-user" /></span>
                    <span className="dn-orb o3"><i className="ph-fill ph-map-pin" /></span>
                    <span className="dn-orb o4"><i className="ph-fill ph-crown-simple" /></span>
                  </div>
                  <span className="py-chip c1"><i className="ph-fill ph-crown-simple" /><span><b>Owner-clinician</b><em>one decision maker</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-map-pin" /><span><b>Clinic moved</b><em>dated change event</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-phone" /><span><b>Practice phone</b><em>confirmed weekly</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Chiropractor data, <span className="sp-hl">clinic by clinic.</span></h1>
                  <p className="sp-sub">Every practicing chiropractor in the country, with the clinic each one files, the specialization they practice and the state they are licensed in — a profession of small owner-operated businesses, which is exactly why a current address matters.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Chiropractors</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>166,988</b><span>chiropractors on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>17,388</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>166,965</b><span>with a practice phone</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-list-bullets" /></span><b>1</b><span>profession, each with its own list</span></div>
              </div>
            </div>
          </section>
        </div>

        <section className="py-sec">
          <div className="wrap">
            <div className="sp-kicker">What you can do with it</div>
            <h2>Built for the work, not just the lookup.</h2>
            <div className="py-built">
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-crown-simple" /></span><div><h3>Sell to an owner who is also the clinician</h3><p>In most of this profession the person adjusting patients is the person who signs for the table, the software and the lease. One record is both the clinical and the commercial decision maker, which makes the list unusually efficient to work.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-map-pin-line" /></span><div><h3>Reach a clinic that has moved</h3><p>Small practices relocate, rebrand and split more often than institutions do. Practice address and phone are refreshed weekly and each carries the date it was confirmed, and a move between cities is available as a dated change event rather than a silent overwrite.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-target" /></span><div><h3>Target a specialization</h3><p>Sports, orthopedic, rehabilitation, neurology and chiropractic radiology are filed distinctly. That is the difference between everybody in the profession and the subset who buy imaging, rehab equipment or a particular certification.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-map-trifold" /></span><div><h3>Build a territory list you can check</h3><p>Filter by state, city, ZIP or a radius and see the count before you buy anything. The same counts are published per state, so a territory can be sized without an account.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Chiropractic specialization</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Clinic and practice owner</li>
                <li><i className="ph-bold ph-funnel-simple" />Solo practitioner or organization</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or inactive</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-person-simple" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Chiropractors</span><span className="py-spec-c">166,988</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Rehabilitation (Chiropractor)</span><span className="py-spec-c">3,495</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Sports Physician (Chiropractor)</span><span className="py-spec-c">3,221</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Nutrition (Chiropractor)</span><span className="py-spec-c">1,495</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Orthopedic (Chiropractor)</span><span className="py-spec-c">1,412</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Neurology (Chiropractor)</span><span className="py-spec-c">1,223</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Internist (Chiropractor)</span><span className="py-spec-c">504</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Independent Medical Examiner (Chiropractor)</span><span className="py-spec-c">490</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Occupational Health (Chiropractor)</span><span className="py-spec-c">378</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Pediatric Chiropractor (Chiropractor)</span><span className="py-spec-c">337</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                </ul>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Chiropractors in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Chiropractors in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Chiropractors in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">In plain English</div><h2>What each of these professions actually is.</h2></div>
              <p>Reference pages for people about to buy data about a profession: what the work is, how its people qualify, where they practice, and what the letters after their name mean.</p>
            </div>
            <div className="py-gl">
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a chiropractor (DC)?</h3><p>Manual musculoskeletal practice, portal of entry in every state, almost entirely small business.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What does DC stand for?</h3><p>Doctor of Chiropractic - portal of entry, and no prescribing anywhere.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-list-numbers" /></span><h3>The chiropractor list</h3><p>National and state counts, refreshed nightly, with the email and phone coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/therapy"><span className="py-d-ic"><i className="ph-duotone ph-person-simple-walk" /></span><h3>Physical therapists</h3><p>The profession chiropractors most often share a building and a referral with.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-footprints" /></span><h3>Podiatrists</h3><p>Another owner-operated clinical profession, counted the same way.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/directory"><span className="py-d-ic"><i className="ph-duotone ph-text-aa" /></span><h3>Browse A to Z</h3><p>Every provider by name, one letter at a time.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>How many chiropractors are covered?</span><i className="ph ph-plus" /></summary><p>166,988 chiropractors are on record, with national and state counts published on the list pages and refreshed nightly.</p></details>
              <details name="faq"><summary><span>Can I tell a clinic from a practitioner?</span><i className="ph ph-plus" /></summary><p>Yes. Solo practitioner or organization is one of the filters, and each chiropractor carries the clinic they file and its practice owner.</p></details>
              <details name="faq"><summary><span>Do you have specializations?</span><i className="ph ph-plus" /></summary><p>Yes. Sports, orthopedic, rehabilitation, neurology, nutrition, pediatric and the other chiropractic specializations are filed distinctly and counted separately.</p></details>
              <details name="faq"><summary><span>What contact details can I get?</span><i className="ph ph-plus" /></summary><p>166,965 have a practice phone and 17,388 a confirmed work email. Work email is less common in this profession than in larger organizations, which is why the practice phone and a current address matter.</p></details>
              <details name="faq"><summary><span>Do you flag anyone who should not be contacted?</span><i className="ph ph-plus" /></summary><p>Yes. When a provider asks to be left alone, the removal applies to search, pages, counts, exports, append and the API, for every customer, and survives the weekly refresh.</p></details>
              <details name="faq"><summary><span>Can I append to a list I already have?</span><i className="ph ph-plus" /></summary><p>Yes. Upload your list and get back your own columns, in your own order, with the fields you asked for added.</p></details>
            </div>
          </div>
        </section>

        <section className="py-sec py-final-sec">
          <div className="wrap">
            <div className="py-final">
              <div className="py-final-copy">
                <h2>Search it now, free.</h2>
                <p>Create an account to reveal contact details, export a list, or pull the same records through the API.</p>
                <div className="py-btns"><Link className="py-btn solid" href="/#cta">Get started</Link><Link className="py-btn line" href="/lists">Browse the lists</Link></div>
              </div>
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-person-simple" /></span></div>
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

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
  title: "Healthcare professional data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/healthcare-professionals" },
  openGraph: socialCard(
    "/healthcare-professionals",
    "Healthcare professional data — NPImark Provider Data",
    "HCP data across every profession, in one place.",
  ),
};

export default function HealthcareProfessionalsPage() {
  return (
    <>
      <main className="nd-hcp nd-home">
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
                <div className="py-photo hcp" aria-hidden="true">
                  <img src="/hero.webp" alt="" />
                  <span className="py-chip c1"><i className="ph-fill ph-users-four" /><span><b>9 professions</b><em>one record each</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-buildings" /><span><b>Organizations</b><em>linked to their staff</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-shield-check" /><span><b>Suppression</b><em>counted in every export</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>HCP data across every profession, <span className="sp-hl">in one place.</span></h1>
                  <p className="sp-sub">Physicians, nurses, dentists, pharmacists, therapists, behavioral health and the organizations they practice under — one record per professional, filterable by profession, specialty, location and employer.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/dentists">Dentists</Link>
                    <Link href="/pharmacists">Pharmacists</Link>
                    <Link href="/physical-occupational-therapists">Physical therapists</Link>
                    <Link href="/physical-occupational-therapists">Speech-language pathologists</Link>
                    <Link href="/mental-health-providers">Psychologists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>1,932,990</b><span>healthcare professionals on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>844,123</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>1,932,516</b><span>with a practice phone</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-list-bullets" /></span><b>9</b><span>professions, each with its own list</span></div>
              </div>
              <nav className="hcp-rail" aria-label="Browse by profession">
                <Link href="/physicians"><span><i className="ph-duotone ph-stethoscope" /></span>Physicians</Link>
                <Link href="/nurses"><span><i className="ph-duotone ph-first-aid" /></span>Nurses &amp; NPs</Link>
                <Link href="/nps-pas"><span><i className="ph-duotone ph-prescription" /></span>NPs &amp; PAs</Link>
                <Link href="/dentists"><span><i className="ph-duotone ph-tooth" /></span>Dentists</Link>
                <Link href="/mental-health-providers"><span><i className="ph-duotone ph-brain" /></span>Mental health</Link>
                <Link href="/pharmacists"><span><i className="ph-duotone ph-pill" /></span>Pharmacists</Link>
                <Link href="/physical-occupational-therapists"><span><i className="ph-duotone ph-person-simple-walk" /></span>PT, OT &amp; speech</Link>
                <Link href="/optometrists-ophthalmologists"><span><i className="ph-duotone ph-eye" /></span>Eye care</Link>
                <Link href="/chiropractors"><span><i className="ph-duotone ph-person-simple" /></span>Chiropractors</Link>
                <Link href="/podiatrists"><span><i className="ph-duotone ph-footprints" /></span>Podiatrists</Link>
              </nav>
            </div>
          </section>
        </div>

        <section className="py-sec">
          <div className="wrap">
            <div className="sp-kicker">What you can do with it</div>
            <h2>Built for the work, not just the lookup.</h2>
            <div className="py-built">
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-users-four" /></span><div><h3>Sell to a whole profession</h3><p>Dental, pharmacy, vision, behavioral health and rehab each have their own taxonomies and their own buying centers. Each is addressable on its own terms rather than as a slice of a physician file.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-buildings" /></span><div><h3>Reach the organization, not only the person</h3><p>Practices, clinics, pharmacies, laboratories and facilities carry their own records, with the professionals who practice under them linked to them.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-stack" /></span><div><h3>Mix professions in one list</h3><p>A campaign aimed at a clinic usually needs the physician, the nurse practitioner and the practice manager. One search, one export, one set of suppression rules.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-shield-check" /></span><div><h3>Keep it lawful and provable</h3><p>A suppressed value is left out of your file and counted in the result, and every export is logged with its row count — so what you sent can be explained later.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Profession and specialty</li>
                <li><i className="ph-bold ph-funnel-simple" />Individual or organization</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Employer, group and facility</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Program standing</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-users-four" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/dentists"><span className="py-spec-n">Dentists</span><span className="py-spec-c">386,747</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/pharmacists"><span className="py-spec-n">Pharmacists</span><span className="py-spec-c">334,290</span><span className="py-spec-bar"><i style={{ width: "86%" }} /></span></Link></li>
                  <li><Link href="/physical-occupational-therapists"><span className="py-spec-n">Physical therapists</span><span className="py-spec-c">325,153</span><span className="py-spec-bar"><i style={{ width: "84%" }} /></span></Link></li>
                  <li><Link href="/physical-occupational-therapists"><span className="py-spec-n">Speech-language pathologists</span><span className="py-spec-c">220,612</span><span className="py-spec-bar"><i style={{ width: "57%" }} /></span></Link></li>
                  <li><Link href="/mental-health-providers"><span className="py-spec-n">Psychologists</span><span className="py-spec-c">185,335</span><span className="py-spec-bar"><i style={{ width: "48%" }} /></span></Link></li>
                  <li><Link href="/dentists"><span className="py-spec-n">General dentists</span><span className="py-spec-c">182,056</span><span className="py-spec-bar"><i style={{ width: "47%" }} /></span></Link></li>
                  <li><Link href="/physical-occupational-therapists"><span className="py-spec-n">Occupational therapists</span><span className="py-spec-c">171,082</span><span className="py-spec-bar"><i style={{ width: "44%" }} /></span></Link></li>
                  <li><Link href="/chiropractors"><span className="py-spec-n">Chiropractors</span><span className="py-spec-c">167,096</span><span className="py-spec-bar"><i style={{ width: "43%" }} /></span></Link></li>
                  <li><Link href="/optometrists-ophthalmologists"><span className="py-spec-n">Optometrists</span><span className="py-spec-c">100,678</span><span className="py-spec-bar"><i style={{ width: "26%" }} /></span></Link></li>
                  <li><Link href="/mental-health-providers"><span className="py-spec-n">Clinical (Psychologist)</span><span className="py-spec-c">84,061</span><span className="py-spec-bar"><i style={{ width: "22%" }} /></span></Link></li>
                </ul>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Dentists in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Dentists in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Dentists in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a registered dietitian?</h3><p>The credentialled nutrition profession - and why nutritionist is not a reliable filter.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-list-dashes" /></span><h3>All lists</h3><p>Every profession and specialty, with counts you can see before you sign up.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/leadership"><span className="py-d-ic"><i className="ph-duotone ph-crown-simple" /></span><h3>Who runs healthcare organizations</h3><p>Executives, administrators and owners, counted by role and state.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/systems"><span className="py-d-ic"><i className="ph-duotone ph-hospital" /></span><h3>Facilities</h3><p>Hospitals, nursing homes, hospices, home health and dialysis, by state and town.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/directory"><span className="py-d-ic"><i className="ph-duotone ph-text-aa" /></span><h3>Browse A to Z</h3><p>Providers and organizations by name.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>What counts as an HCP here?</span><i className="ph ph-plus" /></summary><p>Any individual provider with a national provider identifier outside the physician file: dentists, pharmacists, nurses, therapists, behavioral health, eye care, chiropractic, podiatry and the rest. Physicians have their own page.</p></details>
              <details name="faq"><summary><span>Can I search organizations as well as people?</span><i className="ph ph-plus" /></summary><p>Yes. Practices, clinics, pharmacies, laboratories and facilities carry their own records, and individual or organization is one of the filters.</p></details>
              <details name="faq"><summary><span>How is the data kept current?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed.</p></details>
              <details name="faq"><summary><span>What contact data is available?</span><i className="ph ph-plus" /></summary><p>921,933 have a confirmed work email and 1,929,699 a practice phone. Each work email carries a trust tier, and contact details are revealed to signed-in customers on an eligible plan.</p></details>
              <details name="faq"><summary><span>Can I try it before paying?</span><i className="ph ph-plus" /></summary><p>Yes. Search is open without an account, and counts per profession and per state are published on the list pages before you sign up.</p></details>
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
              <div className="py-final-img" aria-hidden="true"><img src="/hero.webp" alt="" /></div>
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

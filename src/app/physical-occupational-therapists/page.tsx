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
  title: "Physical, occupational and speech therapy data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/physical-occupational-therapists" },
  openGraph: socialCard(
    "/physical-occupational-therapists",
    "Physical, occupational and speech therapy data — NPImark Provider Data",
    "Physical therapists, occupational therapists and speech-language pathologists — by specialization, state and employer.",
  ),
};

export default function TherapyPage() {
  return (
    <>
      <main className="nd-therapy nd-home">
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
                  <div className="dn-art tx">
                    <span className="dn-ring r1" /><span className="dn-ring r2" /><span className="dn-ring r3" />
                    <span className="tx-orbit"><span className="tx-node pt"><i className="ph-fill ph-person-simple-walk" /></span><span className="tx-node ot"><i className="ph-fill ph-hand" /></span><span className="tx-node slp"><i className="ph-fill ph-chat-centered-text" /></span></span>
                    <span className="dn-tooth tx-core"><i className="ph-fill ph-heartbeat" /></span>
                    <span className="dn-orb o1"><i className="ph-fill ph-house-line" /></span>
                    <span className="dn-orb o4"><i className="ph-fill ph-buildings" /></span>
                  </div>
                  <span className="py-chip c1"><i className="ph-fill ph-person-simple-walk" /><span><b>Physical therapy</b><em>325,153 on record</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-hand" /><span><b>Occupational therapy</b><em>171,082 on record</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-chat-centered-text" /><span><b>Speech-language</b><em>220,612 on record</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Physical, occupational <span className="sp-hl">and speech therapy data.</span></h1>
                  <p className="sp-sub">Physical therapists, occupational therapists and speech-language pathologists — outpatient clinics, hospital departments, schools, home health and skilled nursing — by specialization, state and employer, with the date every field was last confirmed.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Physical therapists</Link>
                    <Link href="/lists">Speech-language pathologists</Link>
                    <Link href="/lists">Occupational therapists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>716,847</b><span>therapists on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>233,607</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>716,685</b><span>with a practice phone</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-list-bullets" /></span><b>3</b><span>professions, each with its own list</span></div>
              </div>
            </div>
          </section>
        </div>

        <section className="py-sec">
          <div className="wrap">
            <div className="sp-kicker">What you can do with it</div>
            <h2>Built for the work, not just the lookup.</h2>
            <div className="py-built">
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-barbell" /></span><div><h3>Sell equipment to the site, training to the clinician</h3><p>Tables, modalities and gait technology are bought by a clinic or a department; courses, certifications and documentation tools are bought by the therapist. Both sides are here and linked, so you can address whichever one holds the budget.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-funnel" /></span><div><h3>Reach one discipline, not all three</h3><p>A dysphagia product is nothing to a physical therapist, and a gait trainer is nothing to a speech-language pathologist. Each discipline is its own heading, and the specializations beneath them — hand therapy, pediatrics, neurology, sports — narrow it further.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-house-line" /></span><div><h3>Follow therapy into the settings it happens in</h3><p>Much of this work is not in an outpatient clinic at all: it is in home health, skilled nursing, schools and hospital departments. Therapists are reconciled to the organizations and certified facilities they work for, so you can target by setting.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-clipboard-text" /></span><div><h3>Staff a clinic or a contract</h3><p>Filter by discipline, state and employer to see who is practicing in a territory before you promise coverage on a contract — and keep an existing roster current by uploading it and getting the changed fields back.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Therapy discipline and specialization</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Clinic, hospital, school or agency employer</li>
                <li><i className="ph-bold ph-funnel-simple" />Individual or practice</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or inactive</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-heartbeat" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists" className="pt"><span className="py-spec-n">Physical therapists</span><span className="py-spec-c">325,153</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists" className="slp"><span className="py-spec-n">Speech-language pathologists</span><span className="py-spec-c">220,612</span><span className="py-spec-bar"><i style={{ width: "68%" }} /></span></Link></li>
                  <li><Link href="/lists" className="ot"><span className="py-spec-n">Occupational therapists</span><span className="py-spec-c">171,082</span><span className="py-spec-bar"><i style={{ width: "53%" }} /></span></Link></li>
                  <li><Link href="/lists" className="ot"><span className="py-spec-n">Pediatrics (Occupational Therapist)</span><span className="py-spec-c">17,257</span><span className="py-spec-bar"><i style={{ width: "5%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pt"><span className="py-spec-n">Orthopedic (Physical Therapist)</span><span className="py-spec-c">12,547</span><span className="py-spec-bar"><i style={{ width: "4%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pt"><span className="py-spec-n">Pediatrics (Physical Therapist)</span><span className="py-spec-c">7,620</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists" className="ot"><span className="py-spec-n">Hand (Occupational Therapist)</span><span className="py-spec-c">3,517</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="ot"><span className="py-spec-n">Physical Rehabilitation (Occupational Therapist)</span><span className="py-spec-c">2,747</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pt"><span className="py-spec-n">Geriatrics (Physical Therapist)</span><span className="py-spec-c">2,234</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pt"><span className="py-spec-n">Neurology (Physical Therapist)</span><span className="py-spec-c">1,256</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                </ul>
                <p className="npa-key"><span><i className="pt" />Physical therapy</span><span><i className="ot" />Occupational therapy</span><span><i className="slp" />Speech-language</span></p>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Physical therapists in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Physical therapists in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Physical therapists in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a physical therapist (PT)?</h3><p>Movement and function, doctoral entry, and mostly clinic chains rather than individuals.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What is an occupational therapist?</h3><p>The everyday tasks profession, and why occupation does not mean employment.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">03</span><div><h3>What is a speech-language pathologist?</h3><p>More than speech - and a profession whose largest employer is the school system.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">04</span><div><h3>What does PT stand for?</h3><p>Physical therapist - the license, with the doctorate usually beside it.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">05</span><div><h3>What does OT stand for?</h3><p>Occupational therapist - and why occupation does not mean employment.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-person-simple-walk" /></span><h3>Physical therapists</h3><p>National and state counts, refreshed nightly, with the contact coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-hand" /></span><h3>Occupational therapists</h3><p>The same for occupational therapy, including the hand and pediatric specializations.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-chat-centered-text" /></span><h3>Speech-language pathologists</h3><p>Counted on their own, which is how school and clinic buyers ask for them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-house-line" /></span><h3>Home health agencies</h3><p>Where a large share of therapy visits happen: every certified agency by state and town.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>Which therapy professions are on this page?</span><i className="ph ph-plus" /></summary><p>Physical therapists, occupational therapists and speech-language pathologists. Each discipline is its own heading with its own list, and the specializations beneath them are counted separately.</p></details>
              <details name="faq"><summary><span>Can I filter to hand therapy, pediatrics or sports?</span><i className="ph ph-plus" /></summary><p>Yes. Therapy discipline and specialization is one of the filters, so you can narrow to hand, pediatric, orthopedic, neurology, geriatric or sports specializations.</p></details>
              <details name="faq"><summary><span>Do you cover school-based therapists?</span><i className="ph ph-plus" /></summary><p>Therapists are reconciled to the organizations they work for, and school is one of the employer types you can filter by.</p></details>
              <details name="faq"><summary><span>Can I see the clinic as well as the clinician?</span><i className="ph ph-plus" /></summary><p>Yes. Therapists are linked to the clinics, hospital departments, agencies and certified facilities they work for, and you can filter to individuals or practices.</p></details>
              <details name="faq"><summary><span>What contact data comes with it?</span><i className="ph ph-plus" /></summary><p>233,607 have a confirmed work email and 716,685 a practice phone. Each work email carries a trust tier, and contact details are revealed to signed-in customers on an eligible plan.</p></details>
              <details name="faq"><summary><span>How often does it change?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed.</p></details>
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
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-heartbeat" /></span></div>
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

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
  title: "Mental health provider data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/mental-health-providers" },
  openGraph: socialCard(
    "/mental-health-providers",
    "Mental health provider data — NPImark Provider Data",
    "Psychologists, licensed counselors and clinical social workers, by license type, state and practice.",
  ),
};

export default function MentalHealthPage() {
  return (
    <>
      <main className="nd-mental-health nd-home">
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
                  <img src="/hero-mental-health-provider.png" alt="" />
                  <span className="py-chip c1"><i className="ph-fill ph-identification-card" /><span><b>License type</b><em>own filter</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-house-line" /><span><b>Solo practice</b><em>address on file</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-calendar-check" /><span><b>Last confirmed</b><em>on every field</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Mental health provider data, <span className="sp-hl">without the guesswork.</span></h1>
                  <p className="sp-sub">Psychologists, licensed counselors and clinical social workers, by license type, state and practice — the professions that carry most of the country&#39;s therapy hours and are hardest to reach, because most of them practice alone.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Counselors</Link>
                    <Link href="/lists">Social workers</Link>
                    <Link href="/lists">Psychologists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>1,414,302</b><span>mental health providers on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>764,010</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>1,414,021</b><span>with a practice phone</span></div>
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
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-door-open" /></span><div><h3>Reach clinicians who have no front desk</h3><p>Most of this population practices solo or in a two-person office, so there is no group switchboard to call and no corporate directory to buy. The record holds the practice address and phone each clinician files, which is usually the only published route to them.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-identification-card" /></span><div><h3>Sell the right thing to the right license</h3><p>A prescribing psychiatrist, a testing psychologist, a counselor billing outpatient therapy and a clinical social worker in a hospital buy different software, take different training and carry different liability. Each is its own filter rather than one bucket.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-address-book" /></span><div><h3>Build a network directory that holds up</h3><p>Behavioral health directories rot faster than any other kind, because solo clinicians move offices and change status often. Every field carries the date it was last confirmed, and retired identifiers drop out of search instead of sitting there looking current.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-map-pin-area" /></span><div><h3>Cover a territory properly</h3><p>Filter by state, city, ZIP or a radius around a point to see who is actually within reach of a patient or a referral, then check the count before you commit a campaign to it.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />License type and clinical specialization</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Solo practice or group</li>
                <li><i className="ph-bold ph-funnel-simple" />Employer, clinic and facility</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or inactive</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-brain" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Counselors</span><span className="py-spec-c">720,682</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Social workers</span><span className="py-spec-c">508,285</span><span className="py-spec-bar"><i style={{ width: "71%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Clinical (Social Worker)</span><span className="py-spec-c">358,991</span><span className="py-spec-bar"><i style={{ width: "50%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Mental Health (Counselor)</span><span className="py-spec-c">332,896</span><span className="py-spec-bar"><i style={{ width: "46%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Psychologists</span><span className="py-spec-c">185,335</span><span className="py-spec-bar"><i style={{ width: "26%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Professional (Counselor)</span><span className="py-spec-c">164,041</span><span className="py-spec-bar"><i style={{ width: "23%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Addiction (Substance Use Disorder) (Counselor)</span><span className="py-spec-c">101,472</span><span className="py-spec-bar"><i style={{ width: "14%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Clinical (Psychologist)</span><span className="py-spec-c">83,932</span><span className="py-spec-bar"><i style={{ width: "12%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">School (Psychologist)</span><span className="py-spec-c">16,823</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Counseling (Psychologist)</span><span className="py-spec-c">9,699</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                </ul>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Counselors in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Counselors in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Counselors in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a psychiatrist?</h3><p>The prescribing profession in mental health, and how it is filed on the record.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What is a psychologist?</h3><p>The doctoral behavioral health profession, and the one that does formal assessment.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">03</span><div><h3>What is a licensed counselor?</h3><p>One classification, a dozen state titles - and why this entry stops where it does.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">04</span><div><h3>What is a clinical social worker?</h3><p>Therapy and the practical circumstances around it - and a very large licensed population.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">05</span><div><h3>What does LCSW stand for?</h3><p>Licensed clinical social worker - the license that allows independent therapy practice.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/physicians"><span className="py-d-ic"><i className="ph-duotone ph-pill" /></span><h3>Psychiatrists</h3><p>Counted on their own, because they are a physician specialty rather than a profession of their own.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-brain" /></span><h3>Psychologists</h3><p>National and state counts, refreshed nightly, with the contact coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-chats-circle" /></span><h3>Counsellors</h3><p>Licensed professional counselors, addiction counselors and the rest of the heading.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-hand-heart" /></span><h3>Social workers</h3><p>Clinical and non-clinical social work, counted separately by specialization.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>Are psychiatrists included?</span><i className="ph ph-plus" /></summary><p>Psychiatrists are counted on their own, because they are a physician specialty rather than a profession of their own. You will find them in the <Link href="/physicians">physician file</Link>.</p></details>
              <details name="faq"><summary><span>Which counseling and social work licenses are covered?</span><i className="ph ph-plus" /></summary><p>Licensed professional and mental health counselors, addiction counselors, clinical and non-clinical social workers, and clinical, school and counseling psychologists, each counted by specialization.</p></details>
              <details name="faq"><summary><span>Can I tell a clinical social worker from a school or case-management one?</span><i className="ph ph-plus" /></summary><p>Yes. Social work is counted separately by specialization, and license type and clinical specialization is one of the filters.</p></details>
              <details name="faq"><summary><span>How good is contact coverage for solo practices?</span><i className="ph ph-plus" /></summary><p>The record holds the practice address and phone each clinician files, which is usually the only published route to them. 764,010 have a confirmed work email and 1,414,021 a practice phone.</p></details>
              <details name="faq"><summary><span>Is there any patient or clinical information in here?</span><i className="ph ph-plus" /></summary><p>No. There is no patient information here, in any form. Records describe the clinician: license, specialty, location, employer and contact details.</p></details>
              <details name="faq"><summary><span>Can I get the same records through the API?</span><i className="ph ph-plus" /></summary><p>Yes. The same records are available through the <Link href="/docs/api">API</Link>, and you can also export a list or append fields to one you already have.</p></details>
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
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-brain" /></span></div>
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

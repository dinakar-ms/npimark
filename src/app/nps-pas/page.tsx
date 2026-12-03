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
  title: "Nurse practitioner and physician assistant data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/nps-pas" },
  openGraph: socialCard(
    "/nps-pas",
    "Nurse practitioner and physician assistant data — NPImark Provider Data",
    "The two professions that write a growing share of prescriptions and run a growing share of visits.",
  ),
};

export default function NpsPasPage() {
  return (
    <>
      <main className="nd-nps-pas nd-home">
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
                <div className="py-photo npa" aria-hidden="true">
                  <img src="/hero-nppa.png" alt="" />
                  <span className="py-chip c1"><i className="ph-fill ph-prescription" /><span><b>Prescribing role</b><em>NP or PA</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-certificate" /><span><b>Certification area</b><em>on the record</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-storefront" /><span><b>Clinic</b><em>billing organization</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Nurse practitioners and physician assistants, <span className="sp-hl">in one file.</span></h1>
                  <p className="sp-sub">The two professions that write a growing share of prescriptions and run a growing share of visits — filed under their own headings rather than under medicine, which is why a physician list misses them. Searchable by specialty, state, employer and prescribing role.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Nurse practitioners</Link>
                    <Link href="/lists">Physician assistants</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>793,049</b><span>nps and pas on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>647,574</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>792,890</b><span>with a practice phone</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-list-bullets" /></span><b>2</b><span>professions, each with its own list</span></div>
              </div>
            </div>
          </section>
        </div>

        <section className="py-sec">
          <div className="wrap">
            <div className="sp-kicker">What you can do with it</div>
            <h2>Built for the work, not just the lookup.</h2>
            <div className="py-built">
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-prescription" /></span><div><h3>Stop missing half the prescribers</h3><p>Advanced practice clinicians are filed under nursing and PA headings, not under the physician specialties. A target list built from physician specialties alone leaves them out entirely, however large the file is.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-user-focus" /></span><div><h3>Reach the clinician who runs the visit</h3><p>In primary care, urgent care and much of behavioral health the NP or PA is the person seeing the patient and choosing the product. Filtering by clinical focus and employer puts you in front of them rather than their collaborating physician.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-storefront" /></span><div><h3>Find the clinic, then everyone in it</h3><p>NPs and PAs are reconciled to the organizations they bill under, so a retail clinic, a hospital group or a telehealth employer can be described by its whole clinical staff rather than by whoever happens to be titled a physician.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-map-pin-area" /></span><div><h3>Recruit where the roles actually are</h3><p>Scope of practice differs by state, and so does where these clinicians work. Filter by role, state and employer to see who is practicing where before you spend on a campaign or open a requisition.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Clinical focus and certification area</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Employer, group and clinic</li>
                <li><i className="ph-bold ph-funnel-simple" />Nurse practitioner or physician assistant</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or inactive</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-stethoscope" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Nurse practitioners</span><span className="py-spec-c">564,506</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Family nurse practitioners</span><span className="py-spec-c">251,553</span><span className="py-spec-bar"><i style={{ width: "45%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pa"><span className="py-spec-n">Physician assistants</span><span className="py-spec-c">228,543</span><span className="py-spec-bar"><i style={{ width: "40%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Psychiatric/Mental Health (Nurse Practitioner)</span><span className="py-spec-c">74,301</span><span className="py-spec-bar"><i style={{ width: "13%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pa"><span className="py-spec-n">Medical (Physician Assistant)</span><span className="py-spec-c">40,210</span><span className="py-spec-bar"><i style={{ width: "7%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Adult Health (Nurse Practitioner)</span><span className="py-spec-c">33,305</span><span className="py-spec-bar"><i style={{ width: "6%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Acute Care (Nurse Practitioner)</span><span className="py-spec-c">27,952</span><span className="py-spec-bar"><i style={{ width: "5%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Pediatrics (Nurse Practitioner)</span><span className="py-spec-c">24,085</span><span className="py-spec-bar"><i style={{ width: "4%" }} /></span></Link></li>
                  <li><Link href="/lists" className="pa"><span className="py-spec-n">Surgical (Physician Assistant)</span><span className="py-spec-c">19,040</span><span className="py-spec-bar"><i style={{ width: "3%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Primary Care (Nurse Practitioner)</span><span className="py-spec-c">13,324</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                </ul>
                <p className="npa-key"><span><i className="np" />Nurse practitioner</span><span><i className="pa" />Physician assistant</span></p>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Nurse practitioners in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Nurse practitioners in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Nurse practitioners in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a physician assistant (PA-C)?</h3><p>A generalist-trained licensed clinician who specialises by employment, and prescribes.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What does PA-C stand for?</h3><p>Physician assistant, certified - and the part of the abbreviation that carries information.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-first-aid" /></span><h3>Nurse practitioners</h3><p>National and state counts, refreshed nightly, with the email and phone coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-stethoscope" /></span><h3>Physician assistants</h3><p>The same, for the PA side of the file.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/nurses"><span className="py-d-ic"><i className="ph-duotone ph-users-three" /></span><h3>The wider nursing file</h3><p>Registered nurses, clinical nurse specialists and the rest of the nursing roles.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/physicians"><span className="py-d-ic"><i className="ph-duotone ph-user-circle" /></span><h3>Physicians</h3><p>The supervising and collaborating side of the same practice.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>Why put nurse practitioners and physician assistants on one page?</span><i className="ph ph-plus" /></summary><p>They are the two professions that write a growing share of prescriptions and run a growing share of visits, and both are filed under their own headings rather than under medicine — which is why a physician list misses them. Each still has its own list.</p></details>
              <details name="faq"><summary><span>Can I filter to prescribers only?</span><i className="ph ph-plus" /></summary><p>Yes. Filter by nurse practitioner or physician assistant, and narrow further by clinical focus, certification area, state and employer.</p></details>
              <details name="faq"><summary><span>Do you show certification area or clinical focus?</span><i className="ph ph-plus" /></summary><p>Yes. Clinical focus and certification area are filters, so you can target family, psychiatric/mental health, acute care, pediatric or surgical clinicians directly.</p></details>
              <details name="faq"><summary><span>Do you know who supervises or collaborates with them?</span><i className="ph ph-plus" /></summary><p>NPs and PAs are reconciled to the organizations they bill under, and the <Link href="/physicians">physician file</Link> covers the supervising and collaborating side of the same practice.</p></details>
              <details name="faq"><summary><span>What contact data is available?</span><i className="ph ph-plus" /></summary><p>647,574 have a confirmed work email and 792,890 a practice phone. Each work email carries a trust tier, and contact details are revealed to signed-in customers on an eligible plan.</p></details>
              <details name="faq"><summary><span>How current is it?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed.</p></details>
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
              <div className="py-final-img npa" aria-hidden="true"><img src="/hero.webp" alt="" /></div>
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

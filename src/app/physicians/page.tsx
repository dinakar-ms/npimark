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
  title: "Physician data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/physicians" },
  openGraph: socialCard(
    "/physicians",
    "Physician data — NPImark Provider Data",
    "Every practicing physician in the United States, by specialty, city and employer.",
  ),
};

export default function PhysiciansPage() {
  return (
    <>
      <main className="nd-physicians nd-home">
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
                <div className="py-photo" aria-hidden="true">
                  <img src="/hero-physicians.png" alt="" />
                  <span className="py-chip c1"><i className="ph-fill ph-seal-check" /><span><b>Specialty</b><em>confirmed this week</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-envelope-simple" /><span><b>Work email</b><em>trusted tier</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-buildings" /><span><b>Employer</b><em>reconciled</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Physician data, <span className="sp-hl">current to the week.</span></h1>
                  <p className="sp-sub">Every practicing physician in the United States, by specialty, city and employer — with the date each field was last confirmed, so you know how current a record is before you act on it.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Internal medicine physicians</Link>
                    <Link href="/lists">Family medicine physicians</Link>
                    <Link href="/lists">Pediatricians</Link>
                    <Link href="/lists">Psychiatry &amp; Neurology</Link>
                    <Link href="/lists">Anesthesiologists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b data-count="1176368">1,176,368</b><span>physicians on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b data-count="835418">835,418</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b data-count="1176211">1,176,211</b><span>with a practice phone</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-list-bullets" /></span><b data-count="8">8</b><span>professions, each with its own list</span></div>
              </div>
            </div>
          </section>
        </div>

        <section className="py-sec">
          <div className="wrap">
            <div className="sp-kicker">What you can do with it</div>
            <h2>Built for the work, not just the lookup.</h2>
            <div className="py-built">
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-crosshair" /></span><div><h3>Target a specialty properly</h3><p>A specialty name matches every taxonomy beneath it, so asking for endocrinologists finds the ones filed under internal medicine too — the single most common way a physician list comes back short.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-user-check" /></span><div><h3>Reach the right person</h3><p>Every work email carries a trust tier, so a campaign can require verified-only and prove afterwards that it did. Practice phone comes from the record, not a guess.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-buildings" /></span><div><h3>Know who they work for</h3><p>Group affiliations and employers are reconciled onto the physician, so you can target a health system, a practice, or every physician who moved out of one.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-shield-check" /></span><div><h3>Check standing before you spend</h3><p>Program exclusions, opt-outs and revocations are on the record. A provider who has asked to be left alone is not in the search your file came from, and a suppressed value is left out of the file and counted in the result rather than quietly missing.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Specialty and sub-specialty</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Employer and group</li>
                <li><i className="ph-bold ph-funnel-simple" />Individual or organization</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or inactive</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-stethoscope" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Internal medicine physicians</span><span className="py-spec-c">394,000</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Family medicine physicians</span><span className="py-spec-c">225,712</span><span className="py-spec-bar"><i style={{ width: "57%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Pediatricians</span><span className="py-spec-c">129,224</span><span className="py-spec-bar"><i style={{ width: "33%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Psychiatry &amp; Neurology</span><span className="py-spec-c">123,337</span><span className="py-spec-bar"><i style={{ width: "31%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Anesthesiologists</span><span className="py-spec-c">84,985</span><span className="py-spec-bar"><i style={{ width: "22%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Obstetricians and gynecologists</span><span className="py-spec-c">77,439</span><span className="py-spec-bar"><i style={{ width: "20%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Radiologists</span><span className="py-spec-c">75,396</span><span className="py-spec-bar"><i style={{ width: "19%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Psychiatrists</span><span className="py-spec-c">73,646</span><span className="py-spec-bar"><i style={{ width: "19%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Surgeons</span><span className="py-spec-c">66,275</span><span className="py-spec-bar"><i style={{ width: "17%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Diagnostic Radiology (Radiology)</span><span className="py-spec-c">54,243</span><span className="py-spec-bar"><i style={{ width: "14%" }} /></span></Link></li>
                </ul>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Internal medicine physicians in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Internal medicine physicians in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Internal medicine physicians in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a family medicine physician?</h3><p>The generalist specialty that covers every age, and how it differs from internal medicine.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What is an internal medicine physician?</h3><p>Adult general medicine, and the classification most sub-specialties are filed beneath.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">03</span><div><h3>What is a pediatrician?</h3><p>The generalist specialty defined by age rather than by organ system.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">04</span><div><h3>What is a cardiologist?</h3><p>An internist with a heart and vascular fellowship, and the sub-specialties beneath it.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">05</span><div><h3>What is an interventional cardiologist?</h3><p>Cardiology&apos;s catheter-based sub-specialty, and why it follows the cath labs.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">06</span><div><h3>What is an endocrinologist?</h3><p>Hormones, glands and metabolism - and why diabetes care reaches far beyond the specialty.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">07</span><div><h3>What is a gastroenterologist?</h3><p>A medical specialty with a procedure suite attached, and its own ambulatory centers.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">08</span><div><h3>What is a hematologist-oncologist?</h3><p>One combined fellowship, three possible codes on the record.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">09</span><div><h3>What is a medical oncologist?</h3><p>The systemic therapy arm of cancer care - one of three distinct oncology professions.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">10</span><div><h3>What is a nephrologist?</h3><p>Kidney medicine and dialysis - and not to be confused with urology.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/leadership"><span className="py-d-ic"><i className="ph-duotone ph-crown-simple" /></span><h3>Healthcare leadership</h3><p>How many lead medicine at hospitals and health systems, by state.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/leadership"><span className="py-d-ic"><i className="ph-duotone ph-first-aid-kit" /></span><h3>Medical directors</h3><p>Counted across hospitals, nursing homes, hospices and home health.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-hospital" /></span><h3>Hospitals</h3><p>Every certified hospital, with beds, ownership and the physicians who bill there.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/directory"><span className="py-d-ic"><i className="ph-duotone ph-text-aa" /></span><h3>Browse A to Z</h3><p>Every provider by name, one letter at a time.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>How many physicians are covered?</span><i className="ph ph-plus" /></summary><p>1,176,368 physicians are on record, across 8 professions that each have their own list. Counts per specialty and per state are published on the list pages, so you can check your own segment.</p></details>
              <details name="faq"><summary><span>How current is it?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed, so you know how current a record is before you act on it.</p></details>
              <details name="faq"><summary><span>Can I get email addresses?</span><i className="ph ph-plus" /></summary><p>835,418 physicians have a confirmed work email. Every work email carries a trust tier, so a campaign can require verified-only. Contact details are revealed to signed-in customers on an eligible plan.</p></details>
              <details name="faq"><summary><span>Can I append to a list I already have?</span><i className="ph ph-plus" /></summary><p>Yes. Upload a file of NPIs or names and get the provider fields you asked for added, with your own columns and row order kept intact.</p></details>
              <details name="faq"><summary><span>Is there an API?</span><i className="ph ph-plus" /></summary><p>Yes. The same records are available through the API, with keys that carry scopes and are metered on calls and rows. The <Link href="/docs/api">API reference</Link> lists every route.</p></details>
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

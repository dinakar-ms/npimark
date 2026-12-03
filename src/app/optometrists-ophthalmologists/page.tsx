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
  title: "Optometrist and ophthalmologist data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/optometrists-ophthalmologists" },
  openGraph: socialCard(
    "/optometrists-ophthalmologists",
    "Optometrist and ophthalmologist data — NPImark Provider Data",
    "The two halves of eye care in one search and never in one undifferentiated total.",
  ),
};

export default function EyeCarePage() {
  return (
    <>
      <main className="nd-eye-care nd-home">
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
                  <div className="dn-art eye">
                    <span className="dn-ring r1" /><span className="dn-ring r2" /><span className="dn-ring r3" />
                    <span className="eye-iris" aria-hidden="true"><span className="eye-pupil" /><span className="eye-glint" /></span>
                    <span className="eye-scan" />
                    <span className="dn-orb o1"><i className="ph-fill ph-eyeglasses" /></span>
                    <span className="dn-orb o2"><i className="ph-fill ph-user" /></span>
                    <span className="dn-orb o3"><i className="ph-fill ph-first-aid" /></span>
                    <span className="dn-orb o4"><i className="ph-fill ph-storefront" /></span>
                  </div>
                  <span className="py-chip c1"><i className="ph-fill ph-eye" /><span><b>Optometrist</b><em>100,620 on record</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-eyeglasses" /><span><b>Ophthalmologist</b><em>37,307 on record</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-crosshair" /><span><b>Subspecialty</b><em>surgical included</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Optometrists and <span style={{ whiteSpace: "nowrap" }}>ophthalmologists,</span> <span className="sp-hl">counted separately.</span></h1>
                  <p className="sp-sub">The two halves of eye care in one search and never in one undifferentiated total: optometrists in practices and retail settings, ophthalmologists with their surgical and medical subspecialties, by state, city and employer.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Optometrists</Link>
                    <Link href="/lists">Ophthalmologists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>137,927</b><span>eye care providers on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>77,419</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>137,898</b><span>with a practice phone</span></div>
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
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-arrows-split" /></span><div><h3>Sell to the setting, not the label</h3><p>Frames, lenses and chair-side diagnostics go to optometry; lasers, intraocular lenses and theatre consumables go to ophthalmology. The two professions are filed under different headings, so a list can be one, the other, or both with the split visible.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-crosshair" /></span><div><h3>Find the subspecialty that performs the procedure</h3><p>Retina, cornea, glaucoma, pediatric ophthalmology and oculoplastics are filed as distinct specializations. Asking for ophthalmology returns all of them; asking for one returns only the surgeons who do that work.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-tree-structure" /></span><div><h3>Map the groups consolidating the market</h3><p>Eye care is being bought up practice by practice, and acquired sites keep filing under their own identifiers. Affiliations are reconciled onto each clinician, so a group&#39;s whole footprint shows up as one account rather than forty.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-map-pin-area" /></span><div><h3>Cover a catchment before you commit</h3><p>Filter by ZIP or a radius to see how many optometrists and ophthalmologists sit inside a catchment, and check the published counts for the state before a campaign is budgeted.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Optometry or ophthalmology</li>
                <li><i className="ph-bold ph-funnel-simple" />Subspecialty, including surgical</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Practice, group and health system</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or retired</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-eye" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Optometrists</span><span className="py-spec-c">100,620</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Ophthalmologists</span><span className="py-spec-c">37,307</span><span className="py-spec-bar"><i style={{ width: "37%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Retina Specialist (Ophthalmology)</span><span className="py-spec-c">1,964</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Corneal and Contact Management (Optometrist)</span><span className="py-spec-c">1,797</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Vision Therapy (Optometrist)</span><span className="py-spec-c">650</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Ophthalmic Plastic and Reconstructive Surgery (Ophthalmology)</span><span className="py-spec-c">605</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Glaucoma Specialist (Ophthalmology)</span><span className="py-spec-c">543</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Cornea and External Diseases Specialist (Ophthalmology)</span><span className="py-spec-c">406</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Pediatric Ophthalmology and Strabismus Specialist (Ophthalmology)</span><span className="py-spec-c">389</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Low Vision Rehabilitation (Optometrist)</span><span className="py-spec-c">387</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                </ul>
                <p className="npa-key"><span><i className="np" />Optometry</span><span><i className="pa" />Ophthalmology</span></p>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Optometrists in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Optometrists in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Optometrists in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is an optometrist (OD)?</h3><p>An independently licensed eye doctor, with scope set state by state.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What is an ophthalmologist?</h3><p>The surgical eye profession, and how it works alongside optometry.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">03</span><div><h3>What does OD stand for?</h3><p>Doctor of Optometry - and the state-by-state line with eye surgery.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-eye" /></span><h3>Optometrists</h3><p>National and state counts, refreshed nightly, with the contact coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-eyeglasses" /></span><h3>Ophthalmologists</h3><p>The physician side, counted on its own rather than folded into the optometrist total.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/physicians"><span className="py-d-ic"><i className="ph-duotone ph-stethoscope" /></span><h3>Physicians</h3><p>Every other physician specialty, including the surgeons an eye practice refers to.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/directory"><span className="py-d-ic"><i className="ph-duotone ph-buildings" /></span><h3>Eye care practices A to Z</h3><p>Practices and groups by name, each with the clinicians filed under it.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>Are optometrists and ophthalmologists counted together?</span><i className="ph ph-plus" /></summary><p>No. They are filed under different headings and counted separately: 100,620 optometrists and 37,307 ophthalmologists. A list can be one, the other, or both with the split visible.</p></details>
              <details name="faq"><summary><span>Are opticians included?</span><i className="ph ph-plus" /></summary><p>This page covers optometrists and ophthalmologists. Other eye care roles sit in the wider file under <Link href="/lists">all professions</Link>.</p></details>
              <details name="faq"><summary><span>Can I filter to surgeons only?</span><i className="ph ph-plus" /></summary><p>Yes. Subspecialty, including surgical, is one of the filters, so you can narrow to retina, cornea, glaucoma, pediatric or oculoplastic surgeons.</p></details>
              <details name="faq"><summary><span>Do you have the practice as well as the clinician?</span><i className="ph ph-plus" /></summary><p>Yes. Practices and groups are listed by name, each with the clinicians filed under it, and affiliations are reconciled onto each clinician.</p></details>
              <details name="faq"><summary><span>What contact data is available?</span><i className="ph ph-plus" /></summary><p>77,419 have a confirmed work email and 137,898 a practice phone. Each work email carries a trust tier, and contact details are revealed to signed-in customers on an eligible plan.</p></details>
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
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-eye" /></span></div>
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

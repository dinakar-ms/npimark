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
  title: "Pharmacist and pharmacy data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/pharmacists" },
  openGraph: socialCard(
    "/pharmacists",
    "Pharmacist and pharmacy data — NPImark Provider Data",
    "Pharmacists as people and pharmacies as organizations, kept as separate records.",
  ),
};

export default function PharmacistsPage() {
  return (
    <>
      <main className="nd-pharmacists nd-home">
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
                  <div className="dn-art rx">
                    <span className="dn-ring r1" /><span className="dn-ring r2" /><span className="dn-ring r3" />
                    <span className="dn-tooth"><i className="ph-fill ph-pill" /></span>
                    <span className="dn-orb o1"><i className="ph-fill ph-storefront" /></span>
                    <span className="dn-orb o2"><i className="ph-fill ph-user" /></span>
                    <span className="dn-orb o3"><i className="ph-fill ph-prescription" /></span>
                    <span className="dn-orb o4"><i className="ph-fill ph-flask" /></span>
                  </div>
                  <span className="py-chip c1"><i className="ph-fill ph-user" /><span><b>Pharmacist</b><em>person record</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-storefront" /><span><b>Pharmacy</b><em>organization record</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-link" /><span><b>Linked</b><em>never merged</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Pharmacists and <span className="sp-hl">the pharmacies they dispense from.</span></h1>
                  <p className="sp-sub">Community, hospital, compounding, specialty, long-term care and mail-order pharmacy — the pharmacists as people and the pharmacies as organizations, kept as separate records so a list of one is never quietly a list of the other.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Pharmacists</Link>
                    <Link href="/lists">Pharmacies</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>446,436</b><span>pharmacists and pharmacies on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>293,915</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>446,342</b><span>with a practice phone</span></div>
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
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-arrows-split" /></span><div><h3>Separate the pharmacist from the pharmacy</h3><p>A clinical product is sold to a pharmacist; dispensing equipment, software and inventory are sold to the pharmacy. Both are first class records here, linked to each other, so you can build either list without having to guess which one you got.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-flask" /></span><div><h3>Find the kind of dispensing you serve</h3><p>Specialty, compounding, nuclear, long-term care, home infusion and mail order are filed distinctly. That is the difference between a list of everybody who fills prescriptions and a list of the handful of sites that could actually use what you sell.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-storefront" /></span><div><h3>Get to the chain behind the counter</h3><p>Independent sites, regional chains and health system pharmacies buy in completely different ways. Organization records carry the owner and the system a site reports under, so one query gives you a whole estate or only the independents.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-hospital" /></span><div><h3>Reach the clinical pharmacist inside a hospital</h3><p>Hospital and infusion pharmacists are tied to the organizations and facilities they practice at, so you can target them by facility type, bed count or health system instead of by a retail address that is not where they work.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Kind of pharmacy practice</li>
                <li><i className="ph-bold ph-funnel-simple" />Person or organization</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Chain, owner and health system</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or closed</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-pill" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Pharmacists</span><span className="py-spec-c">334,290</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Pharmacies</span><span className="py-spec-c">112,146</span><span className="py-spec-bar"><i style={{ width: "34%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Community/Retail Pharmacy (Pharmacy)</span><span className="py-spec-c">65,067</span><span className="py-spec-bar"><i style={{ width: "19%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Pharmacist Clinician (PhC)/ Clinical Pharmacy Specialist (Pharmacist)</span><span className="py-spec-c">16,424</span><span className="py-spec-bar"><i style={{ width: "5%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Long Term Care Pharmacy (Pharmacy)</span><span className="py-spec-c">8,944</span><span className="py-spec-bar"><i style={{ width: "3%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Pharmacotherapy (Pharmacist)</span><span className="py-spec-c">6,547</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Ambulatory Care (Pharmacist)</span><span className="py-spec-c">4,077</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Oncology (Pharmacist)</span><span className="py-spec-c">2,129</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Clinic Pharmacy (Pharmacy)</span><span className="py-spec-c">1,712</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists" className="org"><span className="py-spec-n">Specialty Pharmacy (Pharmacy)</span><span className="py-spec-c">1,395</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                </ul>
                <p className="npa-key"><span><i className="np" />Pharmacist (person)</span><span><i className="pa" />Pharmacy (organization)</span></p>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Pharmacists in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Pharmacists in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Pharmacists in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a pharmacist (PharmD)?</h3><p>A doctoral profession with widening authority - and never the same thing as a pharmacy.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What does PharmD stand for?</h3><p>Doctor of Pharmacy - plus the two other sets of letters that appear beside it.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-list-numbers" /></span><h3>The pharmacist list</h3><p>National and state counts, refreshed nightly, with the contact coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-storefront" /></span><h3>The pharmacy list</h3><p>Pharmacies as organizations, counted by state and by the kind of dispensing they file.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/health-systems"><span className="py-d-ic"><i className="ph-duotone ph-hospital" /></span><h3>Hospitals</h3><p>Where hospital and infusion pharmacy sits: beds, ownership and the clinicians who bill there.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-bed" /></span><h3>Nursing homes</h3><p>The long-term care sites a consultant pharmacist and a closed-door pharmacy serve.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>Do I get pharmacists, pharmacies, or both?</span><i className="ph ph-plus" /></summary><p>Both, as separate records linked to each other. Pharmacists are people and pharmacies are organizations, so a list of one never quietly turns into a list of the other.</p></details>
              <details name="faq"><summary><span>Can I filter to specialty or compounding pharmacies?</span><i className="ph ph-plus" /></summary><p>Yes. Specialty, compounding, nuclear, long-term care, home infusion and mail order are filed distinctly, and kind of pharmacy practice is one of the filters.</p></details>
              <details name="faq"><summary><span>Are pharmacy technicians included?</span><i className="ph ph-plus" /></summary><p>This page covers pharmacists and pharmacies. Other pharmacy roles sit in the wider file under <Link href="/lists">all professions</Link>.</p></details>
              <details name="faq"><summary><span>Do you know which system a pharmacy runs?</span><i className="ph ph-plus" /></summary><p>Organization records carry the owner and the health system a site reports under, so you can separate independents from regional chains and health system pharmacies.</p></details>
              <details name="faq"><summary><span>How current is it?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed.</p></details>
              <details name="faq"><summary><span>Can I match this against my own account list?</span><i className="ph ph-plus" /></summary><p>Yes. Upload your list and get back your own columns, in your own order, with the fields you asked for added. The same records are also available through the <Link href="/docs/api">API</Link>.</p></details>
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
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-pill" /></span></div>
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

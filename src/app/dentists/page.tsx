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
  title: "Dentist data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/dentists" },
  openGraph: socialCard(
    "/dentists",
    "Dentist data — NPImark Provider Data",
    "General dentists, orthodontists, oral surgeons, endodontists and the rest of the chairside specialties.",
  ),
};

export default function DentistsPage() {
  return (
    <>
      <main className="nd-dentists nd-home">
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
                  <img src="/hero-dentists.png" alt="" />
                  <span className="py-chip c1"><i className="ph-fill ph-crown-simple" /><span><b>Owner-dentist</b><em>practice reconciled</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-tooth" /><span><b>Specialty</b><em>9 recognized</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-phone" /><span><b>Practice phone</b><em>from the record</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Dentist data, <span className="sp-hl">practice by practice.</span></h1>
                  <p className="sp-sub">General dentists, orthodontists, oral surgeons, endodontists, periodontists and the rest of the chairside specialties — by city, by practice and by the organization that owns it, with the date every field was last confirmed.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Dentists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>386,747</b><span>dentists on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>223,913</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>386,616</b><span>with a practice phone</span></div>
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
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-crown-simple" /></span><div><h3>Sell to the owner, not the associate</h3><p>A dental practice buys as an organization. Dentists are reconciled to the practices they bill under, so you can separate the owner-dentist who signs for a chair from the three associates who work in it.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-tooth" /></span><div><h3>Find the specialty that uses the product</h3><p>Aligners go to orthodontists, implants to oral surgeons and periodontists, files to endodontists. Asking for dentists returns all of them; asking for one specialty returns only the chairs where the product is used.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-tree-structure" /></span><div><h3>Map a group before you pitch it</h3><p>Dental groups grow by buying practices, and the acquired sites keep filing under their own identifiers. Affiliations are reconciled onto each dentist, so one query shows the whole estate rather than one town of it.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-phone-call" /></span><div><h3>Reach the chair without dialing the front desk</h3><p>Practice phone comes straight from the record. Work email carries a trust tier, so a campaign can insist on verified-only addresses and show afterwards that it did.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Dental specialty</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Practice or group owner</li>
                <li><i className="ph-bold ph-funnel-simple" />Solo dentist or organization</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or retired</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-tooth" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Dentists</span><span className="py-spec-c">386,747</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">General dentists</span><span className="py-spec-c">182,056</span><span className="py-spec-bar"><i style={{ width: "47%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Orthodontists</span><span className="py-spec-c">21,471</span><span className="py-spec-bar"><i style={{ width: "6%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Pediatric dentists</span><span className="py-spec-c">17,779</span><span className="py-spec-bar"><i style={{ width: "5%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Oral and Maxillofacial Surgery (Dentist)</span><span className="py-spec-c">13,045</span><span className="py-spec-bar"><i style={{ width: "3%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Endodontics (Dentist)</span><span className="py-spec-c">9,534</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Periodontics (Dentist)</span><span className="py-spec-c">8,927</span><span className="py-spec-bar"><i style={{ width: "2%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Prosthodontics (Dentist)</span><span className="py-spec-c">4,854</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Dental Public Health (Dentist)</span><span className="py-spec-c">1,809</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Oral and Maxillofacial Pathology (Dentist)</span><span className="py-spec-c">894</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a dentist?</h3><p>An independently licensed profession, two interchangeable degrees, nine recognized specialties.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What is a general dentist?</h3><p>Dentistry outside the recognized specialties - and where practice ownership sits.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">03</span><div><h3>What is an orthodontist?</h3><p>A recognized dental specialty, usually single-specialty and multi-site.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">04</span><div><h3>What is a pediatric dentist?</h3><p>A recognized specialty for children, concentrated in metropolitan group practice.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">05</span><div><h3>What does DDS stand for?</h3><p>Doctor of Dental Surgery - one of two names for the same qualification.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">06</span><div><h3>What does DMD stand for?</h3><p>Doctor of Dental Medicine - a fact about the school, not about the dentist.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-list-numbers" /></span><h3>The dentist list</h3><p>National and state counts, refreshed nightly, with the email and phone coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-smiley" /></span><h3>Orthodontists</h3><p>One dental specialty on its own, counted before you buy anything.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/directory"><span className="py-d-ic"><i className="ph-duotone ph-buildings" /></span><h3>Dental practices A to Z</h3><p>Group practices and dental organizations by name, each with the clinicians filed under it.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-users-four" /></span><h3>Every other profession</h3><p>Hygienists, assistants and the rest of the clinic, in one place.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details name="faq" open><summary><span>Which dental professions are included?</span><i className="ph ph-plus" /></summary><p>Dentists and the recognized dental specialties: general dentists, orthodontists, pediatric dentists, oral and maxillofacial surgeons, endodontists, periodontists, prosthodontists, dental public health and oral and maxillofacial pathology. Hygienists and assistants are in the wider file.</p></details>
              <details name="faq"><summary><span>Can I tell a practice owner from an associate?</span><i className="ph ph-plus" /></summary><p>Dentists are reconciled to the practices they bill under, so you can separate the owner-dentist who signs for a chair from the associates who work in it.</p></details>
              <details name="faq"><summary><span>Do you have the practice, or only the dentist?</span><i className="ph ph-plus" /></summary><p>Both. Group practices and dental organizations are listed by name, each with the clinicians filed under it, and you can filter by practice or group owner.</p></details>
              <details name="faq"><summary><span>How current is it?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed.</p></details>
              <details name="faq"><summary><span>Can I append to a list of practices I already have?</span><i className="ph ph-plus" /></summary><p>Yes. Upload your list and get back your own columns, in your own order, with the fields you asked for added.</p></details>
              <details name="faq"><summary><span>Is dental email coverage as good as physician email?</span><i className="ph ph-plus" /></summary><p>It is lower. 223,913 of 386,747 dentists (about 58%) have a confirmed work email, against 835,418 of 1,176,368 physicians (about 71%). Practice phone covers almost every dentist on record.</p></details>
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
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-tooth" /></span></div>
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

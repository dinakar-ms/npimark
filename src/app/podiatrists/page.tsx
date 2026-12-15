import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { socialCard } from "@/lib/site";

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
  title: "Podiatrist data, surgical and office",
  description:
    "US podiatrists by specialization, state and practice, including foot and ankle surgery and the facilities they are affiliated with.",
  alternates: { canonical: "/podiatrists" },
  openGraph: socialCard(
    "/podiatrists",
    "Podiatrist data, surgical and office",
    "Podiatrists by specialization, state and practice, surgical and office alike.",
  ),
};

export default function PodiatristsPage() {
  return (
    <>
      <main className="nd-home">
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
                  <div className="dn-art po">
                    <span className="dn-ring r1" /><span className="dn-ring r2" /><span className="dn-ring r3" />
                    <span className="po-steps" aria-hidden="true"><i className="ph-fill ph-footprints" /><i className="ph-fill ph-footprints" /><i className="ph-fill ph-footprints" /></span>
                    <span className="dn-tooth po-core"><i className="ph-fill ph-sneaker-move" /></span>
                    <span className="dn-orb o1"><i className="ph-fill ph-hospital" /></span>
                    <span className="dn-orb o2"><i className="ph-fill ph-user" /></span>
                    <span className="dn-orb o3"><i className="ph-fill ph-bandaids" /></span>
                    <span className="dn-orb o4"><i className="ph-fill ph-storefront" /></span>
                  </div>
                  <span className="py-chip c1"><i className="ph-fill ph-scissors" /><span><b>Foot &amp; ankle surgery</b><em>17,014 on record</em></span></span>
                  <span className="py-chip c2"><i className="ph-fill ph-hospital" /><span><b>Hospital affiliation</b><em>reconciled</em></span></span>
                  <span className="py-chip c3"><i className="ph-fill ph-bandaids" /><span><b>Wound care</b><em>diabetic foot pathway</em></span></span>
                </div>
                <div className="py-copy">
                  <span className="py-pill"><i />Refreshed weekly · Confirmed date on every record</span>
                  <h1>Podiatrist data, <span className="sp-hl">including the surgical side.</span></h1>
                  <p className="sp-sub">Podiatrists in private practice, hospital clinics and wound care — foot and ankle surgery, sports medicine, diabetic limb salvage — with the practices they work in, the facilities they operate at and the date every field was last confirmed.</p>
                  <form className="py-search" action="/search" method="get" role="search">
                    <i className="ph ph-magnifying-glass" />
                    <input type="search" name="q" placeholder="Name, organization or NPI" aria-label="Name, organization or NPI" autoComplete="off" />
                    <button type="submit">Search</button>
                  </form>
                  <div className="py-quick">
                    <Link href="/lists">Podiatrists</Link>
                  </div>
                </div>
              </div>
              <div className="py-stats">
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-users-three" /></span><b>39,343</b><span>podiatrists on record</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-envelope-simple" /></span><b>6,499</b><span>with a confirmed work email</span></div>
                <div className="py-stat"><span className="py-stat-ic"><i className="ph-duotone ph-phone" /></span><b>39,338</b><span>with a practice phone</span></div>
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
              <article className="py-b b1"><span className="py-b-ic"><i className="ph-duotone ph-scissors" /></span><div><h3>Sell to a surgeon and a shop-front at once</h3><p>This profession spans both: an operating theatre list and a high-street practice buying orthotics, imaging and wound care supplies. Specialization and facility affiliation tell you which of the two you are looking at before you write the email.</p></div></article>
              <article className="py-b b2"><span className="py-b-ic"><i className="ph-duotone ph-path" /></span><div><h3>Follow the diabetic foot pathway</h3><p>Limb salvage involves podiatry, endocrinology, vascular surgery and wound care in the same few buildings. Every one of those clinicians is on the same platform and tied to the same organizations, so a pathway can be targeted as a pathway.</p></div></article>
              <article className="py-b b3"><span className="py-b-ic"><i className="ph-duotone ph-hospital" /></span><div><h3>Reach the hospital-affiliated subset</h3><p>Affiliations are reconciled onto the podiatrist, so you can separate the ones operating at certified facilities from the ones running an office practice — a different sale, a different budget and often a different buyer entirely.</p></div></article>
              <article className="py-b b4"><span className="py-b-ic"><i className="ph-duotone ph-check-square-offset" /></span><div><h3>Keep a small, specific list accurate</h3><p>A profession this size rewards precision over volume. Upload the list you have and get your own rows back with the current practice address, affiliation and contact fields. Anything suppressed is left out and counted in the result, so the gap is a number.</p></div></article>
            </div>
          </div>
        </section>

        <section className="py-sec py-tint">
          <div className="wrap">
            <div className="py-head">
              <div><div className="sp-kicker">Narrow it</div><h2>Every record is filterable on the things that decide a list.</h2></div>
              <ul className="py-facets">
                <li><i className="ph-bold ph-funnel-simple" />Podiatric specialization</li>
                <li><i className="ph-bold ph-funnel-simple" />State, city, ZIP and radius</li>
                <li><i className="ph-bold ph-funnel-simple" />Practice, group and hospital affiliation</li>
                <li><i className="ph-bold ph-funnel-simple" />Individual or organization</li>
                <li><i className="ph-bold ph-funnel-simple" />Has verified email</li>
                <li><i className="ph-bold ph-funnel-simple" />Active or inactive</li>
              </ul>
            </div>
            <div className="py-narrow">
              <div className="py-card">
                <h3><i className="ph-duotone ph-footprints" />By specialty</h3>
                <ul className="py-spec">
                  <li><Link href="/lists"><span className="py-spec-n">Podiatrists</span><span className="py-spec-c">39,343</span><span className="py-spec-bar"><i style={{ width: "100%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Foot &amp; Ankle Surgery (Podiatrist)</span><span className="py-spec-c">17,014</span><span className="py-spec-bar"><i style={{ width: "43%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Foot Surgery (Podiatrist)</span><span className="py-spec-c">2,772</span><span className="py-spec-bar"><i style={{ width: "7%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Primary Podiatric Medicine (Podiatrist)</span><span className="py-spec-c">1,880</span><span className="py-spec-bar"><i style={{ width: "5%" }} /></span></Link></li>
                  <li><Link href="/lists"><span className="py-spec-n">Sports Medicine (Podiatrist)</span><span className="py-spec-c">114</span><span className="py-spec-bar"><i style={{ width: "1%" }} /></span></Link></li>
                </ul>
              </div>
              <div className="py-card">
                <h3><i className="ph-duotone ph-map-trifold" />By state</h3>
                <p className="py-card-sub">Podiatrists in…</p>
                <ul className="py-states">
                  <li><Link href="/lists" aria-label="Podiatrists in California"><b>CA</b><span>California</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Texas"><b>TX</b><span>Texas</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Florida"><b>FL</b><span>Florida</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in New York"><b>NY</b><span>New York</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Pennsylvania"><b>PA</b><span>Pennsylvania</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Illinois"><b>IL</b><span>Illinois</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Ohio"><b>OH</b><span>Ohio</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Georgia"><b>GA</b><span>Georgia</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in North Carolina"><b>NC</b><span>North Carolina</span><i className="ph ph-arrow-right" /></Link></li>
                  <li><Link href="/lists" aria-label="Podiatrists in Michigan"><b>MI</b><span>Michigan</span><i className="ph ph-arrow-right" /></Link></li>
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
              <Link className="py-g" href="/glossary"><span className="py-g-n">01</span><div><h3>What is a podiatrist (DPM)?</h3><p>A separate doctoral profession licensed to operate on the foot and ankle.</p></div><i className="ph ph-arrow-up-right" /></Link>
              <Link className="py-g" href="/glossary"><span className="py-g-n">02</span><div><h3>What does DPM stand for?</h3><p>Doctor of Podiatric Medicine - not an MD or DO, and licensed separately.</p></div><i className="ph ph-arrow-up-right" /></Link>
            </div>
            <p className="py-fine"><Link href="/glossary">The whole glossary</Link> covers every profession family and the credential letters that go with them.</p>
          </div>
        </section>

        <section className="py-sec py-dark">
          <div className="wrap">
            <div className="sp-kicker">Go deeper</div>
            <h2>The organizations and people around them.</h2>
            <div className="py-deep">
              <Link className="py-d" href="/lists"><span className="py-d-ic"><i className="ph-duotone ph-list-numbers" /></span><h3>The podiatrist list</h3><p>National and state counts, refreshed nightly, with the contact coverage behind them.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/systems"><span className="py-d-ic"><i className="ph-duotone ph-hospital" /></span><h3>Hospitals</h3><p>Where the surgical and wound care work happens: beds, ownership and linked clinicians.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/therapy"><span className="py-d-ic"><i className="ph-duotone ph-person-simple-walk" /></span><h3>Therapists</h3><p>The rehabilitation half of the same patient journey.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
              <Link className="py-d" href="/physicians"><span className="py-d-ic"><i className="ph-duotone ph-stethoscope" /></span><h3>Physicians</h3><p>Endocrinology, vascular surgery and the other specialties a diabetic foot referral crosses.</p><i className="ph ph-arrow-up-right py-d-go" /></Link>
            </div>
          </div>
        </section>

        <section className="py-sec">
          <div className="wrap py-faq-wrap">
            <div><div className="sp-kicker">Questions</div><h2>What buyers ask first.</h2></div>
            <div className="py-faq">
              <details open><summary><span>Are foot and ankle surgeons included?</span><i className="ph ph-plus" /></summary><p>Yes. Foot &amp; Ankle Surgery and Foot Surgery are filed as their own specializations: 17,014 and 2,772 podiatrists respectively.</p></details>
              <details><summary><span>Can I see which hospital a podiatrist operates at?</span><i className="ph ph-plus" /></summary><p>Affiliations are reconciled onto the podiatrist, so you can separate those operating at certified facilities from those running an office practice.</p></details>
              <details><summary><span>Do you distinguish podiatrists from orthopedic surgeons?</span><i className="ph ph-plus" /></summary><p>Yes. Podiatrists are a separate profession with their own heading. Orthopedic foot and ankle surgeons are physicians and sit in the <Link href="/physicians">physician file</Link>.</p></details>
              <details><summary><span>What contact data comes with the record?</span><i className="ph ph-plus" /></summary><p>39,338 have a practice phone and 6,499 a confirmed work email. Each work email carries a trust tier, and contact details are revealed to signed-in customers on an eligible plan.</p></details>
              <details><summary><span>How current is it?</span><i className="ph ph-plus" /></summary><p>Records are refreshed weekly, and every field carries the date it was last confirmed.</p></details>
              <details><summary><span>Is there an API?</span><i className="ph ph-plus" /></summary><p>Yes. The same records are available through the <Link href="/docs/api">API</Link>, and you can also export a list or append fields to one you already have.</p></details>
            </div>
          </div>
        </section>

        <section className="py-sec py-final-sec">
          <div className="wrap">
            <div className="py-final">
              <div className="py-final-copy">
                <h2>Search it now, free.</h2>
                <p>Create an account to reveal contact details, export a list, or pull the same records through the API.</p>
                <div className="py-btns"><Link className="py-btn solid" href="/sign-up">Get started</Link><Link className="py-btn line" href="/lists">Browse the lists</Link></div>
              </div>
              <div className="py-final-img dent" aria-hidden="true"><span className="dn-final-ic"><i className="ph-duotone ph-footprints" /></span></div>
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

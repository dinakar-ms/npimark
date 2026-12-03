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
  title: "Glossary — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/glossary" },
  openGraph: socialCard(
    "/glossary",
    "Glossary — NPImark Provider Data",
    "What each healthcare specialty and credential actually is.",
  ),
};

export default function GlossaryPage() {
  return (
    <>
      <main className="nd-glossary nd-home">
        <div className="hero2 gl-top">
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

          <section className="gl-hero">
            <div className="wrap">
              <nav className="gl-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Glossary</span></nav>
              <div className="gl-banner">
                <span className="gl-grid-bg" aria-hidden="true" />
                <div className="gl-copy">
                  <div className="gl-kicker">Reference · Counts refreshed 2026-11-25</div>
                  <h1>What each healthcare specialty and <span className="sp-hl">credential actually is.</span></h1>
                  <p className="gl-sub">49 professions and the credential letters that go with them, written in plain sentences: what the work is, how its people qualify, where they practice, and which closely related profession it is most often confused with. Every entry ends with what we hold on that population - counted from the live register, or left out when it cannot be read.</p>
                  <div className="gl-btns">
                    <Link className="gl-btn solid" href="/lists">Lists by specialty</Link>
                    <Link className="gl-btn ghost" href="/fields">What a record carries</Link>
                  </div>
                </div>
                <div className="gl-art" aria-hidden="true">
                  <div className="gl-tiles">
                    <span className="t1">MD</span><span className="t2">NP</span><span className="t3">PA-C</span><span className="t4">DDS</span><span className="t5">CRNA</span><span className="t6">DO</span><span className="t7">PharmD</span><span className="t8">OD</span>
                  </div>
                  <div className="gl-entry">
                    <div className="gl-entry-k"><i className="ph-fill ph-book-open-text" />Glossary entry</div>
                    <h3>Cardiologist</h3>
                    <p>An internist with a heart and vascular fellowship, and the sub-specialties beneath it.</p>
                    <div className="gl-entry-f"><span>Medical specialties</span><b>36,680 <em>on record</em></b></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="gl-tools">
          <div className="wrap">
            <div className="gl-tools-in">
              <label className="gl-search"><i className="ph ph-magnifying-glass" /><input type="search" id="glQ" placeholder="Find a profession, specialty or credential…" aria-label="Search the glossary" /><span className="gl-hits" id="glHits" aria-live="polite" /></label>
              <div className="gl-jump" role="navigation" aria-label="Profession families">
                <a href="#generalist-physicians">Generalist physicians</a>
                <a href="#medical-specialties">Medical specialties</a>
                <a href="#surgical-specialties">Surgical specialties</a>
                <a href="#hospital-based-and-diagnostic-specialties">Hospital-based and diagnostic specialties</a>
                <a href="#advanced-practice-and-nursing">Advanced practice and nursing</a>
                <a href="#dentistry">Dentistry</a>
                <a href="#behavioural-health">Behavioural health</a>
                <a href="#therapy-and-rehabilitation">Therapy and rehabilitation</a>
                <a href="#eye-care">Eye care</a>
                <a href="#other-clinical-professions">Other clinical professions</a>
                <a href="#credential-letters">Credential letters</a>
              </div>
            </div>
          </div>
        </div>

        {/* 01 — Generalist physicians */}
        <section className="gl-fam" id="generalist-physicians" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-user-circle" /><em>01</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Generalist physicians</h2></div>
              </div>
              <p>The three specialties that take a whole patient rather than one organ or one procedure.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/lists" data-q="family medicine physician the generalist specialty that covers every age, and how it differs from internal medicine. family medicine physicians">
                <span className="gl-letter" aria-hidden="true">F</span>
                <span className="gl-name">Family medicine physician</span>
                <span className="gl-def">The generalist specialty that covers every age, and how it differs from internal medicine.</span>
                <span className="gl-count"><b>225,901</b><em>on record</em></span>
                <span className="gl-go"><span>Family medicine physicians</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="internal medicine physician adult general medicine, and the classification most sub-specialties are filed beneath. internal medicine physicians">
                <span className="gl-letter" aria-hidden="true">I</span>
                <span className="gl-name">Internal medicine physician</span>
                <span className="gl-def">Adult general medicine, and the classification most sub-specialties are filed beneath.</span>
                <span className="gl-count"><b>394,238</b><em>on record</em></span>
                <span className="gl-go"><span>Internal medicine physicians</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="pediatrician the generalist specialty defined by age rather than by organ system. pediatricians">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Pediatrician</span>
                <span className="gl-def">The generalist specialty defined by age rather than by organ system.</span>
                <span className="gl-count"><b>129,266</b><em>on record</em></span>
                <span className="gl-go"><span>Pediatricians</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 02 — Medical specialties */}
        <section className="gl-fam gl-tint" id="medical-specialties" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-heartbeat" /><em>02</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Medical specialties</h2></div>
              </div>
              <p>Physicians who diagnose and prescribe rather than operate - most of them internists who took a further fellowship.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/lists" data-q="cardiologist an internist with a heart and vascular fellowship, and the sub-specialties beneath it. cardiologists">
                <span className="gl-letter" aria-hidden="true">C</span>
                <span className="gl-name">Cardiologist</span>
                <span className="gl-def">An internist with a heart and vascular fellowship, and the sub-specialties beneath it.</span>
                <span className="gl-count"><b>36,680</b><em>on record</em></span>
                <span className="gl-go"><span>Cardiologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="interventional cardiologist cardiology's catheter-based sub-specialty, and why it follows the cath labs. interventional cardiologists">
                <span className="gl-letter" aria-hidden="true">I</span>
                <span className="gl-name">Interventional cardiologist</span>
                <span className="gl-def">Cardiology&#39;s catheter-based sub-specialty, and why it follows the cath labs.</span>
                <span className="gl-count"><b>8,688</b><em>on record</em></span>
                <span className="gl-go"><span>Interventional cardiologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="endocrinologist hormones, glands and metabolism - and why diabetes care reaches far beyond the specialty. endocrinologists">
                <span className="gl-letter" aria-hidden="true">E</span>
                <span className="gl-name">Endocrinologist</span>
                <span className="gl-def">Hormones, glands and metabolism - and why diabetes care reaches far beyond the specialty.</span>
                <span className="gl-count"><b>13,142</b><em>on record</em></span>
                <span className="gl-go"><span>Endocrinologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="gastroenterologist a medical specialty with a procedure suite attached, and its own ambulatory centers. gastroenterologists">
                <span className="gl-letter" aria-hidden="true">G</span>
                <span className="gl-name">Gastroenterologist</span>
                <span className="gl-def">A medical specialty with a procedure suite attached, and its own ambulatory centers.</span>
                <span className="gl-count"><b>26,445</b><em>on record</em></span>
                <span className="gl-go"><span>Gastroenterologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="hematologist-oncologist one combined fellowship, three possible codes on the record. hematologist-oncologists">
                <span className="gl-letter" aria-hidden="true">H</span>
                <span className="gl-name">Hematologist-oncologist</span>
                <span className="gl-def">One combined fellowship, three possible codes on the record.</span>
                <span className="gl-count"><b>17,742</b><em>on record</em></span>
                <span className="gl-go"><span>Hematologist-oncologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="medical oncologist the systemic therapy arm of cancer care - one of three distinct oncology professions. medical oncologists">
                <span className="gl-letter" aria-hidden="true">M</span>
                <span className="gl-name">Medical oncologist</span>
                <span className="gl-def">The systemic therapy arm of cancer care - one of three distinct oncology professions.</span>
                <span className="gl-count"><b>6,525</b><em>on record</em></span>
                <span className="gl-go"><span>Medical oncologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="nephrologist kidney medicine and dialysis - and not to be confused with urology. nephrologists">
                <span className="gl-letter" aria-hidden="true">N</span>
                <span className="gl-name">Nephrologist</span>
                <span className="gl-def">Kidney medicine and dialysis - and not to be confused with urology.</span>
                <span className="gl-count"><b>17,745</b><em>on record</em></span>
                <span className="gl-go"><span>Nephrologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="pulmonologist lung medicine, usually combined with critical care - so usually a hospital specialty. pulmonologists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Pulmonologist</span>
                <span className="gl-def">Lung medicine, usually combined with critical care - so usually a hospital specialty.</span>
                <span className="gl-count"><b>19,982</b><em>on record</em></span>
                <span className="gl-go"><span>Pulmonologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="rheumatologist autoimmune and inflammatory joint conditions, managed medically rather than surgically. rheumatologists">
                <span className="gl-letter" aria-hidden="true">R</span>
                <span className="gl-name">Rheumatologist</span>
                <span className="gl-def">Autoimmune and inflammatory joint conditions, managed medically rather than surgically.</span>
                <span className="gl-count"><b>10,362</b><em>on record</em></span>
                <span className="gl-go"><span>Rheumatologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="infectious disease physician a small consultative specialty with outsized say over antimicrobials and diagnostics. infectious disease physicians">
                <span className="gl-letter" aria-hidden="true">I</span>
                <span className="gl-name">Infectious disease physician</span>
                <span className="gl-def">A small consultative specialty with outsized say over antimicrobials and diagnostics.</span>
                <span className="gl-count"><b>13,349</b><em>on record</em></span>
                <span className="gl-go"><span>Infectious disease physicians</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="neurologist brain, spine and nerve medicine - filed on the record beside psychiatry. neurologists">
                <span className="gl-letter" aria-hidden="true">N</span>
                <span className="gl-name">Neurologist</span>
                <span className="gl-def">Brain, spine and nerve medicine - filed on the record beside psychiatry.</span>
                <span className="gl-count"><b>28,188</b><em>on record</em></span>
                <span className="gl-go"><span>Neurologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/mental-health-providers" data-q="psychiatrist the prescribing profession in mental health, and how it is filed on the record. psychiatrists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Psychiatrist</span>
                <span className="gl-def">The prescribing profession in mental health, and how it is filed on the record.</span>
                <span className="gl-count"><b>73,730</b><em>on record</em></span>
                <span className="gl-go"><span>Psychiatrists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="dermatologist skin medicine, skin surgery and cosmetic work in one small specialty. dermatologists">
                <span className="gl-letter" aria-hidden="true">D</span>
                <span className="gl-name">Dermatologist</span>
                <span className="gl-def">Skin medicine, skin surgery and cosmetic work in one small specialty.</span>
                <span className="gl-count"><b>27,191</b><em>on record</em></span>
                <span className="gl-go"><span>Dermatologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="allergist and immunologist one of the few fellowships entered from two different residencies. allergists and immunologists">
                <span className="gl-letter" aria-hidden="true">A</span>
                <span className="gl-name">Allergist and immunologist</span>
                <span className="gl-def">One of the few fellowships entered from two different residencies.</span>
                <span className="gl-count"><b>7,373</b><em>on record</em></span>
                <span className="gl-go"><span>Allergists and immunologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 03 — Surgical specialties */}
        <section className="gl-fam" id="surgical-specialties" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-scissors" /><em>03</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Surgical specialties</h2></div>
              </div>
              <p>Physicians who operate, and the separate classifications each surgical field is filed under.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/lists" data-q="general surgeon the broad abdominal and trauma specialty, and the classification other surgery is filed against. surgeons">
                <span className="gl-letter" aria-hidden="true">G</span>
                <span className="gl-name">General surgeon</span>
                <span className="gl-def">The broad abdominal and trauma specialty, and the classification other surgery is filed against.</span>
                <span className="gl-count"><b>66,315</b><em>on record</em></span>
                <span className="gl-go"><span>Surgeons</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="orthopedic surgeon bones, joints and spine - and the device-heavy specialty that owns its own surgery centers. orthopedic surgeons">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Orthopedic surgeon</span>
                <span className="gl-def">Bones, joints and spine - and the device-heavy specialty that owns its own surgery centers.</span>
                <span className="gl-count"><b>53,020</b><em>on record</em></span>
                <span className="gl-go"><span>Orthopedic surgeons</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="neurosurgeon brain and spine surgery - small, hospital-bound, and mostly spine in practice. neurosurgeons">
                <span className="gl-letter" aria-hidden="true">N</span>
                <span className="gl-name">Neurosurgeon</span>
                <span className="gl-def">Brain and spine surgery - small, hospital-bound, and mostly spine in practice.</span>
                <span className="gl-count"><b>12,042</b><em>on record</em></span>
                <span className="gl-go"><span>Neurosurgeons</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="plastic surgeon reconstruction and cosmetic surgery - the same training, two different markets. plastic surgeons">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Plastic surgeon</span>
                <span className="gl-def">Reconstruction and cosmetic surgery - the same training, two different markets.</span>
                <span className="gl-count"><b>9,695</b><em>on record</em></span>
                <span className="gl-go"><span>Plastic surgeons</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="otolaryngologist (ent) medical and surgical care of the ear, nose, throat, head and neck. otolaryngologists (ent)">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Otolaryngologist (ENT)</span>
                <span className="gl-def">Medical and surgical care of the ear, nose, throat, head and neck.</span>
                <span className="gl-count"><b>19,640</b><em>on record</em></span>
                <span className="gl-go"><span>Otolaryngologists (ENT)</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="urologist surgery of the urinary tract - and the specialty most often confused with nephrology. urologists">
                <span className="gl-letter" aria-hidden="true">U</span>
                <span className="gl-name">Urologist</span>
                <span className="gl-def">Surgery of the urinary tract - and the specialty most often confused with nephrology.</span>
                <span className="gl-count"><b>20,295</b><em>on record</em></span>
                <span className="gl-go"><span>Urologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="obstetrician-gynecologist pregnancy and childbirth, plus the medical and surgical care of the reproductive system. obstetricians and gynecologists">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Obstetrician-gynecologist</span>
                <span className="gl-def">Pregnancy and childbirth, plus the medical and surgical care of the reproductive system.</span>
                <span className="gl-count"><b>77,460</b><em>on record</em></span>
                <span className="gl-go"><span>Obstetricians and gynecologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 04 — Hospital-based and diagnostic specialties */}
        <section className="gl-fam gl-tint" id="hospital-based-and-diagnostic-specialties" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-hospital" /><em>04</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Hospital-based and diagnostic specialties</h2></div>
              </div>
              <p>The specialties whose work happens where the facility is, not where the patient lives.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/lists" data-q="anesthesiologist anesthesia, pain medicine and critical care - and the care team that delivers them. anesthesiologists">
                <span className="gl-letter" aria-hidden="true">A</span>
                <span className="gl-name">Anesthesiologist</span>
                <span className="gl-def">Anesthesia, pain medicine and critical care - and the care team that delivers them.</span>
                <span className="gl-count"><b>85,032</b><em>on record</em></span>
                <span className="gl-go"><span>Anesthesiologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="radiologist the reading specialty - and the one where practice address tells you least. radiologists">
                <span className="gl-letter" aria-hidden="true">R</span>
                <span className="gl-name">Radiologist</span>
                <span className="gl-def">The reading specialty - and the one where practice address tells you least.</span>
                <span className="gl-count"><b>75,436</b><em>on record</em></span>
                <span className="gl-go"><span>Radiologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="pathologist diagnosis from tissue and from the laboratory - a small population with large budgets. pathologists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Pathologist</span>
                <span className="gl-def">Diagnosis from tissue and from the laboratory - a small population with large budgets.</span>
                <span className="gl-count"><b>27,781</b><em>on record</em></span>
                <span className="gl-go"><span>Pathologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="emergency medicine physician the specialty of whoever comes through the door, and the staffing groups behind it. emergency medicine physicians">
                <span className="gl-letter" aria-hidden="true">E</span>
                <span className="gl-name">Emergency medicine physician</span>
                <span className="gl-def">The specialty of whoever comes through the door, and the staffing groups behind it.</span>
                <span className="gl-count"><b>86,949</b><em>on record</em></span>
                <span className="gl-go"><span>Emergency medicine physicians</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 05 — Advanced practice and nursing */}
        <section className="gl-fam" id="advanced-practice-and-nursing" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-first-aid" /><em>05</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Advanced practice and nursing</h2></div>
              </div>
              <p>Nurse practitioners, physician assistants and registered nurses - the prescribers a physician list misses.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/nurses" data-q="nurse practitioner an advanced practice nurse who diagnoses and prescribes - within the scope the state allows. nurse practitioners">
                <span className="gl-letter" aria-hidden="true">N</span>
                <span className="gl-name">Nurse practitioner</span>
                <span className="gl-def">An advanced practice nurse who diagnoses and prescribes - within the scope the state allows.</span>
                <span className="gl-count"><b>566,086</b><em>on record</em></span>
                <span className="gl-go"><span>Nurse practitioners</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/nurses" data-q="family nurse practitioner the all-ages np certification, and the largest np population in the country. family nurse practitioners">
                <span className="gl-letter" aria-hidden="true">F</span>
                <span className="gl-name">Family nurse practitioner</span>
                <span className="gl-def">The all-ages NP certification, and the largest NP population in the country.</span>
                <span className="gl-count"><b>252,127</b><em>on record</em></span>
                <span className="gl-go"><span>Family nurse practitioners</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/nurses" data-q="registered nurse the largest healthcare profession, and what an identifier on the record does and does not mean. registered nurses">
                <span className="gl-letter" aria-hidden="true">R</span>
                <span className="gl-name">Registered nurse</span>
                <span className="gl-def">The largest healthcare profession, and what an identifier on the record does and does not mean.</span>
                <span className="gl-count"><b>260,236</b><em>on record</em></span>
                <span className="gl-go"><span>Registered nurses</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/nps-pas" data-q="physician assistant a generalist-trained licensed clinician who specialises by employment, and prescribes. physician assistants">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Physician assistant</span>
                <span className="gl-def">A generalist-trained licensed clinician who specialises by employment, and prescribes.</span>
                <span className="gl-count"><b>228,992</b><em>on record</em></span>
                <span className="gl-go"><span>Physician assistants</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 06 — Dentistry */}
        <section className="gl-fam gl-tint" id="dentistry" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-tooth" /><em>06</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Dentistry</h2></div>
              </div>
              <p>A separate profession with its own degrees, licenses and specialties.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/dentists" data-q="dentist an independently licensed profession, two interchangeable degrees, nine recognized specialties. dentists">
                <span className="gl-letter" aria-hidden="true">D</span>
                <span className="gl-name">Dentist</span>
                <span className="gl-def">An independently licensed profession, two interchangeable degrees, nine recognized specialties.</span>
                <span className="gl-count"><b>387,048</b><em>on record</em></span>
                <span className="gl-go"><span>Dentists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/dentists" data-q="general dentist dentistry outside the recognized specialties - and where practice ownership sits. general dentists">
                <span className="gl-letter" aria-hidden="true">G</span>
                <span className="gl-name">General dentist</span>
                <span className="gl-def">Dentistry outside the recognized specialties - and where practice ownership sits.</span>
                <span className="gl-count"><b>182,187</b><em>on record</em></span>
                <span className="gl-go"><span>General dentists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/dentists" data-q="orthodontist a recognized dental specialty, usually single-specialty and multi-site. orthodontists">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Orthodontist</span>
                <span className="gl-def">A recognized dental specialty, usually single-specialty and multi-site.</span>
                <span className="gl-count"><b>21,497</b><em>on record</em></span>
                <span className="gl-go"><span>Orthodontists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/dentists" data-q="pediatric dentist a recognized specialty for children, concentrated in metropolitan group practice. pediatric dentists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Pediatric dentist</span>
                <span className="gl-def">A recognized specialty for children, concentrated in metropolitan group practice.</span>
                <span className="gl-count"><b>17,813</b><em>on record</em></span>
                <span className="gl-go"><span>Pediatric dentists</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 07 — Behavioural health */}
        <section className="gl-fam" id="behavioural-health" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-brain" /><em>07</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Behavioural health</h2></div>
              </div>
              <p>Who may diagnose, who may prescribe, and which license sits behind each title.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/mental-health-providers" data-q="psychologist the doctoral behavioral health profession, and the one that does formal assessment. psychologists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Psychologist</span>
                <span className="gl-def">The doctoral behavioral health profession, and the one that does formal assessment.</span>
                <span className="gl-count"><b>185,649</b><em>on record</em></span>
                <span className="gl-go"><span>Psychologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/mental-health-providers" data-q="licensed counselor one classification, a dozen state titles - and why this entry stops where it does. counselors">
                <span className="gl-letter" aria-hidden="true">L</span>
                <span className="gl-name">Licensed counselor</span>
                <span className="gl-def">One classification, a dozen state titles - and why this entry stops where it does.</span>
                <span className="gl-count"><b>722,495</b><em>on record</em></span>
                <span className="gl-go"><span>Counselors</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/mental-health-providers" data-q="clinical social worker therapy and the practical circumstances around it - and a very large licensed population. social workers">
                <span className="gl-letter" aria-hidden="true">C</span>
                <span className="gl-name">Clinical social worker</span>
                <span className="gl-def">Therapy and the practical circumstances around it - and a very large licensed population.</span>
                <span className="gl-count"><b>509,689</b><em>on record</em></span>
                <span className="gl-go"><span>Social workers</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 08 — Therapy and rehabilitation */}
        <section className="gl-fam gl-tint" id="therapy-and-rehabilitation" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-person-simple-walk" /><em>08</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Therapy and rehabilitation</h2></div>
              </div>
              <p>Three therapy professions and the physician specialty that directs them.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/physical-occupational-therapists" data-q="physical therapist movement and function, doctoral entry, and mostly clinic chains rather than individuals. physical therapists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Physical therapist</span>
                <span className="gl-def">Movement and function, doctoral entry, and mostly clinic chains rather than individuals.</span>
                <span className="gl-count"><b>325,829</b><em>on record</em></span>
                <span className="gl-go"><span>Physical therapists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/physical-occupational-therapists" data-q="occupational therapist the everyday-tasks profession, and why occupation does not mean employment. occupational therapists">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Occupational therapist</span>
                <span className="gl-def">The everyday-tasks profession, and why occupation does not mean employment.</span>
                <span className="gl-count"><b>171,430</b><em>on record</em></span>
                <span className="gl-go"><span>Occupational therapists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/physical-occupational-therapists" data-q="speech-language pathologist more than speech - and a profession whose largest employer is the school system. speech-language pathologists">
                <span className="gl-letter" aria-hidden="true">S</span>
                <span className="gl-name">Speech-language pathologist</span>
                <span className="gl-def">More than speech - and a profession whose largest employer is the school system.</span>
                <span className="gl-count"><b>220,988</b><em>on record</em></span>
                <span className="gl-go"><span>Speech-language pathologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/physical-occupational-therapists" data-q="physiatrist (pm&amp;r) the physician specialty of function and non-surgical musculoskeletal care. physical medicine &amp; rehabilitation">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Physiatrist (PM&amp;R)</span>
                <span className="gl-def">The physician specialty of function and non-surgical musculoskeletal care.</span>
                <span className="gl-count"><b>29,699</b><em>on record</em></span>
                <span className="gl-go"><span>Physical Medicine &amp; Rehabilitation</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 09 — Eye care */}
        <section className="gl-fam" id="eye-care" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-eye" /><em>09</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Eye care</h2></div>
              </div>
              <p>Two professions, and where the line between them falls.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/optometrists-ophthalmologists" data-q="optometrist an independently licensed eye doctor, with scope set state by state. optometrists">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Optometrist</span>
                <span className="gl-def">An independently licensed eye doctor, with scope set state by state.</span>
                <span className="gl-count"><b>100,678</b><em>on record</em></span>
                <span className="gl-go"><span>Optometrists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/optometrists-ophthalmologists" data-q="ophthalmologist the surgical eye profession, and how it works alongside optometry. ophthalmologists">
                <span className="gl-letter" aria-hidden="true">O</span>
                <span className="gl-name">Ophthalmologist</span>
                <span className="gl-def">The surgical eye profession, and how it works alongside optometry.</span>
                <span className="gl-count"><b>37,312</b><em>on record</em></span>
                <span className="gl-go"><span>Ophthalmologists</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 10 — Other clinical professions */}
        <section className="gl-fam gl-tint" id="other-clinical-professions" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-pill" /><em>10</em></span>
                <div><div className="gl-kicker">Profession family</div><h2>Other clinical professions</h2></div>
              </div>
              <p>Independently licensed professions outside medicine, nursing and dentistry.</p>
            </div>
            <div className="gl-list">
              <Link className="gl-row" href="/chiropractors" data-q="chiropractor manual musculoskeletal practice, portal of entry in every state, almost entirely small business. chiropractors">
                <span className="gl-letter" aria-hidden="true">C</span>
                <span className="gl-name">Chiropractor</span>
                <span className="gl-def">Manual musculoskeletal practice, portal of entry in every state, almost entirely small business.</span>
                <span className="gl-count"><b>167,096</b><em>on record</em></span>
                <span className="gl-go"><span>Chiropractors</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="podiatrist a separate doctoral profession licensed to operate on the foot and ankle. podiatrists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Podiatrist</span>
                <span className="gl-def">A separate doctoral profession licensed to operate on the foot and ankle.</span>
                <span className="gl-count"><b>39,362</b><em>on record</em></span>
                <span className="gl-go"><span>Podiatrists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/pharmacists" data-q="pharmacist a doctoral profession with widening authority - and never the same thing as a pharmacy. pharmacists">
                <span className="gl-letter" aria-hidden="true">P</span>
                <span className="gl-name">Pharmacist</span>
                <span className="gl-def">A doctoral profession with widening authority - and never the same thing as a pharmacy.</span>
                <span className="gl-count"><b>334,910</b><em>on record</em></span>
                <span className="gl-go"><span>Pharmacists</span><i className="ph ph-arrow-right" /></span>
              </Link>
              <Link className="gl-row" href="/lists" data-q="registered dietitian the credentialled nutrition profession - and why nutritionist is not a reliable filter. registered dietitians">
                <span className="gl-letter" aria-hidden="true">R</span>
                <span className="gl-name">Registered dietitian</span>
                <span className="gl-def">The credentialled nutrition profession - and why nutritionist is not a reliable filter.</span>
                <span className="gl-count"><b>80,192</b><em>on record</em></span>
                <span className="gl-go"><span>Registered dietitians</span><i className="ph ph-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* 11 — Credential letters */}
        <section className="gl-fam gl-dark" id="credential-letters" data-fam="">
          <div className="wrap">
            <div className="gl-head">
              <div className="gl-head-l">
                <span className="gl-fam-ic"><i className="ph-duotone ph-text-aa" /><em>11</em></span>
                <div><div className="gl-kicker">Letters after a name</div><h2>Credential letters</h2></div>
              </div>
              <p>The letters after a name: what each degree or certification is, and what it does not tell you.</p>
            </div>
            <div className="gl-creds">
              <div className="gl-cred nolist" data-q="md doctor of medicine - a degree, not a license, and not a specialty. ">
                <span className="gl-cred-k">MD</span>
                <p>Doctor of Medicine - a degree, not a license, and not a specialty.</p>
                <span className="gl-cred-f"><em>— not a list of its own</em></span>
              </div>
              <div className="gl-cred nolist" data-q="do doctor of osteopathic medicine - a full physician license, and a growing share of the profession. ">
                <span className="gl-cred-k">DO</span>
                <p>Doctor of Osteopathic Medicine - a full physician license, and a growing share of the profession.</p>
                <span className="gl-cred-f"><em>— not a list of its own</em></span>
              </div>
              <Link href="/nurses" className="gl-cred" data-q="np nurse practitioner - same credential everywhere, different scope in every state. nurse practitioners">
                <span className="gl-cred-k">NP</span>
                <p>Nurse practitioner - same credential everywhere, different scope in every state.</p>
                <span className="gl-cred-f"><b>566,086</b><em>Nurse practitioners</em></span>
              </Link>
              <Link href="/nps-pas" className="gl-cred" data-q="pa-c physician assistant, certified - and the part of the abbreviation that carries information. physician assistants">
                <span className="gl-cred-k">PA-C</span>
                <p>Physician assistant, certified - and the part of the abbreviation that carries information.</p>
                <span className="gl-cred-f"><b>228,992</b><em>Physician assistants</em></span>
              </Link>
              <Link href="/lists" className="gl-cred" data-q="crna certified registered nurse anesthetist - much of the anesthesia workforce. nurse anesthetist, certified registered">
                <span className="gl-cred-k">CRNA</span>
                <p>Certified registered nurse anesthetist - much of the anesthesia workforce.</p>
                <span className="gl-cred-f"><b>80,946</b><em>Nurse Anesthetist, Certified Registered</em></span>
              </Link>
              <Link href="/dentists" className="gl-cred" data-q="dds doctor of dental surgery - one of two names for the same qualification. dentists">
                <span className="gl-cred-k">DDS</span>
                <p>Doctor of Dental Surgery - one of two names for the same qualification.</p>
                <span className="gl-cred-f"><b>387,048</b><em>Dentists</em></span>
              </Link>
              <Link href="/dentists" className="gl-cred" data-q="dmd doctor of dental medicine - a fact about the school, not about the dentist. dentists">
                <span className="gl-cred-k">DMD</span>
                <p>Doctor of Dental Medicine - a fact about the school, not about the dentist.</p>
                <span className="gl-cred-f"><b>387,048</b><em>Dentists</em></span>
              </Link>
              <Link href="/lists" className="gl-cred" data-q="dpm doctor of podiatric medicine - not an md or do, and licensed separately. podiatrists">
                <span className="gl-cred-k">DPM</span>
                <p>Doctor of Podiatric Medicine - not an MD or DO, and licensed separately.</p>
                <span className="gl-cred-f"><b>39,362</b><em>Podiatrists</em></span>
              </Link>
              <Link href="/pharmacists" className="gl-cred" data-q="pharmd doctor of pharmacy - plus the two other sets of letters that appear beside it. pharmacists">
                <span className="gl-cred-k">PharmD</span>
                <p>Doctor of Pharmacy - plus the two other sets of letters that appear beside it.</p>
                <span className="gl-cred-f"><b>334,910</b><em>Pharmacists</em></span>
              </Link>
              <Link href="/mental-health-providers" className="gl-cred" data-q="lcsw licensed clinical social worker - the license that allows independent therapy practice. social workers">
                <span className="gl-cred-k">LCSW</span>
                <p>Licensed clinical social worker - the license that allows independent therapy practice.</p>
                <span className="gl-cred-f"><b>509,689</b><em>Social workers</em></span>
              </Link>
              <Link href="/physical-occupational-therapists" className="gl-cred" data-q="pt physical therapist - the license, with the doctorate usually beside it. physical therapists">
                <span className="gl-cred-k">PT</span>
                <p>Physical therapist - the license, with the doctorate usually beside it.</p>
                <span className="gl-cred-f"><b>325,829</b><em>Physical therapists</em></span>
              </Link>
              <Link href="/physical-occupational-therapists" className="gl-cred" data-q="ot occupational therapist - and why occupation does not mean employment. occupational therapists">
                <span className="gl-cred-k">OT</span>
                <p>Occupational therapist - and why occupation does not mean employment.</p>
                <span className="gl-cred-f"><b>171,430</b><em>Occupational therapists</em></span>
              </Link>
              <Link href="/chiropractors" className="gl-cred" data-q="dc doctor of chiropractic - portal of entry, and no prescribing anywhere. chiropractors">
                <span className="gl-cred-k">DC</span>
                <p>Doctor of Chiropractic - portal of entry, and no prescribing anywhere.</p>
                <span className="gl-cred-f"><b>167,096</b><em>Chiropractors</em></span>
              </Link>
              <Link href="/optometrists-ophthalmologists" className="gl-cred" data-q="od doctor of optometry - and the state-by-state line with eye surgery. optometrists">
                <span className="gl-cred-k">OD</span>
                <p>Doctor of Optometry - and the state-by-state line with eye surgery.</p>
                <span className="gl-cred-f"><b>100,678</b><em>Optometrists</em></span>
              </Link>
            </div>
          </div>
        </section>

        <p className="gl-empty wrap" id="glEmpty" hidden>No profession or credential matches that search. Try a shorter word, or <Link href="/search">search providers</Link> instead.</p>

        <section className="gl-sec">
          <div className="wrap">
            <div className="gl-kicker">How to read these pages</div>
            <h2 className="gl-h2">Reference first, product second.</h2>
            <div className="gl-how">
              <article className="gl-c"><span className="gl-c-ic"><i className="ph-duotone ph-tree-structure" /></span><h3>A classification is not a sub-specialty</h3><p>Most physician sub-specialties are filed beneath a broader classification - a cardiologist sits under internal medicine. Filtering on the classification finds the sub-specialists too; filtering on one sub-specialty code does not. <Link href="/help">How the filters combine</Link>.</p></article>
              <article className="gl-c"><span className="gl-c-ic"><i className="ph-duotone ph-pen-nib" /></span><h3>Letters are filed, not verified</h3><p>The credentials on a record are what the provider wrote about themselves, so MD, DO and a fellowship may appear in any combination. What somebody practices comes from the specialty codes, never from the letters, and an identifier is not a license.</p></article>
              <article className="gl-c"><span className="gl-c-ic"><i className="ph-duotone ph-broadcast" /></span><h3>Every number here is read live</h3><p>Counts come from the register at the time the page is built for you. Where a figure cannot be read it is left out rather than shown as a zero, so a missing number means exactly that and nothing worse.</p></article>
              <article className="gl-c"><span className="gl-c-ic"><i className="ph-duotone ph-signpost" /></span><h3>Where to go for the data</h3><p><Link href="/lists">Lists by specialty and state</Link>, <Link href="/search">provider search</Link>, the <Link href="/directory">A to Z directory</Link>, or <Link href="/docs/api">the API</Link> for teams that would rather not click.</p></article>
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
      <script dangerouslySetInnerHTML={{ __html: `
(function(){
  var q=document.getElementById('glQ'),hits=document.getElementById('glHits'),empty=document.getElementById('glEmpty');
  if(!q)return;
  var items=[].slice.call(document.querySelectorAll('.gl-row,.gl-cred'));
  var fams=[].slice.call(document.querySelectorAll('[data-fam]'));
  items.forEach(function(el){var n=el.querySelector('.gl-name,.gl-cred-k');el._t=n.textContent;});
  function run(){
    var v=q.value.trim().toLowerCase(),shown=0;
    items.forEach(function(el){
      var ok=!v||(el.dataset.q||'').indexOf(v)>=0;
      el.classList.toggle('hide',!ok);if(ok)shown++;
      var n=el.querySelector('.gl-name,.gl-cred-k');
      if(!v||!ok){n.textContent=el._t;return;}
      var i=el._t.toLowerCase().indexOf(v);
      if(i<0){n.textContent=el._t;return;}
      n.innerHTML='';n.append(el._t.slice(0,i));
      var m=document.createElement('mark');m.className='gl-m';m.textContent=el._t.slice(i,i+v.length);
      n.append(m,el._t.slice(i+v.length));
    });
    fams.forEach(function(f){f.classList.toggle('hide',!!v&&!f.querySelector('.gl-row:not(.hide),.gl-cred:not(.hide)'));});
    hits.textContent=v?shown+' found':'';
    empty.hidden=!v||shown>0;
  }
  q.addEventListener('input',run);
  q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';run();}});
  var links=[].slice.call(document.querySelectorAll('.gl-jump a')),jump=document.querySelector('.gl-jump');
  links.forEach(function(a){a.addEventListener('click',function(e){
    var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;
    e.preventDefault();if(q.value){q.value='';run();}
    window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'});
  });});
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(ents){ents.forEach(function(en){
    if(!en.isIntersecting)return;
    var a=links.find(function(l){return l.getAttribute('href')==='#'+en.target.id;});if(!a)return;
    links.forEach(function(x){x.classList.toggle('on',x===a);});
    jump.scrollTo({left:a.offsetLeft-16,behavior:'smooth'});
  });},{rootMargin:'-35% 0px -60% 0px'});
  fams.forEach(function(f){io.observe(f);});
})();
      `}} />
    </>
  );
}

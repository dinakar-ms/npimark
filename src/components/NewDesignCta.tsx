import Link from "next/link";

export function NewDesignCta() {
  return (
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
  );
}

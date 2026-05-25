export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          ATS Compatibility Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Does Your Resume Actually{" "}
          <span className="text-[#58a6ff]">Pass ATS Filters?</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Upload your resume and get an instant compatibility score against Workday, Greenhouse, Lever, and more. Find out exactly why you're being rejected before it happens.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-base transition-colors"
        >
          Start Checking My Resume — $9/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access after payment.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            ["98%", "ATS systems covered"],
            ["<30s", "Scan time"],
            ["3x", "More interview callbacks"],
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl font-extrabold text-[#58a6ff]">{stat}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to land more interviews</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited resume scans",
              "Score against 10+ ATS systems",
              "Keyword gap analysis",
              "Formatting issue detection",
              "Actionable fix recommendations",
              "PDF & DOCX support",
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Instant Access
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Secure payment via Lemon Squeezy. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "What is an ATS and why does it matter?",
              a: "An Applicant Tracking System (ATS) is software used by 99% of Fortune 500 companies to automatically filter resumes before a human ever sees them. If your resume isn't formatted correctly or lacks the right keywords, it gets rejected automatically.",
            },
            {
              q: "Which ATS systems does this tool check against?",
              a: "We simulate filtering rules for Workday, Greenhouse, Lever, iCIMS, Taleo, BambooHR, and more — covering the vast majority of job postings you'll encounter.",
            },
            {
              q: "Is my resume data kept private?",
              a: "Yes. Your uploaded resume is processed in memory for analysis only and is never stored on our servers. Your data stays yours.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Resume ATS Bypass Checker. All rights reserved.
      </footer>
    </main>
  );
}

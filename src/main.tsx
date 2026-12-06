import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { education, experience, profile, skills } from "./data";
// @ts-ignore The bundler resolves this stylesheet side-effect import.
import { BrandLogoCard, companyBrands } from "./components/BrandLogoCard";
// @ts-ignore The bundler resolves this stylesheet side-effect import.
import {
  CertificateCard,
  credentials,
  TCredentialCategory,
} from "./components/CertificateCard";
// @ts-ignore The bundler resolves this stylesheet side-effect import.
import "./style.css";

const nav = [
  "Home",
  "Education",
  "Experience",
  "Skills",
  "Certifications",
  "Achievements",
  "Contact",
];

function Heading({
  n,
  title,
  desc,
}: {
  n: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-10">
      <p className="eyebrow">{n} / Portfolio</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {desc && <p className="mt-3 max-w-2xl text-muted">{desc}</p>}
    </div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  // const [filter, setFilter] = useState("All");
  type TCredentialFilter = "All" | TCredentialCategory;

  const [filter, setFilter] = useState<TCredentialFilter>("All");

  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="shell flex min-h-[72px] items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 font-bold text-navy"
            onClick={() => setMenu(false)}
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-sm text-white">
              AM
            </span>
            <span>
              Abdullah<span className="hidden sm:inline"> Al Mahmood</span>
            </span>
          </a>
          <button
            className="rounded border border-slate-300 px-3 py-2 lg:hidden"
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? "Close" : "Menu"}
          </button>
          <nav
            id="navigation"
            aria-label="Main navigation"
            className={`${menu ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-4 border-b bg-white p-6 text-sm font-medium lg:static lg:flex lg:flex-row lg:border-0 lg:bg-transparent lg:p-0`}
          >
            {nav.map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                onClick={() => setMenu(false)}
                className="hover:text-teal"
              >
                {n}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <section id="home" className="hero bg-navy text-white">
          <div className="shell grid items-center gap-12 py-16 md:grid-cols-[1.4fr_0.8fr] md:py-24">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-emerald-200">
                Quality · Engineering · Continuous improvement
              </p>
              <h1 className="text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl">
                Abdullah
                <br />
                Al Mahmood<span className="text-emerald-300">.</span>
              </h1>
              <p className="mt-5 text-xl text-emerald-100">
                Certified QA/QC Manager · CQM™ · CLSSBB™
              </p>
              <p className="mt-5 max-w-xl leading-8 text-slate-200">
                {profile.summary}
              </p>
              <p className="mt-5 text-sm text-slate-300">
                Johor, Malaysia &nbsp; / &nbsp; MSc in Industrial Engineering,
                UTM
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="btn bg-emerald-200 text-navy hover:bg-white"
                  href="#experience"
                >
                  Explore my experience <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="btn border border-white/40 text-white hover:bg-white/10"
                  href="#contact"
                >
                  Get in touch
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[320px]">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-3">
                <img
                  src="/profile.jpg"
                  alt="Abdullah Al Mahmood, professional portrait from CV"
                  width="336"
                  height="414"
                  className="w-full rounded-xl object-cover"
                />
                <div className="px-2 pb-2 pt-4">
                  <p className="font-semibold">
                    ISO 9001 & ISO 45001 Lead Auditor
                  </p>
                  <p className="mt-1 text-sm text-emerald-100">
                    Quality Assurance & Quality Control
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="border-b bg-white">
          <div className="shell grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
            {[
              ["12+", "Years of experience"],
              ["4", "Career roles"],
              ["10", "Certifications & trainings"],
              ["2024–25", "Quality Champion award"],
            ].map(([v, l]) => (
              <div key={l} className="border-l-2 border-teal pl-4">
                <p className="text-3xl font-bold text-navy">{v}</p>
                <p className="mt-1 text-sm text-muted">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <section id="education" className="section shell">
          <Heading
            n="01"
            title="Education"
            desc="Academic foundations in chemical engineering and advanced studies in industrial quality."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((e) => (
              <article key={e.degree} className="panel">
                <p className="eyebrow">
                  {e.date} · {e.status}
                </p>
                <h3 className="mt-3 text-xl font-bold text-navy">{e.degree}</h3>
                {e.focus && <p className="mt-1 text-teal">{e.focus}</p>}
                <p className="mt-4 font-medium">{e.school}</p>
                <p className="mt-2 text-sm text-muted">{e.place}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="section bg-white">
          <div className="shell">
            <Heading
              n="02"
              title="Professional experience"
              desc="A career spanning chemical production, analytical laboratories and quality leadership."
            />

            <div className="border-l-2 border-teal/30 pl-6 sm:pl-9">
              {experience.map((e, i) => {
                const brand =
                  companyBrands[e.company as keyof typeof companyBrands];

                return (
                  <article
                    key={`${e.company}-${e.role}-${i}`}
                    className="relative mb-6 rounded-xl border border-slate-200 p-5 sm:p-7"
                  >
                    <span className="absolute -left-[32px] top-8 h-3.5 w-3.5 rounded-full bg-teal ring-4 ring-white sm:-left-[44px]" />

                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <p className="eyebrow">{e.company}</p>
                        <h3 className="mt-2 text-2xl font-bold text-navy">
                          {e.role}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          {e.partner} · {e.place}
                        </p>

                        <span className="mt-4 inline-flex rounded-full bg-paper px-3 py-2 text-xs font-semibold text-navy">
                          {e.date}
                        </span>
                      </div>

                      {brand && (
                        <BrandLogoCard
                          name={brand.name}
                          logo={brand.logo}
                          website={brand.website}
                        />
                      )}
                    </div>

                    <ul className="mt-5 space-y-2 text-sm leading-7 text-muted">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="text-teal" aria-hidden="true">
                            ✓
                          </span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    {i === 0 && (
                      <p className="mt-4 text-xs text-muted">
                        Employment certificate records the formal role as
                        Manager, Technical Services Department.
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="section shell">
          <Heading
            n="03"
            title="Technical expertise"
            desc="Combining industrial quality systems, analytical techniques and data-driven process improvement."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {skills.map((s, i) => (
              <article className="panel" key={s.title}>
                <p className="text-sm font-semibold text-teal">0{i + 1}</p>
                <h3 className="mt-3 text-xl font-bold text-navy">{s.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-paper px-3 py-2 text-sm text-navy"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications & Training */}
        <section id="certifications" className="section bg-white">
          <div className="shell">
            <Heading
              n="04"
              title="Certifications & Training"
              desc="Professional certifications, specialized technical training and industry recognition. Explore the original credentials to learn more about my professional development."
            />

            {/* Credential statistics */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: "Total Credentials",
                  count: credentials.length,
                },
                {
                  label: "Certifications",
                  count: credentials.filter(
                    (c) => c.category === "Certification",
                  ).length,
                },
                {
                  label: "Technical Training",
                  count: credentials.filter((c) => c.category === "Training")
                    .length,
                },
                {
                  label: "Industry Awards",
                  count: credentials.filter((c) => c.category === "Award")
                    .length,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center sm:p-5"
                >
                  <p className="text-3xl font-bold text-teal">
                    {item.count.toString().padStart(2, "0")}
                  </p>

                  <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Credential filters */}
            <div
              className="mb-8 flex flex-wrap items-center gap-2"
              aria-label="Filter credentials"
            >
              {(["All", "Certification", "Training", "Award"] as const).map(
                (f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                    className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                      filter === f
                        ? "border-navy bg-navy text-white shadow-sm"
                        : "border-slate-300 bg-white text-navy hover:border-teal hover:text-teal"
                    }`}
                  >
                    {f === "All"
                      ? "All credentials"
                      : f === "Certification"
                        ? "Certifications"
                        : f === "Award"
                          ? "Awards"
                          : "Training"}
                  </button>
                ),
              )}
            </div>

            {/* Certificate gallery */}
            <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {credentials
                .filter((c) => filter === "All" || c.category === filter)
                .map((c) => (
                  <CertificateCard key={c.pdf} credential={c} />
                ))}
            </div>

            {/* Gallery footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted">
                Showing{" "}
                {
                  credentials.filter(
                    (c) => filter === "All" || c.category === filter,
                  ).length
                }{" "}
                of {credentials.length} professional credentials.
              </p>
            </div>
          </div>
        </section>

        <section id="achievements" className="section shell">
          <Heading n="05" title="Achievements & recognition" />
          <article className="grid overflow-hidden rounded-2xl bg-navy text-white md:grid-cols-[1fr_1fr]">
            <div className="p-8 md:p-10">
              <p className="eyebrow !text-emerald-200">
                Featured recognition · FY 2024–2025
              </p>
              <h3 className="mt-4 text-3xl font-semibold">
                PETRONAS Quality Champion Award
              </h3>
              <p className="mt-4 leading-7 text-slate-200">
                Recognized by United Group for outstanding contribution to the
                business. The CV highlights implementation of IMS and PIAQA
                guidelines to improve product quality.
              </p>
            </div>
            <div className="flex items-center bg-white p-4">
              <img
                loading="lazy"
                src="/quality-award.jpg"
                alt="PETRONAS Quality Champion Award certificate, FY 2024–2025"
                className="w-full rounded-lg"
              />
            </div>
          </article>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="panel">
              <h3 className="text-xl font-bold text-navy">
                QA/QC laboratory compliance
              </h3>
              <p className="mt-3 text-muted">
                Implemented laboratory requirements under PIAQA, QMS, IMS, BPC
                and BSTI and maintained audit compliance across PETRONAS
                lubricant operations.
              </p>
            </article>
            <article className="panel">
              <h3 className="text-xl font-bold text-navy">
                SAP & ISO/IEC 17025 implementation
              </h3>
              <p className="mt-3 text-muted">
                Contributed to SAP S/4HANA Laboratory Module and ISO/IEC
                17025:2017 implementation at MJL Bangladesh Ltd., including
                measurement uncertainty and method validation.
              </p>
            </article>
            <article className="panel">
              <h3 className="text-xl font-bold text-navy">
                Professional membership
              </h3>
              <p className="mt-3 text-muted">
                The Institution of Engineers, Bangladesh (IEB).
              </p>
            </article>
            <article className="panel">
              <h3 className="text-xl font-bold text-navy">Languages</h3>
              <p className="mt-3 text-muted">
                English — full professional proficiency (TOEFL 96). Bengali —
                first language.
              </p>
            </article>
          </div>
        </section>

        <section id="contact" className="bg-navy py-16 text-white">
          <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="eyebrow !text-emerald-200">06 / Contact</p>
              <h2 className="mt-3 text-3xl font-bold">Let's connect.</h2>
              <p className="mt-3 max-w-xl text-slate-200">
                For professional discussions in quality management, industrial
                engineering, laboratory operations and continuous improvement.
              </p>
              <p className="mt-4 text-sm text-emerald-100">
                {profile.location}
              </p>
            </div>
            <a
              className="btn break-all bg-emerald-200 text-navy hover:bg-white"
              href={`mailto:${profile.email}`}
            >
              {profile.email} ↗
            </a>
          </div>
        </section>
      </main>
      <footer className="bg-[#0b202d] py-6 text-sm text-slate-300">
        <div className="shell flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Abdullah Al Mahmood</span>
          <a href="#home" className="hover:text-white">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

export type TCredentialCategory = "Certification" | "Training" | "Award";

type TCredential = {
  title: string;
  issuer: string;
  date: string;
  category: TCredentialCategory;
  image: string;
  pdf: string;
};

// const certificatePath = `${(import.meta as ImportMeta & { env: { BASE_URL: string } }).env.BASE_URL}certificates/`;
const BASE_URL = import.meta.env.BASE_URL;

// export const credentials: TCredential[] = [
//   {
//     title: "Certified QA/QC Manager (CQM)",
//     issuer: "ABI Certifications, USA",
//     date: "Oct 2026",
//     category: "Certification",
//     image:
//       "../../public/certificate-images/CQM-ABI-Certification_page-0001.webp",
//     pdf: "../../public/certificates/CQM-ABI-Certification.pdf",
//   },
//   {
//     title: "ISO 45001:2018 Lead Auditor",
//     issuer: "BGMC · Exemplar Global",
//     date: "Oct 2026",
//     category: "Certification",
//     image:
//       "../../public/certificate-images/ISO-45001-2018-Lead-Auditor_page-0001.webp",
//     pdf: "../../public/certificates/ISO-45001-2018-Lead-Auditor.pdf",
//   },
//   {
//     title: "Lean Six Sigma Black Belt",
//     issuer: "BGMC",
//     date: "Sep 2026",
//     category: "Certification",
//     image:
//       "../../public/certificate-images/Lean-Six-Sigma-Black-Belt_page-0001.webp",
//     pdf: "../../public/certificates/Lean-Six-Sigma-Black-Belt.pdf",
//   },
//   {
//     title: "ISO 9001:2015 Lead Auditor",
//     issuer: "BGMC · Exemplar Global",
//     date: "Aug 2026",
//     category: "Certification",
//     image:
//       "../../public/certificate-images/ISO-9001-2015-Lead-Auditor_pages-to-jpg-0001.webp",
//     pdf: "../../public/certificates/ISO-9001-2015-Lead-Auditor.pdf",
//   },
//   {
//     title: "Quality Champion Award",
//     issuer: "United Group · PETRONAS",
//     date: "FY 2024–2025",
//     category: "Award",
//     image:
//       "../../public/certificate-images/Quality-Champion-Award_Petronas_page-0001.webp",
//     pdf: "../../public/certificates/Quality-Champion-Award_Petronas.pdf",
//   },
//   {
//     title: "Internal Auditor Training – ISO 9001, 14001 & 45001",
//     issuer: "Hermitage of Management & Standards Ltd.",
//     date: "Apr 2024",
//     category: "Training",
//     image:
//       "../../public/certificate-images/Internal-Auditor-trainning-on-ISO-9001,-14001,-45001_page-0001.webp",
//     pdf: "../../public/certificates/Internal-Auditor-trainning-on-ISO-9001,-14001,-45001.pdf",
//   },
//   {
//     title: "ISO 14001:2015 & ISO 45001:2018 Awareness Training",
//     issuer: "Hermitage of Management & Standards Ltd.",
//     date: "Oct 2020",
//     category: "Training",
//     image:
//       "../../public/certificate-images/Awareness-Traning-on-ISO-14001-2015-&-ISO-45001-2018-Requiremnts_page-0001.webp",
//     pdf: "../../public/certificates/Awareness-Traning-on-ISO-14001-2015-&-ISO-45001-2018-Requiremnts.pdf",
//   },
//   {
//     title: "Fire Fighting, Fire Prevention, Rescue & First Aid",
//     issuer: "Bangladesh Fire Service & Civil Defence",
//     date: "Dec 2018",
//     category: "Training",
//     image:
//       "../../public/certificate-images/Fire-Fighting,-Fire-Prevention,-Rescue-& First-Aid-Training_page-0001.webp",
//     pdf: "../../public/certificates/Fire-Fighting,-Fire-Prevention,-Rescue-& First-Aid-Training.pdf",
//   },
//   {
//     title: "ISO 9001:2015 Awareness Program",
//     issuer: "Hermitage of Management & Standards",
//     date: "Feb 2018",
//     category: "Training",
//     image:
//       "../../public/certificate-images/Awareness-Program-on-ISO-9001-2015-Requirments_page-0001.webp",
//     pdf: "../../public/certificates/Awareness-Program-on-ISO-9001-2015-Requirments.pdf",
//   },
//   {
//     title: "Industrial Process Unit Operation & Process Control Technique",
//     issuer: "Training Institute for Chemical Industries (TICI)",
//     date: "Sep 2012",
//     category: "Training",
//     image:
//       "../../public/certificate-images/Industrial-Process-Unit-Operation-and-Process-Control-Technique_page-0001.webp",
//     pdf: "../../public/certificates/Industrial-Process-Unit-Operation-and-Process-Control-Technique.pdf",
//   },
// ];

export const credentials: TCredential[] = [
  {
    title: "Certified QA/QC Manager (CQM)",
    issuer: "ABI Certifications, USA",
    date: "Oct 2026",
    category: "Certification",
    image: "certificate-images/CQM-ABI-Certification_page-0001.webp",
    pdf: "certificates/CQM-ABI-Certification.pdf",
  },
  {
    title: "ISO 45001:2018 Lead Auditor",
    issuer: "BGMC · Exemplar Global",
    date: "Oct 2026",
    category: "Certification",
    image: "certificate-images/ISO-45001-2018-Lead-Auditor_page-0001.webp",
    pdf: "certificates/ISO-45001-2018-Lead-Auditor.pdf",
  },
  {
    title: "Lean Six Sigma Black Belt",
    issuer: "BGMC",
    date: "Sep 2026",
    category: "Certification",
    image: "certificate-images/Lean-Six-Sigma-Black-Belt_page-0001.webp",
    pdf: "certificates/Lean-Six-Sigma-Black-Belt.pdf",
  },
  {
    title: "ISO 9001:2015 Lead Auditor",
    issuer: "BGMC · Exemplar Global",
    date: "Aug 2026",
    category: "Certification",
    image:
      "certificate-images/ISO-9001-2015-Lead-Auditor_pages-to-jpg-0001.webp",
    pdf: "certificates/ISO-9001-2015-Lead-Auditor.pdf",
  },
  {
    title: "Quality Champion Award",
    issuer: "United Group · PETRONAS",
    date: "FY 2024–2025",
    category: "Award",
    image: "certificate-images/Quality-Champion-Award_Petronas_page-0001.webp",
    pdf: "certificates/Quality-Champion-Award_Petronas.pdf",
  },
  {
    title: "Internal Auditor Training – ISO 9001, 14001 & 45001",
    issuer: "Hermitage of Management & Standards Ltd.",
    date: "Apr 2024",
    category: "Training",
    image:
      "certificate-images/Internal-Auditor-trainning-on-ISO-9001,-14001,-45001_page-0001.webp",
    pdf: "certificates/Internal-Auditor-trainning-on-ISO-9001,-14001,-45001.pdf",
  },
  {
    title: "ISO 14001:2015 & ISO 45001:2018 Awareness Training",
    issuer: "Hermitage of Management & Standards Ltd.",
    date: "Oct 2020",
    category: "Training",
    image:
      "certificate-images/Awareness-Traning-on-ISO-14001-2015-&-ISO-45001-2018-Requiremnts_page-0001.webp",
    pdf: "certificates/Awareness-Traning-on-ISO-14001-2015-&-ISO-45001-2018-Requiremnts.pdf",
  },
  {
    title: "Fire Fighting, Fire Prevention, Rescue & First Aid",
    issuer: "Bangladesh Fire Service & Civil Defence",
    date: "Dec 2018",
    category: "Training",
    image:
      "certificate-images/Fire-Fighting,-Fire-Prevention,-Rescue-& First-Aid-Training_page-0001.webp",
    pdf: "certificates/Fire-Fighting,-Fire-Prevention,-Rescue-& First-Aid-Training.pdf",
  },
  {
    title: "ISO 9001:2015 Awareness Program",
    issuer: "Hermitage of Management & Standards",
    date: "Feb 2018",
    category: "Training",
    image:
      "certificate-images/Awareness-Program-on-ISO-9001-2015-Requirments_page-0001.webp",
    pdf: "certificates/Awareness-Program-on-ISO-9001-2015-Requirments.pdf",
  },
  {
    title: "Industrial Process Unit Operation & Process Control Technique",
    issuer: "Training Institute for Chemical Industries (TICI)",
    date: "Sep 2012",
    category: "Training",
    image:
      "certificate-images/Industrial-Process-Unit-Operation-and-Process-Control-Technique_page-0001.webp",
    pdf: "certificates/Industrial-Process-Unit-Operation-and-Process-Control-Technique.pdf",
  },
];

export const CertificateCard = ({
  credential: c,
}: {
  credential: TCredential;
}) => {
  //   const imageUrl = `${certificatePath}${c.image}`;
  //   const pdfUrl = `${certificatePath}${c.pdf}`;

  const imageUrl = `${BASE_URL}${c.image}`;
  const pdfUrl = `${BASE_URL}${c.pdf}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg">
      {/* Certificate image preview */}
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${c.title} certificate in a new tab`}
        className="relative block overflow-hidden border-b border-slate-100 bg-slate-50"
      >
        <div className="flex h-56 w-full items-center justify-center p-4 sm:h-60">
          <img
            src={imageUrl}
            alt={`Abdullah Al-Mahmood – ${c.title} certificate`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy shadow-md">
            Open full certificate ↗
          </span>
        </div>
      </a>

      {/* Credential information */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              c.category === "Award"
                ? "bg-amber-50 text-amber-700"
                : c.category === "Certification"
                  ? "bg-teal/10 text-teal"
                  : "bg-slate-100 text-slate-600"
            }`}
          >
            {c.category}
          </span>

          <span className="text-xs font-medium text-muted">{c.date}</span>
        </div>

        {/* Certificate title */}
        <h3 className="mt-4 text-lg font-bold leading-snug text-navy">
          {c.title}
        </h3>

        {/* Issuing organization */}
        <p className="mt-2 text-sm leading-6 text-muted">{c.issuer}</p>

        {/* Keep the button aligned at the bottom */}
        <div className="mt-auto pt-5">
          <div className="border-t border-slate-100 pt-4">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-teal/20 bg-teal/5 px-4 py-3 text-sm font-semibold text-teal transition-colors duration-300 hover:bg-teal hover:text-white"
            >
              <span>View Certificate</span>

              {/* External link icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13 5h6v6" />
                <path d="M19 5l-9 9" />
                <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
              </svg>
            </a>

            <p className="mt-2 text-center text-[11px] text-muted">
              PDF document · Opens in a new tab
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

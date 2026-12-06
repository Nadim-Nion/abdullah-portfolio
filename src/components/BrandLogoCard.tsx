export const companyBrands = {
  "United Lube Oil Ltd.": {
    name: "PETRONAS",
    logo: "../../public/PETRONAS_Logo.png",
    website: "https://www.petronas.com/",
  },
  "MJL Bangladesh Ltd.": {
    name: "ExxonMobil",
    logo: "../../public/ExonMobil_Logo.jpg",
    website: "https://corporate.exxonmobil.com/",
  },
} as const;

type TBrandLogoCardProps = {
  name: string;
  logo: string;
  website?: string;
};

export const BrandLogoCard = ({ name, logo, website }: TBrandLogoCardProps) => {
  const content = (
    <div className="flex h-[150px] w-[170px] flex-col items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-[78px] w-full items-center justify-center rounded-xl bg-white px-3">
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          className="max-h-[48px] w-full object-contain"
        />
      </div>

      <div className="text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Associated Brand
        </p>
        <p className="mt-1 text-sm font-bold text-navy">{name}</p>
      </div>
    </div>
  );

  if (website) {
    return (
      <a
        href={website}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${name} official website`}
        className="shrink-0"
      >
        {content}
      </a>
    );
  }

  return <div className="shrink-0">{content}</div>;
};

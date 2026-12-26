const host =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export const owner = { name: "Metawee Maithong" };

export const site = {
  name: owner.name,
  /** The word on the lobby doors when the site opens, and on the curtain on the way home. */
  opening: "PORTFOLIO",
  title: `${owner.name} | Personal Developer Portfolio`,
  description:
    "Personal developer portfolio of Metawee Maithong. Exploring the intersection of thoughtful design and technology through web and mobile applications.",
  /** Set NEXT_PUBLIC_SITE_URL to the full address, including any folder, before publishing. */
  url: host ?? "http://localhost:3000",
};

/** Leave a value as null until it is confirmed. The pages adapt on their own. */
export const contact: {
  email: string | null;
  github: { label: string; href: string };
  links: { label: string; href: string }[];
  /** Put the file in public/ and set the path, for example "/resume.pdf". */
  resume: string | null;
} = {
  email: "metawee.m1a@gmail.com",
  github: { label: "metawee200502-coder", href: "https://github.com/metawee200502-coder" },
  links: [],
  resume: null,
};

export const navigation = [
  { label: "Works", thai: "ผลงาน", href: "/works" },
  { label: "Expertise", thai: "ความเชี่ยวชาญ", href: "/expertise" },
  { label: "About", thai: "เกี่ยวกับฉัน", href: "/about" },
  { label: "Archive", thai: "คลังข้อมูล", href: "/archive" },
  { label: "Contact", thai: "ติดต่อ", href: "/contact" },
];

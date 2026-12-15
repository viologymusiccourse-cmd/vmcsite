export const SITE = {
  name: "Viology Music Course",
  logoSrc: "/assets/img/logo.png",
  tagline: "Good music shapes hearts & minds",
  director: "Mari Valisa",
  phone: "+62 851-2139-0093",
  phoneRaw: "+6285121390093",
  whatsapp: "6285121390093",
  email: "viologymusiccourse@gmail.com",
  instagram: "viologymusiccourse",
  instagramUrl: "https://www.instagram.com/viologymusiccourse/",
  address: "Jl. Goshen Permai No. 26, Cihanjuang Rahayu, Kec. Parongpong, Kabupaten Bandung Barat, Jawa Barat 40559",
  mapsUrl: "https://maps.app.goo.gl/DxxG8jfVNE735czx5",
  mapsEmbed: "https://www.google.com/maps?q=-6.8068712,107.5797228&z=17&output=embed",
  year: new Date().getFullYear(),
} as const;

export function waLink(text = "Halo Viology Music Course, saya ingin info les musik / trial class.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Viology Music Course", href: "/about-us" },
      { label: "School Director", href: "/school-director" },
    ],
  },
  {
    label: "Education System",
    href: "/education-system",
    children: [
      { label: "Learning Aspects", href: "/learning-aspects" },
      { label: "Grading System", href: "/grading-system" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Regular", href: "/regular" },
      { label: "Fun Class", href: "/fun-class" },
      { label: "Diploma", href: "/diploma" },
      { label: "Children With Special Needs", href: "/children-with-special-needs" },
      { label: "Baby Class", href: "/baby-class" },
    ],
  },
  { label: "Viology Experience", href: "/experience" },
  { label: "The Gift of Music", href: "/the-gift-of-music" },
  { label: "Career & Business", href: "/career-business" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Location", href: "/location" },
];

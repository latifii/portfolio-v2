export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Next.js + HeroUI",
  description: "Make beautiful websites regardless of your design experience.",
  navItems: [
    {
      label: "خانه",
      href: "/",
    },
    {
      label: "درباره ما",
      href: "/About",
    },
  ],
  navMenuItems: [
    {
      label: "داشبورد",
      href: "/dashboard",
    },
    {
      label: "پروفایل",
      href: "/profile",
    },

    {
      label: "تنظیمات",
      href: "/settings",
    },
    {
      label: "خروج",
      href: "/logout",
    },
  ],
};

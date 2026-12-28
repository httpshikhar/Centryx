import type { NextConfig } from "next";

const legacyRedirects = [
  { source: "/index.html", destination: "/" },
  { source: "/about.html", destination: "/about" },
  { source: "/services.html", destination: "/services" },
  { source: "/portfolio.html", destination: "/work" },
  { source: "/portfolio-detail.html", destination: "/work" },
  { source: "/contact.html", destination: "/contact" },
  { source: "/landing.html", destination: "/contact" },
  { source: "/service-details.html", destination: "/services" },
  { source: "/web-design-development.html", destination: "/services/website-design-development" },
  { source: "/cms.based.website.html", destination: "/services/cms-based-websites" },
  { source: "/e-commerce-solutions.html", destination: "/services/e-commerce-solutions" },
  { source: "/mobile-app-development.html", destination: "/services/mobile-app-development" },
  { source: "/search-engine-optimization.html", destination: "/services/search-engine-optimization" },
  { source: "/website-maintenace.html", destination: "/services/website-maintenance" },
  { source: "/projects/Grafton-Lodge.html", destination: "/work/grafton-lodge" },
  { source: "/projects/House-of-Billiards.html", destination: "/work/house-of-billiards" },
  { source: "/projects/Hyper-Global.html", destination: "/work/hyperglobal" },
  { source: "/projects/KJS-Technologies.html", destination: "/work/kjs-technologies" },
  { source: "/projects/LN-Medical-Collage.html", destination: "/work/ln-medical-college" },
  { source: "/projects/Mediconation.html", destination: "/work/mediconation" },
  { source: "/projects/Optimum-Air-Co.html", destination: "/work/optimum-air-co" },
  { source: "/projects/Peplok-Influencer-Network.html", destination: "/work/peplok" },
  { source: "/projects/Powertech-Electrical.html", destination: "/work/powertech-electrical" },
  { source: "/projects/Reliance-Educare.html", destination: "/work/reliance-educare" },
  { source: "/projects/SustinenTech.html", destination: "/work/sustinen-tech" },
  { source: "/projects/Co-Living.html", destination: "/work" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return legacyRedirects.map((redirect) => ({ ...redirect, permanent: true }));
  },
};

export default nextConfig;

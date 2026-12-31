import apex from "../assets/apex.jpg";
import aurum from "../assets/aurum.jpg";
import fixzeno from "../assets/fixzeno.jpg";

// Client projects. Edit the details / features / tech below if anything changes.
export const projects = [
  {
    title: "FixZeno — Doorstep Phone Repair",
    category: "Local Business",
    client: "FixZeno, Manchester (UK)",
    image: fixzeno,
    desc: "Live business website for a UK phone & tablet repair company, with online quotes and WhatsApp booking.",
    details:
      "FixZeno is a doorstep phone and tablet repair service in Manchester, UK. The client needed a website that turns local Google searches into booked repairs. I designed and built the full site: a step-by-step repair quote tool, a transparent price list, service-area pages, an accessories shop, a blog and one-tap WhatsApp booking. It is SEO-optimised with LocalBusiness structured data so customers in Manchester, Salford and Stockport can find it.",
    features: [
      "Step-by-step repair quote & booking flow",
      "Transparent price list for every device and fault",
      "WhatsApp, call and email booking for quick conversions",
      "Local SEO: service-area pages + schema.org LocalBusiness data",
      "Accessories shop, blog and order tracking",
      "Fast, mobile-first design on a custom domain",
    ],
    tech: ["React", "Tailwind", "SEO"],
    live: "https://www.fixzeno.co.uk/",
    github: "",
  },
  {
    title: "Apex — AI-Powered Marketplace",
    category: "E-commerce",
    client: "Client project",
    image: apex,
    desc: "Multi-vendor e-commerce marketplace where shoppers describe what they need and AI finds the right product.",
    details:
      "Apex is a multi-vendor marketplace built for a client who wanted shopping to feel effortless. Instead of guessing keywords, buyers type what they need (\"a gaming laptop under Rs 200,000\") and the AI search matches intent across thousands of listings from independent sellers. Sellers get their own store, product management and analytics, while buyers get flash sales, live order tracking and a 24/7 AI support assistant. The result is a modern, conversion-focused store across 12 categories.",
    features: [
      "Natural-language AI product search",
      "Multi-vendor seller stores, dashboard and analytics",
      "Cart, checkout, cash on delivery and order tracking",
      "Flash sales with live countdown & trending picks",
      "24/7 AI chat support for buyers",
      "Light / dark mode, fully responsive UI",
    ],
    tech: ["React", "Node.js", "Tailwind", "AI"],
    live: "https://frontend-rosy-omega-11.vercel.app/",
    github: "",
  },
  {
    title: "Aurum Estates — Premium Real Estate",
    category: "Real Estate",
    client: "Client project",
    image: aurum,
    desc: "Luxury property listing platform for a real estate agency, with smart search and agent enquiries.",
    details:
      "Aurum Estates is a premium real estate website built for a property agency selling villas, apartments, houses, plots and commercial spaces across major Pakistani cities. Visitors can filter by property type, city and budget, browse featured listings with full details, and send enquiries straight to an agent. Owners can list their own property through the Sell page. The elegant dark-and-gold design was created to match the agency's high-end brand and build trust with buyers.",
    features: [
      "Property search by type, city and budget",
      "Featured listings with price, beds, baths and area",
      "Enquiry flow that connects buyers with agents",
      "Sell-your-property page for owners",
      "User login / sign-up and AI chat assistant",
      "Premium, fully responsive brand design",
    ],
    tech: ["React", "Node.js", "Tailwind"],
    live: "https://real-estate-chi-three-31.vercel.app/",
    github: "",
  },
];

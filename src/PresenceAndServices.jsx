import { useState, useEffect, useMemo } from "react";
import { Search, ArrowRight } from "lucide-react";
import {Link} from 'react-router-dom'
/* ------------------------------------------------------------------------ */
/*  Shared defaults — reuse across pages, or pass your own via props        */
/* ------------------------------------------------------------------------ */

 const DEFAULT_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh",
  "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Union Territory", "Uttar Pradesh", "Uttarakhand", "West Bengal",
].map((name) => ({ name, slug: name.toLowerCase().replace(/\s+/g, "-") }));

 const DEFAULT_CITIES = [
  "Mumbai", "Delhi", "Bengaluru", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad",
  "Jaipur", "Lucknow", "Surat", "Nagpur", "Indore", "Bhopal", "Patna", "Chandigarh",
  "Coimbatore", "Kochi", "Visakhapatnam", "Vijayawada", "Guwahati", "Bhubaneswar",
  "Ranchi", "Raipur", "Dehradun", "Shimla", "Srinagar", "Jammu", "Gurugram", "Noida",
  "Ghaziabad", "Faridabad", "Thane", "Nashik", "Madurai", "Tiruchirappalli", "Salem",
  "Vellore", "Mysuru", "Mangalore", "Amritsar", "Ludhiana", "Jalandhar", "Varanasi",
  "Kanpur", "Agra", "Meerut", "Rajkot", "Vadodara", "Jodhpur", "Udaipur", "Kota",
  "Siliguri", "Asansol", "Durgapur", "Warangal", "Nellore", "Guntur",
  "Thiruvananthapuram", "Kozhikode",
].map((name) => ({ name, slug: name.toLowerCase().replace(/\s+/g, "-") }));

const DEFAULT_SERVICES = [
 { label: "Private Limited Company Registration", path: "/registration/private-limited-company" },
  { label: "LLP Registration", path: "/registration/llp" },
  { label: "One Person Company Registration", path: "/registration/one-person-company" },
  { label: "Partnership Firm Registration", path: "/registration/partnership-firm" },
  { label: "Sole Proprietorship Registration", path: "/registration/sole-proprietorship" },
  { label: "GST Registration", path: "/registration/gst" },
  { label: "MSME Registration", path: "/registration/msme" },
  { label: "FSSAI Registration", path: "/registration/fssai" },
  { label: "Trademark Registration", path: "/registration/trademark" },
  { label: "IEC Registration", path: "/registration/iec" },
  { label: "DPIIT Startup India Registration", path: "/registration/dpiit-startup" },
  { label: "Shop Establishment Registration", path: "/registration/shop-establishment" },
  { label: "Trade License Registration", path: "/registration/trade-license" },
];

/* ------------------------------------------------------------------------ */
/*  Shared styles — self-contained so the component works on any page       */
/*  without relying on that page's own <style> block.                       */
/* ------------------------------------------------------------------------ */

function PresenceStyles() {
  return (
    <style>{`
      @keyframes zcShimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
      .zc-shimmer {
        background: linear-gradient(90deg, #EFF2F8 25%, #E3E8F2 37%, #EFF2F8 63%);
        background-size: 800px 100%;
        animation: zcShimmer 1.4s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .zc-shimmer { animation: none !important; }
      }
    `}</style>
  );
}

/* ------------------------------------------------------------------------ */
/*  Eyebrow + Chip — shared building blocks                                 */
/* ------------------------------------------------------------------------ */

export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-[#B76E1B]">
      <span className="h-px w-6 bg-[#D98E2B]" />
      {children}
    </span>
  );
}

export function Chip({ label, href = "#" }) {
  return (
    <Link 
      to={href}
      className="group inline-flex items-center gap-1.5 rounded-full border border-[#DADFE8] bg-white px-4 py-2 text-sm text-[#2C3346] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D98E2B] hover:bg-[#FFF7EA] hover:shadow-[0_6px_16px_-8px_rgba(217,142,43,0.55)]"
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-[#D98E2B] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}

/* ------------------------------------------------------------------------ */
/*  PresenceSection — searchable state/city chip directory                  */
/* ------------------------------------------------------------------------ */

/**
 * @param {string} serviceName  Human label used in copy and chips, e.g. "GST registration",
 *                               "Udyam (MSME) registration", "Labour license registration".
 * @param {string} basePath     URL base the chips link into, e.g. "/gst-registration/".
 *                               Must include leading and trailing slash.
 * @param {{name:string,slug:string}[]} [states]  Defaults to DEFAULT_STATES.
 * @param {{name:string,slug:string}[]} [cities]  Defaults to DEFAULT_CITIES.
 * @param {string} [eyebrow]    Defaults to "Coverage".
 * @param {string} [title]      Defaults to "Our presence across India".
 * @param {number} [initialCount]  How many chips show before "Show all". Defaults to 18.
 */
export function PresenceSection({
  serviceName,
  basePath,
  states = DEFAULT_STATES,
  cities = DEFAULT_CITIES,
  eyebrow = "Coverage",
  title = "Our presence across India",
  initialCount = 18,
}) {
  const [tab, setTab] = useState("state");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(t);
  }, []);

  const activeList = tab === "state" ? states : cities;
  const filtered = useMemo(
    () => activeList.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [activeList, query]
  );
  const visible = showAll ? filtered : filtered.slice(0, initialCount);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PresenceStyles />
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl text-[#101B33] sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-[#4B5265]">
        We file {serviceName.toLowerCase()}s pan-India. Search a state or city below.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-full border border-[#DADFE8] bg-white p-1">
          {["state", "city"].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setQuery("");
                setShowAll(false);
              }}
              className={`rounded-full px-5 py-2 text-sm capitalize transition-colors duration-200 ${
                tab === t ? "bg-[#101B33] text-white" : "text-[#4B5265] hover:text-[#101B33]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8891A6]" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
            placeholder={`Search ${tab}s…`}
            className="w-full rounded-full border border-[#DADFE8] bg-white py-2 pl-10 pr-4 text-sm text-[#101B33] outline-none transition-colors focus:border-[#D98E2B]"
          />
        </div>
      </div>

      {!mounted ? (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="zc-shimmer h-10 rounded-full" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap gap-3">
            {visible.map((item) => (
              <Chip
                key={item.slug}
                label={`${serviceName} in ${item.name}`}
                href={`${basePath}${item.slug}/`}
              />
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-[#8891A6]">No {tab} matches “{query}”.</p>
            )}
          </div>

          {filtered.length > initialCount && (
            <button
              onClick={() => setShowAll((s) => !s)}
              className="mt-6 text-sm font-medium text-[#B76E1B] underline decoration-1 underline-offset-4 transition-colors hover:text-[#D98E2B]"
            >
              {showAll ? "Show fewer" : `Show all ${filtered.length} ${tab}s`}
            </button>
          )}
        </>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/*  PopularServicesSection — chip cloud of cross-sell links                 */
/* ------------------------------------------------------------------------ */

/**
 * @param {string[]} [services]   Defaults to DEFAULT_SERVICES.
 * @param {string} [eyebrow]      Defaults to "Explore more".
 * @param {string} [title]        Defaults to "Our popular services".
 * @param {(service:string)=>string} [getHref]  Builds each chip's href. Defaults to "#".
 * @param {"light"|"white"} [surface]  "light" = pale panel background (default), "white" = plain section.
 */
export function PopularServicesSection({
  services = DEFAULT_SERVICES,
  eyebrow = "Explore more",
  title = "Our popular services",
  surface = "light",
}) {
  return (
    <section className={surface === "light" ? "bg-[#EFF2F8] py-20" : "py-20"}>
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 font-display text-3xl text-[#101B33] sm:text-4xl">{title}</h2>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
         {services.map((s) => (
                      <Chip key={s.path} label={s.label} href={s.path} />
                    ))}
        </div>
      </div>
    </section>
  );
}

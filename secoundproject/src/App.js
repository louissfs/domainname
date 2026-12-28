import { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

/* ------------------------------------------------------------------
   1. EMAILJS SETTINGS
------------------------------------------------------------------- */
const EMAILJS_SERVICE_ID = "service_s1vvrhg";
const EMAILJS_TEMPLATE_ID = "template_76dhcrr";
const EMAILJS_PUBLIC_KEY = "RZ8INcDWPwXAiIrx2";

/* ------------------------------------------------------------------
   2. DOMAIN LIST + PRICES
------------------------------------------------------------------- */
const RAW = {
  "Energy & Infrastructure": [
    ["AfricaColdStorage.com", 1500000],
    ["AfricaGasHub.com", 2500000],
    ["AfricanLNG.com", 3500000],
    ["AmericasLNG.com", 2500000],
    ["AsianLNG.com", 2500000],
    ["EastAfricaSolar.com", 750000],
    ["IberianPower.com", 995000],
    ["JohorDataCenters.com", 1500000],
    ["KenyaGrid.com", 995000],
    ["LatAmTradeData.com", 750000],
    ["MexicoColdChain.com", 995000],
    ["NigeriaGasMarket.com", 995000],
    ["USGridData.com", 1500000],
    ["WindFarmRepairs.com", 495000],
    ["ArabianVolt.com", 750000],
    ["MidNautical.com", 1500],
    ["MaritimeFire.com", 995000],
    ["EcoLatch.com", 3500],
    ["BaliElectric.com", 2500],
    ["BedouinSolar.com", 195000],
    ["BusanFreight.com", 4500],
    ["EnergyAmman.com", 2500],
    ["FireHarbour.com", 5000],
    ["FireMaritime.com", 495000],
    ["GulfSolarFarm.com", 750000],
    ["IranCrudeRoutes.com", 2500],
    ["IranEnergyAtlas.com", 995000],
    ["IranGasTransit.com", 995000],
    ["IranOilFields.com", 995000],
    ["JebelAliFreight.com", 995000],
    ["MaritimeAlarm.com", 3500],
    ["QingdaoFreight.com", 4500],
    ["RotterdamFreight.com", 750000],
    ["SafetyNautical.com", 3500],
    ["SingaporeShipSupply.com", 995000],
    ["GasSaudi.com", 2500],
  ],
  "Real Estate & Travel": [
    ["AndalusiaEstates.com", 750000],
    ["AndesVillas.com", 1800],
    ["CycladesEstates.com", 750000],
    ["DolomitesVillas.com", 750000],
    ["DouroEstates.com", 4500],
    ["ExumaEstates.com", 750000],
    ["GuanacasteEstates.com", 750000],
    ["KyotoVillas.com", 5000],
    ["LagosResidences.com", 4500],
    ["LoireVillas.com", 4500],
    ["LuberonEstates.com", 5000],
    ["NamibiaVillas.com", 3500],
    ["ValaisChalets.com", 5000],
    ["CongoProperty.org", 1800],
    ["BatumiGeorgia.com", 1800],
    ["NansanaCity.com", 1800],
    ["Kasangati.com", 1000],
    ["Kyengera.com", 1000],
    ["KampalaGuide.com", 2500],
    ["AdjarianCuisine.com", 2500],
    ["AmmanFlights.com", 3500],
    ["AmmanOffices.com", 2500],
    ["AmmanRestaurants.com", 4500],
    ["AmmanTaxi.com", 2500],
    ["AmmanVisa.com", 4500],
    ["AustraliaReefTours.com", 1800],
    ["CanadaRailTrips.com", 5000],
    ["DubaiRentalYields.com", 750000],
    ["HotelsAmman.com", 3500],
    ["IndiaWeddingVenues.com", 5000],
    ["JapanRailTrips.com", 750000],
    ["JordanCarRentals.com", 4500],
    ["JordanFlights.com", 5000],
    ["JordanResorts.com", 995000],
    ["KarajGuide.com", 1000],
    ["MadridArtTours.com", 3500],
    ["MashhadGuide.com", 1500],
    ["MunichEventVenues.com", 5000],
    ["OmanVillaRentals.com", 750000],
    ["ParisEventSpaces.com", 5000],
    ["ParisLuxuryStays.com", 995000],
    ["QatarBookings.com", 495000],
    ["QatarCarRentals.com", 3500],
    ["QomGuide.com", 1000],
    ["SaudiVillaRentals.com", 750000],
    ["SingaporeCondoRentals.com", 750000],
    ["SwissSkiTrips.com", 1800],
    ["TripsToJordan.com", 4500],
    ["VillasAmman.com", 3500],
  ],
  "Wine & Vineyards": [
    ["AlgarveVineyards.com", 4500],
    ["EtnaVineyards.com", 3500],
    ["NapaVineyardSales.com", 2000],
  ],
  "Finance & News": [
    ["BourseEquity.com", 1950000],
    ["BoursePost.com", 2200],
    ["BourseReport.com", 750000],
    ["BourseLive.com", 995000],
    ["BourseAsia.com", 2500000],
    ["DohaWealth.com", 2000000],
    ["BankCongo.com", 995000],
    ["ClimateFiling.com", 1500000],
    ["AboutCocoa.com", 1000000],
    ["TopCocoa.com", 995000],
    ["ElMundoSport.com", 2200],
    ["ElMundoMedia.com", 750000],
    ["ElMundoFM.com", 2200],
    ["RoyalCourt.io", 2200],
    ["BandarAbbasBrief.com", 1000],
    ["ExportJordan.com", 495000],
    ["JordanFM.com", 3500],
    ["JordanLoans.com", 2200],
    ["SubtropicalClimate.com", 5000],
    ["TVAmman.com", 2500],
  ],
  "Education & Careers": [
    ["CongoUniversity.com", 750000],
    ["EduPrimeNexus.com", 1200],
    ["TutorHarbour.com", 495000],
    ["PupilGlobe.com", 495000],
    ["Brainstructor.com", 750000],
    ["MentorGlobe.com", 750000],
    ["SeniorJobSearch.com", 495000],
    ["SolicitorsNetwork.com", 995000],
    ["MiningCongo.com", 750000],
    ["2MillionLearners.com", 2500000],
    ["AcademyAmman.com", 1500],
    ["AmmanLawyers.com", 3500],
    ["AmmanSchool.com", 2500],
    ["BangkokCounsel.com", 2500],
    ["BerlinTutor.com", 2500],
    ["BillionStudent.com", 1500000],
    ["BothellLaw.com", 1500],
    ["BrisbaneCounsel.com", 2500],
    ["BrisbaneTutor.com", 2500],
    ["BristolTutor.com", 2000],
    ["CalgaryCounsel.com", 2500],
    ["DakarLaw.com", 1200],
    ["DavosLaw.com", 3500],
    ["DelhiTutor.com", 2500],
    ["DubboLaw.com", 1200],
    ["DublinCounsel.com", 3500],
    ["DublinTutor.com", 2500],
    ["EdinburghTutor.com", 3000],
    ["GlasgowTutor.com", 2500],
    ["GrazLaw.com", 2500],
    ["HongKongCounsel.com", 5000],
    ["JobsAmman.com", 2500],
    ["LawBrisbane.com", 3500],
    ["LawCambridge.com", 3500],
    ["LawTokyo.com", 5000],
    ["LearnersGlobe.com", 1500000],
    ["LewesLaw.com", 1500],
    ["LinzLaw.com", 2500],
    ["LomeLaw.com", 1500],
    ["MadridTutor.com", 2500],
    ["MelbourneCounsel.com", 3500],
    ["MelbourneTutor.com", 3500],
    ["MilanTutor.com", 3000],
    ["MinneapolisCounsel.com", 2500],
    ["MontrealCounsel.com", 3500],
    ["MumbaiTutor.com", 2500],
    ["OttawaCounsel.com", 3000],
    ["OxfordCounsel.com", 4500],
    ["ParisCounsel.com", 5000],
    ["ParisTutor.com", 3500],
    ["PittsburghCounsel.com", 2500],
    ["PortlandCounsel.com", 3000],
    ["PrahaLaw.com", 2500],
    ["RabatLaw.com", 2500],
    ["SanJoseCounsel.com", 3500],
    ["SchoolAmman.com", 2500],
    ["SfaxLaw.com", 1000],
    ["SingaporeCounsel.com", 5000],
    ["StudentsGlobe.com", 1950000],
    ["SuvaLaw.com", 1500],
    ["UniversityAmman.com", 1200],
  ],
  "Lifestyle & Brands": [
    ["CallAChauffeur.com", 1500],
    ["eCornwall.com", 1500],
    ["GetLifestyled.com", 1500],
    ["Welmish.com", 1000000],
    ["Phamarcie.com", 1000],
    ["Phamarcy.com", 1000],
    ["AlarmCall.io", 1000],
    ["AlarmCall.net", 1000],
    ["ArtJordan.com", 5000],
    ["BanffPhysio.com", 3500],
    ["BeethovenWorld.com", 995000],
    ["BerneDental.com", 2500],
    ["CardiffArt.com", 2000],
    ["CodeJordan.com", 1000],
    ["ComposersGlobe.com", 750000],
    ["DavosDental.com", 3500],
    ["DohaPhysio.com", 2500],
    ["DubaiAlarm.com", 2500],
    ["GrazDental.com", 2500],
    ["JakartaArt.com", 2500],
    ["LinzDental.com", 2500],
    ["LiverpoolArt.com", 2500],
    ["LyonPlumber.com", 2500],
    ["ManchesterAlarm.com", 1000],
    ["ManilaArt.com", 2500],
    ["MusiciansGlobe.com", 750000],
    ["NadiDental.com", 1500],
    ["NewHavenArt.com", 2000],
    ["NewYorkSOS.com", 3500],
    ["PaloAltoArt.com", 3500],
    ["Paris1800.com", 1000],
    ["PuneArt.com", 2000],
    ["SantaMonicaArt.com", 3500],
    ["SingaporeAlarm.com", 3500],
    ["SportBali.com", 2500],
    ["SportOslo.com", 2500],
    ["SydneyAlarm.com", 3500],
    ["YahundaAmichai.com", 1000],
    ["ZugSport.com", 2000],
    ["ZurichArt.com", 3500],
    ["ArtrixStudios.com", 1000],
  ],
};

const DOMAINS = Object.entries(RAW).flatMap(([category, list]) =>
  list.map(([name, price]) => ({ name, category, price }))
);

const splitName = (full) => {
  const i = full.indexOf(".");
  return i === -1
    ? { label: full, tld: "" }
    : { label: full.slice(0, i), tld: full.slice(i) };
};

const CATEGORY_HERO = {
  All: {
    image:
      "https://images.unsplash.com/photo-1547841243-eacb14453cd9?fm=jpg&q=80&w=2000&auto=format&fit=crop",
    headline: "Acquire Category-Defining Domains",
    subtitle:
      "Curated digital real estate across energy, finance, travel, and global brands.",
    watermark: "DOMAIN PORTFOLIO",
  },
  "Energy & Infrastructure": {
    image:
      "https://www.haskoning.com/-/media/images/markets/energy/energy-infrastructure-h.jpeg?h=1047&iar=0&w=1920&hash=56d4a602b86923f2e9031a544aa158d2",
    headline: "Harness the Power of Energy",
    subtitle:
      "Providing authoritative domain names for clean power, grids, and global infrastructure.",
    watermark: "ENERGY & POWER",
  },
  "Real Estate & Travel": {
    image:
      "https://images.unsplash.com/photo-1780899518194-8188a0cf1670?fm=jpg&q=80&w=2000&auto=format&fit=crop",
    headline: "Signature Names for Global Destinations",
    subtitle:
      "Memorable regional domains built for luxury estates, resorts, and travel platforms.",
    watermark: "ESTATES & TRAVEL",
  },
  "Wine & Vineyards": {
    image:
      "https://halleckvineyard.com/wp-content/uploads/2021/08/shutterstock_673632667-1000px.jpg",
    headline: "Rooted in Heritage & Terroir",
    subtitle:
      "Distinctive vineyard and estate domains for wineries, brokers, and collectors.",
    watermark: "WINE & VINEYARDS",
  },
  "Finance & News": {
    image:
      "https://images.unsplash.com/photo-1617761141732-d481912af1a9?fm=jpg&q=80&w=2000&auto=format&fit=crop",
    headline: "Built for Markets & Media",
    subtitle:
      "Credible, authoritative names tailored for financial publishing and capital firms.",
    watermark: "FINANCE & NEWS",
  },
  "Education & Careers": {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLnMy7cFLo0owqsMRBeqyiPy8Cn_b5DKcOj6xiE-c6rQ&s=10",
    headline: "Shaping the Future of Learning",
    subtitle:
      "Trusted academic, tutoring, legal, and career domains across global cities.",
    watermark: "EDUCATION",
  },
  "Lifestyle & Brands": {
    image:
      "https://www.luxurylifestylemag.co.uk/wp-content/uploads/2019/07/bigstock-Luxury-travel-vacation-woman-l-281413894.jpg",
    headline: "Modern Identities Ready to Launch",
    subtitle:
      "Clean, brandable .com and .io names crafted for art, wellness, and local services.",
    watermark: "LIFESTYLE",
  },
};

const CATEGORY_USE_CASES = {
  "Energy & Infrastructure": [
    "Clean Energy Portal",
    "Logistics & Freight",
    "Grid Analytics",
    "B2B Commodities",
  ],
  "Real Estate & Travel": [
    "Luxury Property Portal",
    "Boutique Rentals",
    "Destination Guide",
    "Hospitality Brand",
  ],
  "Wine & Vineyards": [
    "Vineyard Brokerage",
    "Wine Estate Brand",
    "Tasting & Tourism",
    "Collector Club",
  ],
  "Finance & News": [
    "Market Intelligence",
    "Financial Newsletter",
    "Wealth Advisory",
    "Media Network",
  ],
  "Education & Careers": [
    "EdTech Platform",
    "Online Course Hub",
    "Tutoring Marketplace",
    "Legal & Career Directory",
  ],
  "Lifestyle & Brands": [
    "Consumer Brand",
    "Local Clinic / Studio",
    "Art & Culture Hub",
    "SaaS / App Identity",
  ],
};

const getDomainFromUrl = () => {
  const name = new URLSearchParams(window.location.search).get("domain");
  if (!name) return null;
  return DOMAINS.find((d) => d.name.toLowerCase() === name.toLowerCase()) || null;
};

/* ------------------------------------------------------------------
   3. NAVBAR
------------------------------------------------------------------- */
function Navbar({ onHome, showBack, overHero = false }) {
  return (
    <nav className={`nav ${overHero ? "nav-hero" : ""}`}>
      <div className="nav-inner">
        <button className="brand" onClick={onHome} aria-label="Home">
          <span className="brand-wn" aria-hidden="true">
            
            <span className="brand-n">W</span>
            <span className="brand-w">elmish</span>
          </span>
        </button>

        {showBack ? (
          <button className="nav-link" onClick={onHome}>
            All domains
          </button>
        ) : (
          <span className="nav-right">{DOMAINS.length} domains</span>
        )}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------
   4. DETAIL PAGE
------------------------------------------------------------------- */
function DomainPage({ domain, onBack, onHome, onSelect }) {
  const formRef = useRef(null);
  const offerInputRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [offerValue, setOfferValue] = useState("");
  const [copied, setCopied] = useState(false);

  const { label, tld } = splitName(domain.name);
  const hero = CATEGORY_HERO[domain.category] || CATEGORY_HERO.All;
  const useCases = CATEGORY_USE_CASES[domain.category] || [
    "Flagship Brand",
    "Marketplace",
    "Lead Generation",
    "Global Expansion",
  ];

  // Quick offer chips derived from domain.price
  const midOffer = Math.round((domain.price * 0.8) / 50) * 50;
  const lowOffer = Math.round((domain.price * 0.65) / 50) * 50;

  const similar = DOMAINS.filter(
    (d) => d.category === domain.category && d.name !== domain.name
  ).slice(0, 12);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onKey = (e) => e.key === "Escape" && onBack();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onBack]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const f = new FormData(formRef.current);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          domain: domain.name,
          from_name: f.get("from_name"),
          from_email: f.get("from_email"),
          phone: f.get("phone") || "Not provided",
          offer: f.get("offer") || `Asking price ($${domain.price})`,
          message: f.get("message"),
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <>
      <Navbar onHome={onHome} showBack overHero />

      {/* Subtle Category Banner */}
      <div className="detail-hero">
        <img src={hero.image} alt="" className="detail-hero-img" />
        <div className="detail-hero-fade" aria-hidden="true" />
      </div>

      <div className="detail">
        <div className="detail-wrap">
          {/* Breadcrumb + Copy Link */}
          <div className="detail-topbar">
            <div className="breadcrumbs">
              <button className="back" onClick={onBack}>
                ← All domains
              </button>
              <span className="crumb-sep">/</span>
              <span className="crumb-cat">{domain.category}</span>
            </div>

            <button
              type="button"
              className="copy-btn"
              onClick={handleCopyLink}
            >
              {copied ? "✓ Link copied" : "Copy link"}
            </button>
          </div>

          <h1 className="detail-title">
            {label}
            <span>{tld}</span>
          </h1>

          <div className="detail-status-row">
            <span className="status-pill">
              <span className="status-dot" />
              Available for acquisition
            </span>
            <span className="asking-pill">
              Asking price: <b>${domain.price.toLocaleString()} USD</b>
            </span>
          </div>

          <hr className="detail-rule" />

          {/* 2-Column Layout: Left Details & Trust | Right Sticky Offer Form */}
          <div className="detail-grid">
            <div className="detail-left">
              <section className="info-block">
                <h2 className="section-title">Domain overview</h2>
                <div className="spec-grid">
                  <div className="spec-item">
                    <span className="spec-label">Extension</span>
                    <strong className="spec-val">{tld || ".com"}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Length</span>
                    <strong className="spec-val">{label.length} chars</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Category</span>
                    <strong className="spec-val">{domain.category}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Transfer</span>
                    <strong className="spec-val">Escrow.com</strong>
                  </div>
                </div>
              </section>

              <section className="info-block">
                <h2 className="section-title">Ideal for</h2>
                <div className="use-cases">
                  {useCases.map((u) => (
                    <span key={u} className="use-case-pill">
                      {u}
                    </span>
                  ))}
                </div>
              </section>

              <section className="info-block">
                <h2 className="section-title">How acquisition works</h2>
                <ol className="steps-list">
                  <li>
                    <span className="step-num">01</span>
                    <div>
                      <strong>Submit your offer or inquiry</strong>
                      <p>
                        Send your offer using the form. We respond personally
                        within one business day.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">02</span>
                    <div>
                      <strong>Protected Escrow payment</strong>
                      <p>
                        Once terms are agreed, payment is handled safely via
                        Escrow.com (wire, card, or ACH).
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">03</span>
                    <div>
                      <strong>Fast ownership transfer</strong>
                      <p>
                        Domain authorization code or registrar push delivered
                        within 24–48 hours.
                      </p>
                    </div>
                  </li>
                </ol>
              </section>
            </div>

            {/* Right Sticky Offer Card */}
            <aside id="inquiry" className="inquiry-card">
              <div className="inquiry-head">
                <h2 className="section-title" style={{ margin: 0 }}>
                  Make an offer
                </h2>
                <span className="inquiry-price">
                  ${domain.price.toLocaleString()}
                </span>
              </div>
              <p className="inquiry-sub">
                Inquire about <b>{domain.name}</b> — ask a question or submit an
                offer below.
              </p>

              {status === "sent" ? (
                <div className="sent">
                  <div className="sent-tick">✓</div>
                  <h3>Inquiry sent</h3>
                  <p>
                    Thanks. We received your message about <b>{domain.name}</b>{" "}
                    and will reply to your email soon.
                  </p>
                  <button className="btn btn-ghost" onClick={onBack}>
                    Back to domains
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit}>
                  <div className="offer-chips-wrap">
                    <span className="chips-label">Quick offer (USD)</span>
                    <div className="offer-chips">
                      {[domain.price, midOffer, lowOffer].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          className={`offer-chip ${
                            offerValue === String(amt) ? "offer-chip-on" : ""
                          }`}
                          onClick={() => setOfferValue(String(amt))}
                        >
                          ${amt.toLocaleString()}
                          {amt === domain.price ? " (Buy)" : ""}
                        </button>
                      ))}
                      <button
                        type="button"
                        className="offer-chip"
                        onClick={() => {
                          setOfferValue("");
                          offerInputRef.current?.focus();
                        }}
                      >
                        Custom
                      </button>
                    </div>
                  </div>

                  <label>
                    Your offer in USD (optional)
                    <input
                      ref={offerInputRef}
                      name="offer"
                      inputMode="numeric"
                      value={offerValue}
                      onChange={(e) => setOfferValue(e.target.value)}
                      placeholder={`Asking: $${domain.price.toLocaleString()} USD`}
                    />
                  </label>

                  <div className="row">
                    <label>
                      Your name
                      <input
                        name="from_name"
                        required
                        autoComplete="name"
                        placeholder="Full name"
                      />
                    </label>
                    <label>
                      Email
                      <input
                        name="from_email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <label>
                    Phone / WhatsApp (optional)
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+971 …"
                    />
                  </label>

                  <label>
                    Message
                    <textarea
                      name="message"
                      rows="4"
                      required
                      defaultValue={`Hello, I am interested in acquiring ${domain.name}.`}
                    />
                  </label>

                  {status === "error" && (
                    <p className="error">
                      The message could not be sent. Check your connection and
                      try again.
                    </p>
                  )}

                  <button
                    className="btn btn-primary btn-wide"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send inquiry"}
                  </button>

                  <ul className="points">
                    <li>Escrow protected</li>
                    <li>Reply within 1 business day</li>
                    <li>No obligation</li>
                  </ul>
                </form>
              )}
            </aside>
          </div>

          {similar.length > 0 && (
            <div className="similar">
              <h2 className="section-title">More in {domain.category}</h2>
              <div className="alt-grid">
                {similar.map((d) => {
                  const p = splitName(d.name);
                  return (
                    <div className="alt-row" key={d.name}>
                      <span className="alt-name">
                        {p.label}
                        <b>{p.tld}</b>
                      </span>
                      <span className="alt-price">
                        ${d.price.toLocaleString()}
                      </span>
                      <button
                        className="btn btn-small"
                        onClick={() => onSelect(d)}
                      >
                        Select
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   5. MAIN APP
------------------------------------------------------------------- */
export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("name");
  const [selected, setSelected] = useState(() => getDomainFromUrl());

  const categories = ["All", ...Object.keys(RAW)];

  useEffect(() => {
    const onPop = () => setSelected(getDomainFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openDomain = (d) => {
    setSelected(d);
    const url = new URL(window.location.href);
    url.searchParams.set("domain", d.name);
    window.history.pushState({}, "", url);
  };

  const closeDetail = () => {
    setSelected(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("domain");
    window.history.pushState({}, "", url);
  };

  const resetHome = () => {
    setSelected(null);
    setQuery("");
    setCategory("All");
    const url = new URL(window.location.href);
    url.searchParams.delete("domain");
    window.history.pushState({}, "", url);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DOMAINS.filter(
      (d) =>
        (category === "All" || d.category === category) &&
        d.name.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) =>
      sort === "za" ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name)
    );
  }, [query, category, sort]);

  if (selected) {
    return (
      <DomainPage
        key={selected.name}
        domain={selected}
        onBack={closeDetail}
        onHome={resetHome}
        onSelect={openDomain}
      />
    );
  }

  const hero = CATEGORY_HERO[category] || CATEGORY_HERO.All;

  return (
    <>
      <Navbar onHome={resetHome} showBack={false} overHero />

      <header className="cat-hero">
        <img
          key={hero.image}
          src={hero.image}
          alt={category}
          className="cat-hero-img"
        />
        <div className="cat-hero-scrim" aria-hidden="true" />
        <div className="cat-hero-fade" aria-hidden="true" />

        <div className="cat-hero-inner">
          <div className="cat-hero-row">
            <div className="cat-hero-left">
              <h1 className="cat-hero-title">{hero.headline}</h1>
              <button
                type="button"
                className="cat-hero-cta"
                onClick={() =>
                  document
                    .getElementById("domains-panel")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Domains <span aria-hidden="true">↗</span>
              </button>
            </div>

            <p className="cat-hero-sub">{hero.subtitle}</p>
          </div>

          <div className="cat-hero-watermark" aria-hidden="true">
            {hero.watermark}
          </div>
        </div>
      </header>

      <div className="page">
        <section id="domains-panel" className="panel">
          <div className="toolbar">
            <input
              className="search"
              type="search"
              placeholder="Search a domain…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search domains"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort domains"
            >
              <option value="name">Sort: A to Z</option>
              <option value="za">Sort: Z to A</option>
            </select>
          </div>

          <div className="filters" role="tablist" aria-label="Categories">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                className={`pill ${category === c ? "pill-on" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="empty">
              <p>No domain matches “{query}”.</p>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="table-card">
              <div className="table-head">
                <h2>All Domains</h2>
                <span className="count-badge">
                  {visible.length} of {DOMAINS.length}
                </span>
              </div>
              <table className="dtable">
                <thead>
                  <tr>
                    <th>Domains</th>
                    <th>Category</th>
                    <th aria-hidden="true"></th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((d) => (
                    <tr
                      key={d.name}
                      tabIndex={0}
                      onClick={() => openDomain(d)}
                      onKeyDown={(e) => e.key === "Enter" && openDomain(d)}
                      aria-label={`${d.name}. Open details`}
                    >
                      <td className="d-name">{d.name}</td>
                      <td>
                        <span className="tag">{d.category}</span>
                      </td>
                      <td className="chev">›</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="foot">
          <p>Send an inquiry on any domain to get a price.</p>
        </footer>
      </div>
    </>
  );
}

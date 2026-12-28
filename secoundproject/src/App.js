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
    ["africacoldstorage.com", 2500],
    ["africagashub.com", 2500],
    ["africanlng.com", 2500],
    ["americaslng.com", 2500],
    ["asianlng.com", 2500],
    ["eastafricasolar.com", 2500],
    ["iberianpower.com", 2500],
    ["johordatacenters.com", 2500],
    ["kenyagrid.com", 2500],
    ["latamtradedata.com", 2500],
    ["mexicocoldchain.com", 2500],
    ["nigeriagasmarket.com", 2500],
    ["usgriddata.com", 2500],
    ["windfarmrepairs.com", 2500],
    ["arabianvolt.com", 2500],
    ["midnautical.com", 2500],
    ["maritimefire.com", 2500],
    ["ecolatch.com", 2500],
    ["balielectric.com", 2500],
    ["bedouinsolar.com", 2500],
    ["busanfreight.com", 2500],
    ["energyamman.com", 2500],
    ["fireharbour.com", 2500],
    ["firemaritime.com", 2500],
    ["gulfsolarfarm.com", 2500],
    ["irancruderoutes.com", 2500],
    ["iranenergyatlas.com", 2500],
    ["irangastransit.com", 2500],
    ["iranoilfields.com", 2500],
    ["jebelalifreight.com", 2500],
    ["maritimealarm.com", 2500],
    ["qingdaofreight.com", 2500],
    ["rotterdamfreight.com", 2500],
    ["safetynautical.com", 2500],
    ["singaporeshipsupply.com", 2500],
    ["gassaudi.com", 2500],
  ],
  "Real Estate & Travel": [
    ["andalusiaestates.com", 1800],
    ["andesvillas.com", 1800],
    ["cycladesestates.com", 1800],
    ["dolomitesvillas.com", 1800],
    ["douroestates.com", 1800],
    ["exumaestates.com", 1800],
    ["guanacasteestates.com", 1800],
    ["kyotovillas.com", 1800],
    ["lagosresidences.com", 1800],
    ["loirevillas.com", 1800],
    ["luberonestates.com", 1800],
    ["namibiavillas.com", 1800],
    ["valaischalets.com", 1800],
    ["congoproperty.org", 1800],
    ["batumigeorgia.com", 1800],
    ["nansanacity.com", 1800],
    ["kasangati.com", 1800],
    ["kyengera.com", 1800],
    ["kampalaguide.com", 1800],
    ["adjariancuisine.com", 1800],
    ["ammanflights.com", 1800],
    ["ammanoffices.com", 1800],
    ["ammanrestaurants.com", 1800],
    ["ammantaxi.com", 1800],
    ["ammanvisa.com", 1800],
    ["australiareeftours.com", 1800],
    ["canadarailtrips.com", 1800],
    ["dubairentalyields.com", 1800],
    ["hotelsamman.com", 1800],
    ["indiaweddingvenues.com", 1800],
    ["japanrailtrips.com", 1800],
    ["jordancarrentals.com", 1800],
    ["jordanflights.com", 1800],
    ["jordanresorts.com", 1800],
    ["karajguide.com", 1800],
    ["madridarttours.com", 1800],
    ["mashhadguide.com", 1800],
    ["municheventvenues.com", 1800],
    ["omanvillarentals.com", 1800],
    ["pariseventspaces.com", 1800],
    ["parisluxurystays.com", 1800],
    ["qatarbookings.com", 1800],
    ["qatarcarrentals.com", 1800],
    ["qomguide.com", 1800],
    ["saudivillarentals.com", 1800],
    ["singaporecondorentals.com", 1800],
    ["swissskitrips.com", 1800],
    ["tripstojordan.com", 1800],
    ["villasamman.com", 1800],
  ],
  "Wine & Vineyards": [
    ["algarvevineyards.com", 1500],
    ["etnavineyards.com", 1500],
    ["napavineyardsales.com", 1500],
  ],
  "Finance & News": [
    ["bourseequity.com", 2200],
    ["boursepost.com", 2200],
    ["boursereport.com", 2200],
    ["bourselive.com", 2200],
    ["bourseasia.com", 2200],
    ["dohawealth.com", 2200],
    ["bankcongo.com", 2200],
    ["climatefiling.com", 2200],
    ["aboutcocoa.com", 2200],
    ["topcocoa.com", 2200],
    ["elmundosport.com", 2200],
    ["elmundomedia.com", 2200],
    ["elmundofm.com", 2200],
    ["royalcourt.io", 2200],
    ["bandarabbasbrief.com", 2200],
    ["exportjordan.com", 2200],
    ["jordanfm.com", 2200],
    ["jordanloans.com", 2200],
    ["subtropicalclimate.com", 2200],
    ["tvamman.com", 2200],
  ],
  "Education & Careers": [
    ["congouniversity.com", 1200],
    ["eduprimenexus.com", 1200],
    ["tutorharbour.com", 1200],
    ["pupilglobe.com", 1200],
    ["brainstructor.com", 1200],
    ["mentorglobe.com", 1200],
    ["seniorjobsearch.com", 1200],
    ["solicitorsnetwork.com", 1200],
    ["miningcongo.com", 1200],
    ["2millionlearners.com", 1200],
    ["academyamman.com", 1200],
    ["ammanlawyers.com", 1200],
    ["ammanschool.com", 1200],
    ["bangkokcounsel.com", 1200],
    ["berlintutor.com", 1200],
    ["billionstudent.com", 1200],
    ["bothelllaw.com", 1200],
    ["brisbanecounsel.com", 1200],
    ["brisbanetutor.com", 1200],
    ["bristoltutor.com", 1200],
    ["calgarycounsel.com", 1200],
    ["dakarlaw.com", 1200],
    ["davoslaw.com", 1200],
    ["delhitutor.com", 1200],
    ["dubbolaw.com", 1200],
    ["dublincounsel.com", 1200],
    ["dublintutor.com", 1200],
    ["edinburghtutor.com", 1200],
    ["glasgowtutor.com", 1200],
    ["grazlaw.com", 1200],
    ["hongkongcounsel.com", 1200],
    ["jobsamman.com", 1200],
    ["lawbrisbane.com", 1200],
    ["lawcambridge.com", 1200],
    ["lawtokyo.com", 1200],
    ["learnersglobe.com", 1200],
    ["leweslaw.com", 1200],
    ["linzlaw.com", 1200],
    ["lomelaw.com", 1200],
    ["madridtutor.com", 1200],
    ["melbournecounsel.com", 1200],
    ["melbournetutor.com", 1200],
    ["milantutor.com", 1200],
    ["minneapoliscounsel.com", 1200],
    ["montrealcounsel.com", 1200],
    ["mumbaitutor.com", 1200],
    ["ottawacounsel.com", 1200],
    ["oxfordcounsel.com", 1200],
    ["pariscounsel.com", 1200],
    ["paristutor.com", 1200],
    ["pittsburghcounsel.com", 1200],
    ["portlandcounsel.com", 1200],
    ["prahalaw.com", 1200],
    ["rabatlaw.com", 1200],
    ["sanjosecounsel.com", 1200],
    ["schoolamman.com", 1200],
    ["sfaxlaw.com", 1200],
    ["singaporecounsel.com", 1200],
    ["studentsglobe.com", 1200],
    ["suvalaw.com", 1200],
    ["universityamman.com", 1200],
  ],
  "Lifestyle & Brands": [
    ["callachauffeur.com", 1000],
    ["ecornwall.com", 1000],
    ["getlifestyled.com", 1000],
    ["welmish.com", 1000],
    ["phamarcie.com", 1000],
    ["phamarcy.com", 1000],
    ["alarmcall.io", 1000],
    ["alarmcall.net", 1000],
    ["artjordan.com", 1000],
    ["banffphysio.com", 1000],
    ["beethovenworld.com", 1000],
    ["bernedental.com", 1000],
    ["cardiffart.com", 1000],
    ["codejordan.com", 1000],
    ["composersglobe.com", 1000],
    ["davosdental.com", 1000],
    ["dohaphysio.com", 1000],
    ["dubaialarm.com", 1000],
    ["grazdental.com", 1000],
    ["jakartaart.com", 1000],
    ["linzdental.com", 1000],
    ["liverpoolart.com", 1000],
    ["lyonplumber.com", 1000],
    ["manchesteralarm.com", 1000],
    ["manilaart.com", 1000],
    ["musiciansglobe.com", 1000],
    ["nadidental.com", 1000],
    ["newhavenart.com", 1000],
    ["newyorksos.com", 1000],
    ["paloaltoart.com", 1000],
    ["paris1800.com", 1000],
    ["puneart.com", 1000],
    ["santamonicaart.com", 1000],
    ["singaporealarm.com", 1000],
    ["sportbali.com", 1000],
    ["sportoslo.com", 1000],
    ["sydneyalarm.com", 1000],
    ["yahundaamichai.com", 1000],
    ["zugsport.com", 1000],
    ["zurichart.com", 1000],
    ["artrixstudios.com", 1000],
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

/* ------------------------------------------------------------------
   3. NAVBAR
------------------------------------------------------------------- */
function Navbar({ onHome, showBack }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <button className="brand" onClick={onHome} aria-label="Home">
          <span className="brand-wn" aria-hidden="true">
            <span className="brand-w">W</span>
            <span className="brand-n">n</span>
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
function DomainPage({ domain, onBack, onSelect }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const { label, tld } = splitName(domain.name);

  const similar = DOMAINS.filter(
    (d) => d.category === domain.category && d.name !== domain.name
  ).slice(0, 12);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onKey = (e) => e.key === "Escape" && onBack();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onBack]);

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
          offer: f.get("offer") || "Asking price",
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

  const goToForm = () =>
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <Navbar onHome={onBack} showBack />
      <div className="detail">
        <div className="detail-wrap">
          <button className="back" onClick={onBack}>
            ← All domains
          </button>

          <h1 className="detail-title">
            {label}
            <span>{tld}</span>
          </h1>
          <hr className="detail-rule" />

          <section className="card">
            <div className="main-row">
              <div className="main-name">
                {label}
                <span>{tld}</span>
              </div>
              <span className="cat-chip">{domain.category}</span>
              <button className="btn btn-primary" onClick={goToForm}>
                Make an offer
              </button>
            </div>

            <ul className="points">
              <li>Secure transfer through an escrow service</li>
              <li>Reply within one business day</li>
              <li>Tell us your offer and we will get back to you</li>
            </ul>

            <div id="inquiry" className="inquiry">
              <h2 className="section-title">Ask about {domain.name}</h2>

              {status === "sent" ? (
                <div className="sent">
                  <div className="sent-tick">✓</div>
                  <h3>Inquiry sent</h3>
                  <p>
                    Thanks. We received your message about <b>{domain.name}</b> and will reply to
                    your email soon.
                  </p>
                  <button className="btn btn-ghost" onClick={onBack}>
                    Back to domains
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit}>
                  <div className="row">
                    <label>
                      Your name
                      <input name="from_name" required autoComplete="name" placeholder="Full name" />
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

                  <div className="row">
                    <label>
                      Phone (optional)
                      <input name="phone" type="tel" autoComplete="tel" placeholder="+971 …" />
                    </label>
                    <label>
                      Your offer in USD (optional)
                      <input name="offer" inputMode="numeric" placeholder="e.g. 2000" />
                    </label>
                  </div>

                  <label>
                    Message
                    <textarea
                      name="message"
                      rows="5"
                      required
                      defaultValue={`Hello, I am interested in buying ${domain.name}.`}
                    />
                  </label>

                  {status === "error" && (
                    <p className="error">
                      The message could not be sent. Check your connection and try again.
                    </p>
                  )}

                  <button className="btn btn-primary btn-wide" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send inquiry"}
                  </button>
                </form>
              )}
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
                        <button className="btn btn-small" onClick={() => onSelect(d)}>
                          Select
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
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
  const [selected, setSelected] = useState(null);

  const categories = ["All", ...Object.keys(RAW)];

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

  const resetHome = () => {
    setSelected(null);
    setQuery("");
    setCategory("All");
  };

  if (selected) {
    return (
      <DomainPage
        key={selected.name}
        domain={selected}
        onBack={() => setSelected(null)}
        onSelect={setSelected}
      />
    );
  }

  return (
    <>
      <Navbar onHome={resetHome} showBack={false} />
      <div className="page">
        <section className="panel">
          <div className="toolbar">
            <input
              className="search"
              type="search"
              placeholder="Search a domain…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search domains"
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort domains">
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
                      onClick={() => setSelected(d)}
                      onKeyDown={(e) => e.key === "Enter" && setSelected(d)}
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
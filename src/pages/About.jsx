const timeline = [
  {
    year: "1964",
    event:
      "RPSF Training Centre, Gorakhpur established as a Training Cell within the office of 2nd Bn of RPSF.",
  },
  {
    year: "1999",
    event: "Upgraded as a formal Training Centre for RPSF.",
  },
  {
    year: "2003",
    event: "Recognized as the Training Centre for RPSF.",
  },
];

const keyFacts = [
  { label: "Training Capacity", value: "300 Trainees" },
  { label: "Established", value: "1964" },
  { label: "Class Rooms", value: "10 @ 30 each" },
  { label: "Distance from Railway Station", value: "About 10 km" },
];

const leadership = [
  {
    name: "Principal",
    badge: "Asstt. Commandant",
    initials: "P",
    note: "Heads the Training Centre as Principal",
  },
  {
    name: "Sr. Commandant / Commandant",
    badge: "Gazetted Manpower (1)",
    initials: "SC",
    note: "As per the training centre norms",
  },
  {
    name: "Dy. Commandant / Asstt. Commandant",
    badge: "Gazetted Manpower (2)",
    initials: "DC",
    note: "As per the training centre norms",
  },
];

const outdoorFacilities = [
  {
    name: "Parade Ground",
    number: "1",
    norm: "5 acres land with fort wall and metalled marching track",
  },
  { name: "Infantry Training Ground", number: "1", norm: "3-4 acres land" },
  { name: "Weapons Training Ground", number: "1", norm: "1-1.5 acres land" },
  {
    name: "Physical Training & Physical Efficiency Ground",
    number: "1",
    norm: "0.5 acre land",
  },
  {
    name: "Obstacle Course",
    number: "24 obstacles",
    norm: "Around the training ground",
  },
  {
    name: "Open Air Gymnasium",
    number: "1",
    norm: "60 ft x 40 ft for outdoor equipment",
  },
  { name: "Indoor AC Gymnasium", number: "1", norm: "40 ft x 30 ft" },
  {
    name: "Firing Range",
    number: "1",
    norm: "Comprehensive indoor shooting range, 6 lane, 100 meters",
  },
  {
    name: "Swimming Pool",
    number: "1",
    norm: "60 ft x 40 ft as per BPR&D norms",
  },
  {
    name: "Playing Ground with Spectator Stand",
    number: "1",
    norm: "110 m x 110 m (football, hockey, cricket etc.)",
  },
  {
    name: "Basketball Court (Open Air)",
    number: "1",
    norm: "Standard size, synthetic flooring",
  },
  {
    name: "Badminton Hall & Courts (Indoor)",
    number: "1 Hall",
    norm: "Hall with 2 courts, wooden/synthetic flooring",
  },
  {
    name: "Lawn Tennis Court",
    number: "2",
    norm: "Standard size with synthetic flooring",
  },
  {
    name: "Recreation Hall",
    number: "1",
    norm: "Table tennis, billiards, carrom, bridge, 75 inch TVs, music system etc.",
  },
];

const indoorFacilities = [
  {
    name: "AC Class Rooms",
    number: "10",
    norm: "Capacity of 30 to 40 trainees each, with Wi-Fi, at least 75 inch touch-screen TV, interactive LED touch display, digital podium, interactive teaching pad, smart class cabinet, VC cameras, video-conferencing arrangement, OMR scanner and document visualizer.",
  },
  {
    name: "Seminar Hall",
    number: "1",
    norm: "Capacity of 40 to 50, with Wi-Fi, at least 75 inch touch-screen TV monitors, interactive LED touch display, digital podiums, interactive teaching pad, smart class cabinet, document visualizer, VC cameras, video-conferencing and OMR scanner.",
  },
  {
    name: "Library",
    number: "2",
    norm: "Halls of 1200 square feet each with cubicles for internet and video films with internet/videos cubicles.",
  },
];

const infrastructure = [
  {
    name: "Living Accommodation / Barracks for Trainees",
    number: "100 Rooms",
    norm: "Preferably 1 room of 14' x 12' for 2 persons. At least 5% of the capacity of the institute must be available for lady trainees.",
  },
  {
    name: "Toilets & Bath Rooms",
    number: "40 each",
    norm: "1 toilet (20 sq ft), 1 bathroom (36 sq ft) and 1 basin per 5 trainees (separate for ladies).",
  },
  {
    name: "Dining Hall",
    number: "2",
    norm: "40' x 30' for 100 trainees, with tables of 30' x 3' and benches. Wash basin attached to the dining halls, urinal and 10' x 10' bathroom for ladies.",
  },
  {
    name: "Kitchen",
    number: "Separate building with Dining Hall",
    norm: "Cooking area 20' x 20', vegetable cutting room 10' x 12', dish washing room 20' x 20', pantry 20' x 15', AC storeroom 16' x 10', kitchen staff restroom 20' x 15', drinking water room 10 ft x 10 ft (4 rooms) with water cooler and aqua-guard.",
  },
  {
    name: "Cooperative / Provisioning Stores, CPC Canteen",
    number: "1",
    norm: "6 units (15 ft x 10 ft) = 900 square feet, standard design.",
  },
  {
    name: "Canteen (Cafeteria)",
    number: "1",
    norm: "1500 square feet (includes kitchen, pantry etc.), standard design.",
  },
  {
    name: "Recreation Room / Sabha Room",
    number: "1",
    norm: "40 ft by 50 ft",
  },
  {
    name: "Office Accommodation / Admin. Building",
    number: "As per norms",
    norm: "Separate offices for Sr. Commandant/Commandant (16 ft x 12 ft with attached toilet, reception and PA room), Dy./Asstt. Commandant (14 ft x 10 ft), Inspector/SI, ASI/Head Constable, constable cubicles (24 sq ft each), reprographic room, head clerk, accounts and general sections, record room, stores, reserve office, GP store, clothing store, stationery store, wireless room and old record room.",
  },
  {
    name: "Armoury / Magazine / Quarter Guard",
    number: "1",
    norm: "2 floors of 800 sq ft each (1600 sq ft). 1st floor for weapons, ground floor for used ammunition, armourer stores and guard room. One standard Quarter Guard with guard room for 16, attached toilets, sentry posts, concertina and chain link fencing and adequate lighting.",
  },
  {
    name: "Auditorium",
    number: "1",
    norm: "For 350 persons @ 9 square feet per person.",
  },
];

const vehicles = [
  { name: "Bus with seating capacity of 40 trainees", number: "3" },
  { name: "Tata 407", number: "3" },
  { name: "MUVs / Staff Cars", number: "3" },
  {
    name: "IG / Sr. Commandant / Commandant / Deputy Commandant / Assistant Commandant (as required)",
    number: "4",
  },
  { name: "Ambulance", number: "1" },
  { name: "Motorcycles for training @1 per platoon", number: "12" },
  { name: "Inspection Jeep", number: "1" },
  { name: "Motor Driving Practice Jeeps", number: "2" },
];

const residential = [
  { type: "Type V", particulars: "Sr. Commandant / Commandant", number: "1" },
  {
    type: "Type IV",
    particulars: "Dy. Commandant / Asstt. Commandant / Inspectors",
    number: "37",
  },
  { type: "Type III", particulars: "SI / ASI", number: "20" },
  { type: "Type II", particulars: "HC / CT / Other Ranks", number: "118" },
  {
    type: "Barracks",
    particulars: "Barrack for 85 staff is required",
    number: "1",
  },
];

const nonGazetted = [
  {
    post: "Inspector (Store 1, Administration 1, Messing 1, Training 1 & MT 1)",
    number: "5",
  },
  { post: "Armourer (SI 1, HC 1 & CT 2)", number: "4" },
  {
    post: "Office Staff (Head Clerk 1, Accountant 1, Assistant 2)",
    number: "6",
  },
  {
    post: "Steno (may be engaged contractually or trained executive official staff may be deployed)",
    number: "4",
  },
  {
    post: "Driver (may be engaged contractually or trained executive official staff may be deployed)",
    number: "12",
  },
  { post: "Bugler", number: "2" },
  {
    post: "General Duty: Head Constable & Constables (BPR&D norms for General Duty and other ranks is adequate)",
    number: "70",
  },
  { post: "Cook and Asstt. Cook", number: "24" },
  { post: "Safaiwala", number: "15" },
  { post: "Washerman", number: "12" },
  { post: "Cobbler", number: "2" },
  { post: "Tailor", number: "2" },
  { post: "Barber", number: "3" },
];

const indoorSubjects = [
  "RPF Act",
  "Organizational Studies",
  "Criminology",
  "Criminal Jurisprudence",
  "Law-IPC, CrPC",
  "Evidence Act",
  "Other Minor Criminal Acts",
  "Crime on Railways",
  "RPUP Act, Railway Act",
  "Untoward Incident Investigation Rules",
  "Security on Railways",
  "Intelligence Trade Craft",
  "Internal Security",
  "Gadgets for Surveillance & Security",
  "Explosive Countermeasures",
  "Crowd Management & Mob-Control",
  "Psychology and Management",
  "Disaster Management",
  "Fire fighting, First Aid",
  "Forensic Science",
  "Computer/IT",
  "Cyber Crime, Cyber Forensics",
  "Railway System",
  "Finance, Procurement, Tendering & Contract",
  "Personnel Management & Establishment Matters",
  "Conduct & Discipline Rules",
];

const outdoorSubjects = [
  "Infantry Training",
  "Weapons Training",
  "PT & PET, Yoga",
  "UnArmed Combat",
  "New CQB Weapons",
  "Area Weapons & Grenade",
  "Field Craft & Tactics",
  "VIP Security",
  "Basic Tactical Driving",
  "Basics of BDDS Skills",
  "Guerilla & Commando Basics",
  "Ambush",
  "Urban Warfare",
  "LWE Area Tactics & Jungle Warfare",
  "ROPs & Area Domination",
  "Train Intervention Training",
];

function NormTable({ rows, showNumber = true }) {
  return (
    <div className="norm-table-wrap">
      <table className="norm-table">
        <thead>
          <tr>
            <th>S.No.</th>
            <th>Parameters</th>
            {showNumber && <th>Number</th>}
            {rows[0] && rows[0].norm && <th>Standard Norms</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{r.name || r.post}</td>
              {showNumber && <td>{r.number}</td>}
              {r.norm && <td>{r.norm}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function About() {
  return (
    <div className="about-page page-wrapper">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <img
            src="/rpsf-logo.jpg"
            alt="RPSF Logo"
            className="page-hero-logo"
          />
          <h1>
            About <span>RPSF Training Centre</span>
          </h1>
          <p>
            Rajahi Camp, Gorakhpur (Uttar Pradesh) — Centre of Excellence for
            Training in Public Order
          </p>
          <nav className="breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>About</span>
          </nav>
        </div>
      </section>

      {/* Overview */}
      <section className="mv-section">
        <div className="mv-grid">
          <div className="mv-card">
            <div className="mv-icon">ABOUT</div>
            <h3>Training Centre Overview</h3>
            <p>
              The RPSF Training Centre, Gorakhpur is situated in the city of
              Gorakhpur, Uttar Pradesh, about 10 kms away from Gorakhpur Railway
              Station. It has a training capacity of 300 trainees and caters to
              the training needs of RPSF.
            </p>
          </div>
          <div className="mv-card featured">
            <div className="mv-icon">VISION</div>
            <h3>Our Vision</h3>
            <p>
              To be a premier centre of excellence in railway security
              training, developing disciplined, professional, physically fit
              and technologically empowered RPSF personnel, committed to
              safeguarding railway assets, passengers and the national railway
              network.
            </p>
          </div>
          <div className="mv-card">
            <div className="mv-icon">MISSION</div>
            <h3>Our Mission</h3>
            <p>
              To impart comprehensive, practical and value-based training to
              RPSF personnel through professional instruction, physical fitness,
              tactical skills, modern security technology and ethical
              leadership, ensuring operational efficiency, discipline,
              alertness and dedication to duty.
            </p>
          </div>
          <div className="mv-card">
            <div className="mv-icon">LEADERSHIP</div>
            <h3>Headed By</h3>
            <p>
              The Training Centre is headed by an Asstt. Commandant as Principal
              of the Training Centre.
            </p>
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section className="achievements-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          AT A GLANCE
        </p>
        <h2 className="section-title">Key Facts</h2>
        <div className="divider" />
        <div className="achievements-grid">
          {keyFacts.map((f, i) => (
            <div className="achievement-card" key={i}>
              <h3>{f.value}</h3>
              <h4>{f.label}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* History Timeline */}
      <section className="timeline-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          OUR JOURNEY
        </p>
        <h2 className="section-title">History of the Training Centre</h2>
        <div className="divider" />
        <div className="timeline">
          {timeline.map((item, i) => (
            <div
              className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}
              key={i}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <span className="timeline-year">{item.year}</span>
                <p>{item.event}</p>
              </div>
            </div>
          ))}
          <div className="timeline-line" />
        </div>
      </section>

      {/* Leadership */}
      <section className="leadership-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          COMMAND STRUCTURE
        </p>
        <h2 className="section-title">Gazetted Leadership</h2>
        <div className="divider" />
        <div className="leadership-grid">
          {leadership.map((l, i) => (
            <div className="leader-card" key={i}>
              <div className="leader-avatar">
                <span>{l.initials}</span>
              </div>
              <div className="leader-badge">{l.badge}</div>
              <h4>{l.name}</h4>
              <p>{l.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Training Capacity */}
      <section className="zones-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          STANDARD NORMS
        </p>
        <h2 className="section-title">Training Capacity</h2>
        <div className="divider" />
        <div className="zones-grid">
          <div className="zone-tag">Mandated Capacity: 300</div>
          <div className="zone-tag">Class Room Capacity: 300</div>
          <div className="zone-tag">Class Rooms: 10 @ 30 each</div>
        </div>
      </section>

      {/* Outdoor Facilities */}
      <section className="facilities-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          OUTDOOR
        </p>
        <h2 className="section-title">Outdoor Facilities</h2>
        <div className="divider" />
        <NormTable rows={outdoorFacilities} />
      </section>

      {/* Indoor Facilities */}
      <section className="facilities-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          INDOOR
        </p>
        <h2 className="section-title">Indoor Facilities</h2>
        <div className="divider" />
        <NormTable rows={indoorFacilities} />
      </section>

      {/* Infrastructure */}
      <section className="facilities-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          INFRASTRUCTURE
        </p>
        <h2 className="section-title">Infrastructure</h2>
        <div className="divider" />
        <NormTable rows={infrastructure} />
      </section>

      {/* Manpower */}
      <section className="facilities-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          MANPOWER
        </p>
        <h2 className="section-title">Manpower</h2>
        <div className="divider" />

        <h3 className="sub-heading">Gazetted Manpower</h3>
        <div className="norm-table-wrap">
          <table className="norm-table">
            <thead>
              <tr>
                <th>Post</th>
                <th>Number</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sr. Commandant / Commandant</td>
                <td>1</td>
              </tr>
              <tr>
                <td>Dy. Commandant / Asstt. Commandant</td>
                <td>2</td>
              </tr>
              <tr>
                <td>
                  Indoor Instructors (Chief Indoor Instructor may be of the rank
                  of ASC or the senior-most Inspector; no officer below the rank
                  of an Inspector may be deployed as an Indoor Instructor)
                </td>
                <td>21</td>
              </tr>
              <tr>
                <td>
                  Outdoor Instructors (Chief Drill Instructor may be of the rank
                  of ASC or the senior-most Inspector; Outdoor Instructors may
                  be of any rank, selected on the basis of proficiency)
                </td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="sub-heading">Indoor Instructors — Subjects</h3>
        <div className="zones-grid">
          {indoorSubjects.map((s, i) => (
            <div className="zone-tag" key={i}>
              {s}
            </div>
          ))}
        </div>

        <h3 className="sub-heading">Outdoor Instructors — Subjects</h3>
        <div className="zones-grid">
          {outdoorSubjects.map((s, i) => (
            <div className="zone-tag" key={i}>
              {s}
            </div>
          ))}
        </div>

        <h3 className="sub-heading">Non Gazetted Manpower</h3>
        <div className="norm-table-wrap">
          <table className="norm-table">
            <thead>
              <tr>
                <th>Post</th>
                <th>Number</th>
              </tr>
            </thead>
            <tbody>
              {nonGazetted.map((p, i) => (
                <tr key={i}>
                  <td>{p.post}</td>
                  <td>{p.number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Vehicles */}
      <section className="facilities-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          TRANSPORT
        </p>
        <h2 className="section-title">Vehicles</h2>
        <div className="divider" />
        <div className="norm-table-wrap">
          <table className="norm-table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Number</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v, i) => (
                <tr key={i}>
                  <td>{v.name}</td>
                  <td>{v.number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Residential Accommodation */}
      <section className="facilities-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          STAFF QUARTERS
        </p>
        <h2 className="section-title">Residential Accommodation</h2>
        <div className="divider" />
        <div className="norm-table-wrap">
          <table className="norm-table">
            <thead>
              <tr>
                <th>Parameters</th>
                <th>Particulars</th>
                <th>Number</th>
              </tr>
            </thead>
            <tbody>
              {residential.map((r, i) => (
                <tr key={i}>
                  <td>{r.type}</td>
                  <td>{r.particulars}</td>
                  <td>{r.number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Contact */}
      <section className="achievements-section">
        <p className="section-eyebrow" style={{ textAlign: "center" }}>
          GET IN TOUCH
        </p>
        <h2 className="section-title">Contact Details</h2>
        <div className="divider" />
        <div className="achievements-grid contact-cards-grid">
          <div className="achievement-card">
            <div className="ach-icon">ADDRESS</div>
            <p>RPSF Training Centre, Rajahi Camp, Gorakhpur (UP) - 273002</p>
          </div>
          <div className="achievement-card">
            <div className="ach-icon">PHONE</div>
            <p>Landline: 0551-2272785</p>
            <p>Railway: 040-63193</p>
            <p>Mobile: 0979484070</p>
          </div>
          <div className="achievement-card">
            <div className="ach-icon">EMAIL</div>
            <p>prinicipalrpsftcgkp@gmail.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}

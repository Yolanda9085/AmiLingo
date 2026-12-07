import { useEffect, useRef, useState } from "react";
import "./App.css";

const STORAGE_KEY = "amilingo.club.choice.prototype.v1";
const logoUrl = `${process.env.PUBLIC_URL}/assets/ieee-must-logo.png`;
const pptAsset = (name) => `${process.env.PUBLIC_URL}/assets/ieee-must/${name}.webp`;
const interestAsset = (name) => `${process.env.PUBLIC_URL}/assets/interest-clubs/${name}.jpg`;

const photos = {
  campus: { src: pptAsset("campus"), alt: "Macau University of Science and Technology campus" },
  hardwareLab: { src: pptAsset("hardware-lab"), alt: "Development boards and electronics used in hardware projects" },
  hardwareProject: { src: pptAsset("hardware-project"), alt: "A student-built breadboard and keypad electronics project" },
  makerProjects: { src: pptAsset("maker-projects"), alt: "Maker projects including a lamp and a pixel display clock" },
  modelingProblem: { src: pptAsset("modeling-problem"), alt: "A mathematical modeling problem and drone diagram" },
  modelingAward: { src: pptAsset("modeling-award"), alt: "A mathematical modeling competition award certificate" },
  cpcMeeting: { src: pptAsset("cpc-meeting"), alt: "IEEE MUST competitive programming group meeting" },
  cpcMacau: { src: pptAsset("cpc-macau"), alt: "IEEE MUST students at an ICPC Macau event" },
  cpcShenzhen: { src: pptAsset("cpc-shenzhen"), alt: "IEEE MUST students attending an ICPC event in Shenzhen" },
  cpcEvent: { src: pptAsset("cpc-event"), alt: "Students at a programming competition event" }
};

const interestClubs = [
  { image: interestAsset("music"), name: "Music Society", category: "Music", description: "Jam sessions, live performances and a place to meet fellow music lovers." },
  { image: interestAsset("photography"), name: "Photography Club", category: "Photography", description: "Photo walks, creative challenges and friendly portfolio sharing." },
  { image: interestAsset("hiking"), name: "Hiking Club", category: "Outdoors", description: "Weekend trails, outdoor meetups and beginner-friendly adventures." },
  { image: interestAsset("film"), name: "Film Club", category: "Film", description: "Screenings, discussions and collaborative short-film projects." },
  { image: interestAsset("games"), name: "Board Games Club", category: "Games", description: "Casual game nights featuring strategy, party and social games." },
  { image: interestAsset("volunteer"), name: "Volunteer Association", category: "Community", description: "Small community projects where students can contribute together." }
];

const ieeeGroups = [
  { id: "hardware", icon: "⚙", name: "Hardware Design", description: "Embedded systems, electronics, intelligent hardware and hands-on engineering projects." },
  { id: "modeling", icon: "∑", name: "Mathematical Modeling", description: "Applied modeling, competition training, MATLAB and academic writing with LaTeX." },
  { id: "cpc", icon: "</>", name: "Competitive Programming", description: "Data structures, algorithms, weekly practice and programming competition preparation." },
  { id: "fintech", icon: "↗", name: "Financial Technology", description: "AI agents in finance, quantitative investment, data analysis and industry exposure." },
  { id: "medtech", icon: "+", name: "Medical Technology", description: "Biomedical engineering, healthcare innovation and emerging medical technologies." }
];

const groupDetails = {
  hardware: {
    title: "Hardware Design",
    intro: "Turn electronics and embedded-system ideas into working prototypes through regular project practice.",
    plan: ["Join one project meeting each month.", "Make weekly progress on a selected hardware project.", "Take part in an annual campus hardware challenge.", "Learn practical skills in beginner-friendly weekend maker workshops."],
    activities: ["Intelligent Hardware Challenge", "Agent-Controlled Hardware Projects", "Embodied Intelligence Simulation", "Weekend Maker Workshops"],
    images: [photos.hardwareLab, photos.hardwareProject, photos.makerProjects]
  },
  modeling: {
    title: "Mathematical Modeling",
    intro: "Use mathematics, computation and clear academic writing to solve open-ended real-world problems.",
    plan: ["Meet once or twice each month for guided study and discussion.", "Practise problem formulation, model selection and result interpretation.", "Build working knowledge of MATLAB and LaTeX.", "Prepare as a team for major mathematical modeling competitions."],
    activities: ["Contemporary Undergraduate Mathematical Contest in Modeling", "China Undergraduate Mathematical Contest in Modeling", "Modeling case studies and team training", "Competition paper preparation"],
    images: [photos.modelingProblem, photos.modelingAward]
  },
  cpc: {
    title: "Competitive Programming",
    intro: "Strengthen algorithmic thinking through consistent practice, team problem-solving and competition experience.",
    plan: ["Attend weekly algorithm and data-structure practice.", "Work through selected problems, including the LeetCode Hot 100.", "Review solutions together and improve contest strategy.", "Form teams and prepare for regional programming competitions."],
    activities: ["Lanqiao Cup", "Team Programming Contest", "International Collegiate Programming Contest", "Weekly group meetings"],
    images: [photos.cpcMeeting, photos.cpcMacau, photos.cpcShenzhen]
  },
  fintech: {
    title: "Financial Technology",
    intro: "Explore how artificial intelligence, data and quantitative methods are reshaping modern finance.",
    plan: ["Follow frontier topics through talks and reading sessions.", "Practise financial data analysis and quantitative thinking.", "Join simulation trading and project-based learning activities.", "Connect classroom learning with company visits and industry exchange."],
    activities: ["AI Agents in Finance", "Quantitative Investment", "Financial Data Analysis", "Industry Talks and Company Visits"],
    images: []
  },
  medtech: {
    title: "Medical Technology",
    intro: "Discover how engineering and emerging technologies can support healthcare and biomedical innovation.",
    plan: ["Explore introductory biomedical engineering topics.", "Discuss emerging healthcare technologies and practical needs.", "Develop project ideas with students from different disciplines.", "Further activity details will be added when the group plan is confirmed."],
    activities: ["Biomedical Engineering", "Healthcare Innovation", "Interdisciplinary Project Exploration"],
    images: []
  }
};

const opportunities = [
  ["01", "Technical Talks", "Explore robotics, AI, communications and other emerging fields."],
  ["02", "Hands-on Workshops", "Build working prototypes through guided, practice-oriented sessions."],
  ["03", "Project Experience", "Learn through projects, teamwork and real engineering challenges."],
  ["04", "Competitions", "Prepare for hardware, modeling and programming competitions."],
  ["05", "Mentor Connections", "Connect with professors, alumni and experienced practitioners."],
  ["06", "Career Growth", "Discover study pathways, industry roles and professional resources."]
];

function ChoiceCard({ type, selected, onSelect, image, eyebrow, title, children }) {
  return (
    <button className={`choice-card ${type} ${selected ? "selected" : ""}`} type="button" aria-pressed={selected} onClick={onSelect}>
      <span className="card-image" style={{ backgroundImage: `url(${image.src})` }}>
        <span className="image-shade" />
        <span className="choice-mark" aria-hidden="true">{selected ? "✓" : ""}</span>
        <span className="card-heading"><small>{eyebrow}</small><strong>{title}</strong></span>
      </span>
      <span className="card-body">{children}</span>
    </button>
  );
}

function ClubResults({ choice, onBack, onOpenIeee }) {
  const isAcademic = choice === "academic";

  return (
    <section className="results" aria-live="polite">
      <div className="results-heading">
        <div>
          <h1>{isAcademic ? "Start with an academic community." : "Find your people through shared interests."}</h1>
          {isAcademic && <p className="lead">Explore a student community where technology, learning and practical experience come together.</p>}
        </div>
        <button className="text-button" type="button" onClick={onBack}>Change my answer</button>
      </div>

      {isAcademic ? (
        <article className="ieee-feature-card">
          <div className="ieee-card-logo"><img src={logoUrl} alt="IEEE MUST Student Branch logo" /></div>
          <div className="ieee-card-copy">
            <span>ENGINEERING & TECHNOLOGY</span>
            <h2>IEEE MUST Student Branch</h2>
            <p>The official IEEE student branch at Macau University of Science and Technology, connecting students with technical communities, projects and professional growth.</p>
            <div className="mini-tags">{["Hardware", "Modeling", "Algorithms", "FinTech", "MedTech"].map((tag) => <i key={tag}>{tag}</i>)}</div>
            <button type="button" onClick={onOpenIeee}>Explore IEEE MUST</button>
          </div>
        </article>
      ) : (
        <div className="club-list">
          {interestClubs.map((club) => (
            <article className="club-card" key={club.name}>
              <img className="club-photo" src={club.image} alt={`${club.name} activity`} />
              <div className="club-copy"><span>{club.category}</span><h2>{club.name}</h2><p>{club.description}</p></div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function GroupDetail({ group, detailRef }) {
  return (
    <section className="group-detail" ref={detailRef} tabIndex="-1">
      <div className="group-detail-heading"><h2>{group.title}</h2><p>{group.intro}</p></div>
      <div className="group-detail-columns">
        <div><h3>Work plan</h3><ol>{group.plan.map((item) => <li key={item}>{item}</li>)}</ol></div>
        <div><h3>Key activities</h3><ul>{group.activities.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
      {group.images.length > 0 && <div className={`group-gallery gallery-${group.images.length} ${group.title === "Mathematical Modeling" ? "contain-images" : ""}`}>{group.images.map((image) => <figure key={image.src}><img src={image.src} alt={image.alt} /></figure>)}</div>}
    </section>
  );
}

function IeeeDetail({ onBack }) {
  const [activeGroup, setActiveGroup] = useState("");
  const detailRef = useRef(null);

  useEffect(() => {
    if (!activeGroup) return;
    const frame = window.requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      detailRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeGroup]);

  return (
    <article className="ieee-page">
      <button className="text-button detail-back" type="button" onClick={onBack}>Back to academic clubs</button>

      <section className="ieee-hero">
        <div className="ieee-hero-copy">
          <h1>Learn. Build. Connect.</h1>
          <p className="hero-lead">A student community where technology becomes something you can explore, discuss and build together.</p>
          <div className="hero-actions"><a href="#groups">Explore technical groups</a><a className="secondary" href="#activities">See featured activities</a></div>
        </div>
        <div className="ieee-logo-stage"><img src={logoUrl} alt="IEEE MUST Student Branch logo" /></div>
      </section>

      <section className="about-ieee">
        <div className="about-title-card">
          <img src={logoUrl} alt="" aria-hidden="true" />
          <h2>Technology, learning and community at MUST.</h2>
        </div>
        <div className="about-copy-card">
          <p>The IEEE MUST Student Branch is the officially registered IEEE student branch at Macau University of Science and Technology. Affiliated with the IEEE Macau Section, it connects students with technical communities, academic resources, hands-on projects and professional development opportunities.</p>
          <div className="about-points" aria-label="Branch highlights">
            <span>IEEE Macau Section</span>
            <span>Hands-on projects</span>
            <span>Professional growth</span>
          </div>
        </div>
      </section>

      <section className="opportunity-section">
        <div className="section-heading"><h2>More than attending events.</h2></div>
        <div className="opportunity-grid">
          {opportunities.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>

      <section className="learning-feature">
        <img src={photos.cpcMeeting.src} alt={photos.cpcMeeting.alt} />
        <div>
          <p className="eyebrow">HOW WE LEARN</p>
          <h2>Project-Based Learning</h2>
          <p>Activities are built around hands-on projects, guided practice and collaborative problem-solving. The goal is not only to understand an idea, but to turn it into a working prototype or project outcome.</p>
          <ul><li>IEEE Career Launch Talks</li><li>IEEE Technology Frontiers Talks</li><li>Small, practice-oriented workshops</li></ul>
        </div>
      </section>

      <section className="groups-section" id="groups">
        <div className="section-heading groups-heading"><h2>Choose a direction. <span>Grow through practice.</span></h2><p>Select a technical group to view its work plan and key activities.</p></div>
        <div className="tech-groups">
          {ieeeGroups.map((group) => (
            <button key={group.id} className={activeGroup === group.id ? "active" : ""} type="button" aria-pressed={activeGroup === group.id} onClick={() => setActiveGroup(activeGroup === group.id ? "" : group.id)}>
              <span>{group.icon}</span><h3>{group.name}</h3><p>{group.description}</p><b>{activeGroup === group.id ? "Hide plan" : "View plan"}</b>
            </button>
          ))}
        </div>
        {activeGroup && <GroupDetail group={groupDetails[activeGroup]} detailRef={detailRef} />}
      </section>

      <section className="activity-section" id="activities">
        <div className="section-heading"><h2>Ideas become shared experiences.</h2></div>
        <div className="activity-grid">
          <article className="activity-photo-card"><img src={photos.cpcMacau.src} alt={photos.cpcMacau.alt} /><div><span>TALKS & CONNECTIONS</span><h3>Meet ideas, mentors and new directions.</h3><p>Explore academic frontiers, career pathways and research opportunities through talks and community exchange.</p></div></article>
          <article className="activity-list-card"><span>BUILD</span><h3>Hands-on challenges</h3><ul><li>Intelligent Hardware Challenge</li><li>Embodied Intelligence Simulation</li><li>Weekend Maker Workshops</li></ul></article>
          <article className="activity-list-card blue"><span>COMPETE</span><h3>Training and competitions</h3><ul><li>Mathematical Modeling</li><li>Weekly Algorithm Practice</li><li>Programming Competitions</li></ul></article>
        </div>
      </section>

      <section className="join-section">
        <div><p className="eyebrow">WHO CAN JOIN</p><h2>Open to students ready to learn and contribute.</h2></div>
        <div>
          <ul className="join-requirements">
            <li>Undergraduate or postgraduate students currently studying at MUST.</li>
            <li>Students from any major with an interest in technology or interdisciplinary projects.</li>
            <li>A willingness to participate regularly, collaborate and follow through on group work.</li>
            <li>Beginners are welcome; prior project or competition experience is not required.</li>
          </ul>
        </div>
      </section>
    </article>
  );
}

export default function App() {
  const [choice, setChoice] = useState(() => localStorage.getItem(STORAGE_KEY) || "");
  const [view, setView] = useState("question");

  const selectChoice = (nextChoice) => setChoice(nextChoice);
  const clearChoice = () => {
    setChoice("");
    localStorage.removeItem(STORAGE_KEY);
  };
  const confirm = () => {
    if (!choice) return;
    localStorage.setItem(STORAGE_KEY, choice);
    setView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goTo = (nextView) => { setView(nextView); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <div className={`app-shell ${view === "ieee" ? "ieee-mode" : ""}`}>
      <header className="topbar">
        <div className="brand"><span>A</span><b>AmiLingo</b><em>Clubs</em></div>
        <span className="prototype-label">Club Explorer</span>
      </header>

      <main className={`page ${view === "ieee" ? "wide-page" : ""}`}>
        {view === "ieee" ? <IeeeDetail onBack={() => goTo("results")} /> : view === "results" ? (
          <ClubResults choice={choice} onBack={() => goTo("question")} onOpenIeee={() => goTo("ieee")} />
        ) : (
          <>
            <section className="intro"><h1>Which kind of club would you rather join?</h1><p className="lead">There is no right answer. Choose the direction that feels closer to what you want right now.</p></section>
            <section className="choice-grid" aria-label="Choose a club direction">
              <ChoiceCard type="academic" selected={choice === "academic"} onSelect={() => selectChoice("academic")} image={photos.campus} eyebrow="EXPLORE WITH PURPOSE" title="Academic Clubs">
                <span className="logo-thumb"><img src={logoUrl} alt="IEEE MUST logo" /></span><span className="copy"><strong>IEEE MUST Student Branch</strong><small>Technology, projects and professional growth in one student community.</small></span>
              </ChoiceCard>
              <ChoiceCard type="interest" selected={choice === "interest"} onSelect={() => selectChoice("interest")} image={photos.makerProjects} eyebrow="MAKE ROOM FOR JOY" title="Interest-Based Clubs">
                <span className="copy interest-copy"><strong>Meet people through things you already love.</strong><small>Start with a shared interest, make friends and try something new.</small></span><span className="tag-list">{interestClubs.map((club) => <i key={club.name}>{club.category}</i>)}</span>
              </ChoiceCard>
            </section>
            <section className={`answer-bar ${choice ? "visible" : ""}`} aria-live="polite">
              <div><span>{choice ? "YOUR CHOICE" : "CHOOSE ONE DIRECTION"}</span><strong>{choice === "academic" && "Academic Clubs"}{choice === "interest" && "Interest-Based Clubs"}{!choice && "No answer selected yet"}</strong></div>
              <div className="answer-actions">
                {choice && <button className="clear-choice" type="button" onClick={clearChoice}>Clear choice</button>}
                <button className="show-clubs" type="button" disabled={!choice} onClick={confirm}>View club suggestions</button>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

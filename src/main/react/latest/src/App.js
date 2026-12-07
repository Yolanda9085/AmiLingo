import "./App.css";
import { useEffect, useRef, useState } from "react";
import { useHashRoute } from "./router";
import JobsPage from "./pages/JobsPage";
import ApplicationsPage from "./pages/ApplicationsPage";
import ProfilePage from "./pages/ProfilePage";
import { FitPage } from "./pages/AssessmentsPage";
import { DataCenterPage, DeadlinesPage, OffersPage } from "./pages/DecisionPages";
import { InterviewsPage, WrittenPage } from "./pages/PracticePages";
import ResumePage from "./pages/ResumePage";
import BrowserPage from "./pages/BrowserPage";
import InterviewCheckPage from "./pages/InterviewCheckPage";
import MockInterviewPage from "./pages/MockInterviewPage";
import OfferComparePage from "./pages/offer/OfferComparePage";
import CareerCalendarPage from "./pages/CareerCalendarPage";
import CareerPlannerPage from "./pages/CareerPlannerPage";
import RecruitmentTimelinePage from "./pages/RecruitmentTimelinePage";
import AutofillPage from "./pages/AutofillPage";

const navigationGroups = [
  { label: "Discover", items: [
    ["jobs", "Opportunities", ["fit"], "Search roles across three regions", "search"],
    ["planner", "Career Planner", [], "Turn preferences into a practical plan", "compass"],
    ["browser", "Browser", [], "Visit official employer career sites", "globe"]
  ] },
  { label: "Prepare", items: [
    ["profile", "Profile", [], "Save your career details", "profile"],
    ["resume", "AI Resume", [], "Tailor your resume to a role", "document"],
    ["interview-check", "Interview Check", ["risk"], "Review interview risks", "shield"],
    ["mock-interview", "Mock Interview", [], "Practise with AI feedback", "video"],
    ["written", "Assessments", [], "Prepare for written tests", "clipboard"],
    ["autofill", "Application Autofill", [], "Match common application fields", "spark"],
    ["interviews", "Interview Practice", [], "Build stronger interview examples", "chat"]
  ] },
  { label: "Track", items: [
    ["applications", "Applications", [], "Keep every application in view", "briefcase"],
    ["timeline", "Recruitment Timeline", [], "Plan around recruiting windows", "timeline"],
    ["calendar", "Calendar", [], "See important dates at a glance", "calendar"],
    ["deadlines", "Deadlines", [], "Review application and offer dates", "clock"]
  ] },
  { label: "Decide", items: [
    ["offer-compare", "Offer Compare", [], "Compare offers using your priorities", "compare"],
    ["offers", "Offer Scorecard", [], "Review the offers in your tracker", "score"]
  ] }
];

const itemIsActive = ([path, _label, aliases = []], currentPath) => path === currentPath || aliases.includes(currentPath);

function NavIcon({ type }) {
  const shapes = {
    search: <g><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></g>,
    compass: <g><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/></g>,
    globe: <g><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></g>,
    profile: <g><circle cx="12" cy="8" r="4"/><path d="M4.5 21c.6-4.1 3.1-6.2 7.5-6.2s6.9 2.1 7.5 6.2"/></g>,
    document: <g><path d="M6 2.5h8l4 4V21H6z"/><path d="M14 2.5V7h4M9 12h6M9 16h6"/></g>,
    shield: <g><path d="M12 2.8 20 6v5.6c0 4.7-3.1 8-8 9.6-4.9-1.6-8-4.9-8-9.6V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></g>,
    video: <g><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></g>,
    clipboard: <g><path d="M8 5H5v16h14V5h-3"/><rect x="8" y="2.5" width="8" height="5" rx="2"/><path d="m8.5 14 2 2 5-5"/></g>,
    spark: <g><path d="m4 20 10-10M13 4l1-2 1 2 2 1-2 1-1 2-1-2-2-1zM18 13l.8-1.8.9 1.8 1.8.8-1.8.9-.9 1.8-.8-1.8-1.8-.9zM4 8l1-2 1 2 2 1-2 1-1 2-1-2-2-1z"/></g>,
    chat: <g><path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/></g>,
    briefcase: <g><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18M10 12v2h4v-2"/></g>,
    timeline: <g><path d="M6 3v18M6 7h12M6 12h9M6 17h12"/><circle cx="6" cy="7" r="1.5"/><circle cx="6" cy="12" r="1.5"/><circle cx="6" cy="17" r="1.5"/></g>,
    calendar: <g><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M7 14h3M14 14h3M7 18h3"/></g>,
    clock: <g><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></g>,
    compare: <g><path d="M8 4h8M12 4v16M5 8l-3 5h6zM19 8l-3 5h6zM7 20h10"/></g>,
    score: <g><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7"/></g>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{shapes[type] || shapes.document}</svg>;
}

export default function App() {
  const route=useHashRoute();
  const [openGroup, setOpenGroup] = useState(null);
  const [popoverAnchor, setPopoverAnchor] = useState(0);
  const headerRef = useRef(null);
  const activeGroup = navigationGroups.find(group => group.items.some(item => itemIsActive(item, route.path)));
  const [selectedGroup, setSelectedGroup] = useState(() => activeGroup?.label || "Discover");
  const expandedGroup = navigationGroups.find(group => group.label === openGroup);
  useEffect(() => {
    setOpenGroup(null);
    if (activeGroup?.label) setSelectedGroup(activeGroup.label);
  }, [route.path, activeGroup?.label]);
  useEffect(() => {
    if (!openGroup) return undefined;
    const closeOnOutsideClick = event => {
      if (!headerRef.current?.contains(event.target)) setOpenGroup(null);
    };
    const closeOnEscape = event => {
      if (event.key === "Escape") setOpenGroup(null);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openGroup]);
  const moveGlow = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--nav-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--nav-y", `${event.clientY - bounds.top}px`);
  };
  return <div className="app-shell">
    <header className="topbar" onPointerMove={moveGlow} ref={headerRef}>
      <div className="topbar-main">
        <a className="brand" href="#/jobs"><span>A</span><b>AmiLingo</b><em>Career</em></a>
        <nav className="primary-nav" aria-label="Career journey">
          {navigationGroups.map(group => <button type="button" key={group.label} className={selectedGroup===group.label?"active":""} aria-expanded={openGroup === group.label} onClick={event => {
            const buttonBounds = event.currentTarget.getBoundingClientRect();
            const headerBounds = headerRef.current?.getBoundingClientRect();
            if (headerBounds) {
              const buttonCenter = buttonBounds.left + buttonBounds.width / 2;
              const headerCenter = headerBounds.left + headerBounds.width / 2;
              setPopoverAnchor(buttonCenter - headerCenter);
            }
            setSelectedGroup(group.label);
            setOpenGroup(value => value === group.label ? null : group.label);
          }}>{group.label}</button>)}
        </nav>
        <details className={`more-nav ${route.path === "data" ? "active" : ""}`}>
          <summary>More</summary>
          <div><a className={route.path === "data" ? "active" : ""} href="#/data">Local Data</a><a href="/club/">Campus Explorer ↗</a></div>
        </details>
      </div>
      {expandedGroup && <nav className="nav-popover" aria-label={`${expandedGroup.label} tools`} style={{ "--nav-anchor": `calc(50% + ${popoverAnchor}px)` }}>
        <div className="nav-tool-grid">
          {expandedGroup.items.map(item => <a key={item[0]} className={itemIsActive(item, route.path)?"active":""} href={`#/${item[0]}`} aria-label={item[1]} onClick={() => setOpenGroup(null)}>
            <i aria-hidden="true"><NavIcon type={item[4]}/></i>
            <span><b>{item[1]}</b><small>{item[3]}</small></span>
          </a>)}
        </div>
      </nav>}
    </header>
    <main className="page"><Route route={route}/></main>
    <footer><span>AmiLingo Career & Internship Assistant</span><span>Always verify job details and deadlines on the employer's official website.</span></footer>
  </div>;
}

function Route({route}) {
  switch(route.path){
    case "applications": return <ApplicationsPage/>;
    case "profile": return <ProfilePage/>;
    case "resume": return <ResumePage query={route.query}/>;
    case "browser": return <BrowserPage query={route.query}/>;
    case "interview-check": return <InterviewCheckPage query={route.query}/>;
    case "mock-interview": return <MockInterviewPage query={route.query}/>;
    case "offer-compare": return <OfferComparePage query={route.query}/>;
    case "fit": return <FitPage query={route.query}/>;
    case "risk": return <InterviewCheckPage query={route.query}/>; // retired Risk Check page; old links open Interview Check
    case "offers": return <OffersPage/>;
    case "planner": return <CareerPlannerPage/>;
    case "timeline": return <RecruitmentTimelinePage/>;
    case "autofill": return <AutofillPage/>;
    case "calendar": return <CareerCalendarPage/>;
    case "deadlines": return <DeadlinesPage/>;
    case "interviews": return <InterviewsPage query={route.query}/>;
    case "written": return <WrittenPage query={route.query}/>;
    case "data": return <DataCenterPage/>;
    default: return <JobsPage/>;
  }
}

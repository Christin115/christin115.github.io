import dmHome from "../assets/screenshots/dm-command-center/home.jpg";
import dmDashboard from "../assets/screenshots/dm-command-center/dashboard.jpg";
import dmNotes from "../assets/screenshots/dm-command-center/notes.jpg";
import dmTasks from "../assets/screenshots/dm-command-center/tasks.jpg";
import playOverview from "../assets/screenshots/google-play/market-overview.png";
import playDrivers from "../assets/screenshots/google-play/what-drives-success.png";
import aviationMakes from "../assets/screenshots/aviation/makes_injury_fraction.png";
import aviationWeather from "../assets/screenshots/aviation/weather.png";
import aviationPhase from "../assets/screenshots/aviation/phase_of_flight.png";

const PROJECTS = [
  {
    name: "Research Aide",
    github: "https://github.com/sttrackstar/RAG-ProjectB",
    description:
      "A 4-person team project: an AI agent that answers questions from a team's internal " +
      "documents and the open web, cites its sources, shows every step it took, and asks for " +
      "approval before doing anything consequential. It runs fully locally on Llama 3.1 8B, " +
      "with a custom tool-calling loop in Flask, AnythingLLM for retrieval, and a React chat UI.",
    tags: [
      "Python",
      "Flask",
      "React",
      "Vite",
      "Ollama",
      "Llama 3.1",
      "AnythingLLM",
      "RAG",
      "SQLite",
      "pytest",
      "GitHub Actions",
    ],
    features: [
      "Built the agent loop and its tools: document search over AnythingLLM, Wikipedia web search, and a note-saving tool behind a single-use Confirm/Cancel guardrail",
      "Added an observability log that records every model and tool call with inputs, outputs, and timing, linked from each answer",
      "Wrote a 10-task evaluation set and raised the success rate from 27/30 to 30/30 by fixing how the agent phrased its searches",
      "Added login and per-user history (SQLite, hashed passwords), plus a CI pipeline that runs 70+ tests on every pull request with the model faked out",
    ],
    challenge:
      "Agent calls kept timing out even though each piece worked on its own. The cause was " +
      "hidden: the agent asked Ollama for a 4,096-token context window while AnythingLLM asked " +
      "for 16,384, so Ollama silently unloaded and reloaded the 8B model every time the two " +
      "took turns. Matching the context windows stopped the reloads, and a warm-up request at " +
      "startup cut the first answer from 28.5 seconds to 6.2.",
  },
  {
    name: "DM Command Center",
    github: "https://github.com/Christin115/dm-command-center",
    demo: "https://dm-command-center-five.vercel.app",
    demoSleeps: true,
    screenshots: [
      { src: dmHome, alt: "DM Command Center home page" },
      { src: dmDashboard, alt: "DM Dashboard showing a list of campaigns" },
      { src: dmNotes, alt: "Campaign notes section with NPC and session notes" },
      { src: dmTasks, alt: "Preparation tasks section with priority and status" },
    ],
    description:
      "A full-stack campaign-management app for tabletop Dungeon Masters. Prep tasks, world " +
      "notes, a live combat encounter tracker, a searchable D&D 5e rules compendium, and " +
      "real-world session scheduling all live in one ownership-scoped workspace per campaign, " +
      "backed by session auth and 52 automated tests.",
    tags: [
      "React",
      "Vite",
      "React Router",
      "Context API",
      "Flask",
      "SQLAlchemy",
      "Alembic",
      "SQLite",
      "Flask-Bcrypt",
      "pytest",
      "D&D 5e API",
    ],
    features: [
      "Combat tracker with automatic initiative sorting, turn-by-turn navigation, and live monster stats pulled from an external API",
      "Searchable compendium rendering full stat blocks across 7 D&D resource types",
      "Session scheduler with one-click Google Calendar export",
      "Session-based auth with bcrypt hashing and ownership-scoped routes, verified by dedicated access-control tests",
    ],
    challenge:
      "Running the test suite was silently wiping my real development database. Flask-Migrate " +
      "binds the SQLAlchemy engine to the database URL at import time — before the test fixture " +
      "ever got a chance to switch to an in-memory database — so every test run was dropping " +
      "tables against my actual dev data. The fix was reading the database URL from an " +
      "environment variable set in a conftest.py, so tests bind to an isolated database from " +
      "their very first connection.",
  },
  {
    name: "Google Play Store Market Analysis",
    github: "https://github.com/Christin115/DS_Course1_PlayStoreSummative",
    demo: "https://public.tableau.com/app/profile/christin.jordan/viz/GooglePlayStoreMarketAnalysis_17952852211530/MarketOverview",
    demoLabel: "Live Dashboard",
    screenshots: [
      { src: playOverview, alt: "Tableau dashboard page comparing Play Store categories by demand and competition" },
      { src: playDrivers, alt: "Tableau dashboard page showing what is linked to app installs" },
    ],
    description:
      "A market analysis that answers one business question: which app should a small studio " +
      "build next? It cleans 10,841 Google Play listings (a 2018 snapshot) down to 9,659 unique " +
      "apps and presents the findings in an interactive two-page Tableau dashboard. Built as a " +
      "data science course project.",
    tags: ["Python", "PySpark", "pandas", "matplotlib", "seaborn", "Tableau", "Jupyter"],
    features: [
      "Recommended a free app in Education or Photography: both have a median of 1M installs with far fewer competitors than Games",
      "Found that free apps have a median of 100K installs against 1K for paid apps, and that the top 1% of apps hold 49% of all installs",
      "Built the cleaning pipeline in PySpark and pandas, with 14 automated checks that must pass before the data is exported",
    ],
    challenge:
      "The cleaning looked finished until my validation checks failed: one app was neither Free " +
      "nor Paid. The dataset stores missing values as the text \"NaN\" rather than as real nulls, " +
      "so the step that filled in missing values skipped right over it. Handling that text " +
      "explicitly fixed the row, and the checks now stop the notebook before bad data can reach " +
      "the dashboard.",
  },
  {
    name: "Game Ideas",
    github: "https://github.com/Christin115/game-ideas-spring-boot",
    description:
      "A Spring Boot web app where users sign up, post ideas for video games, and browse what " +
      "others have shared. Built solo as my Coding Dojo Java-stack project, using a " +
      "controller → service → repository design on top of Spring Data JPA and MySQL.",
    tags: ["Java", "Spring Boot", "Spring MVC", "JPA/Hibernate", "MySQL", "JSP", "BCrypt", "Maven"],
    features: [
      "Registration and login with BCrypt password hashing and session-protected pages",
      "Full CRUD for game ideas, each linked to its creator through a one-to-many JPA relationship",
      "Server-side validation with Bean Validation annotations, with errors shown on the form",
    ],
  },
  {
    name: "Inventory Management System",
    github: "https://github.com/Christin115/inventory-management-system",
    description:
      "A Flask REST API for tracking inventory, with duplicate-barcode protection and a live " +
      "product lookup: scan a barcode and the API pulls the product's name, brand, category, " +
      "and image straight from the OpenFoodFacts API instead of requiring manual entry.",
    tags: ["Flask", "SQLAlchemy", "SQLite", "Requests", "OpenFoodFacts API", "pytest"],
    features: [
      "Barcode import that fetches and creates an inventory item from a live external API in one request",
      "Full CRUD plus name search and low-stock detection",
      "Layered architecture — models, routes, and services kept in separate modules",
      "Both a REST API and a CLI interface on top of the same service layer",
    ],
    challenge:
      "The barcode import needed to handle a real external API that can fail, return a partial " +
      "product record, or get scanned twice. Keeping that logic in its own services module — " +
      "separate from the route handlers — meant the API layer only has to decide what HTTP " +
      "status to return, not how to parse OpenFoodFacts' response shape or decide whether a " +
      "barcode already exists.",
  },
  {
    name: "Aviation Accident Analysis",
    github: "https://github.com/Christin115/dsc-course0-m8-lab",
    screenshots: [
      { src: aviationMakes, alt: "Bar charts of airplane makes with the lowest fatal or serious injury fraction" },
      { src: aviationWeather, alt: "Bar charts of accident severity in good and poor visibility" },
      { src: aviationPhase, alt: "Bar charts of accident severity by phase of flight" },
    ],
    description:
      "An analysis of NTSB accident records for an aviation insurer scenario: which airplanes " +
      "protect the people on board best when an accident happens, and what makes accidents " +
      "worse? It narrows 88,889 raw records to 61,883 relevant airplane accidents. Built as a " +
      "data science course project.",
    tags: ["Python", "pandas", "NumPy", "matplotlib", "seaborn", "Statistics", "Jupyter"],
    features: [
      "Gave separate recommendations for small and large airplanes, with sample sizes and 95% confidence intervals behind each comparison",
      "Found that in small-airplane accidents, 68% of people on board are killed or seriously injured in poor visibility, against 23% in clear conditions",
      "Standardized inconsistent manufacturer names, including separating 1930s Stearman biplanes from Boeing airliners",
    ],
    challenge:
      "The column that says whether an aircraft is an airplane was blank for about two thirds of " +
      "the records, so a simple filter would have thrown most of the data away. I filled the gaps " +
      "using records of the same make and model, and only when at least 90% of the known ones " +
      "were airplanes. Anything that couldn't be identified confidently was left out.",
  },
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="eyebrow">02 — projects</div>
      <h2 style={{ marginBottom: "2rem" }}>Featured projects</h2>

      <div className="project-list">
        {PROJECTS.map((project) => (
          <div className="project-card" key={project.name}>
            <div className="project-head">
              <h3>{project.name}</h3>

              <div className="project-links">
                {project.demo && (
                  <a
                    className="btn btn-primary"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.demoLabel ?? "Live Demo"} ↗
                  </a>
                )}
                <a
                  className="btn btn-ghost"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <p className="project-desc">{project.description}</p>

            {project.screenshots && (
              <div className="project-screenshots">
                {project.screenshots.map((shot) => (
                  <a
                    key={shot.src}
                    href={shot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                  </a>
                ))}
              </div>
            )}

            {project.demoSleeps && (
              <p className="project-demo-note">
                Hosted on a free tier — the backend sleeps after inactivity, so the first load
                can take ~30–50 seconds to wake up.
              </p>
            )}

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <ul className="project-features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <span>→</span>
                  {feature}
                </li>
              ))}
            </ul>

            {project.challenge && (
              <div className="project-challenge">
                <h4>The challenge</h4>
                <p>{project.challenge}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

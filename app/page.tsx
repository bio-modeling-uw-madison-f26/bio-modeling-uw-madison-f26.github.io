import { assignments, grading, meetings } from "./course-data";
import NavLinks, { BackToTop } from "./nav-links";

const resources = (items?: { label: string; url: string }[]) =>
  items?.length ? (
    <div className="resource-links">
      {items.map((item) =>
        item.url ? (
          <a key={item.label} href={item.url}>
            {item.label}
          </a>
        ) : (
          <span key={item.label} className="muted-label">{item.label}</span>
        )
      )}
    </div>
  ) : (
    <span className="placeholder">—</span>
  );

export default function Home() {
  return (
    <main>
      <header className="site-header" id="top">
        <div className="header-inner">
          <a className="course-mark" href="#top" aria-label="BME 603/606 home">
            <img src="/course-logo.png" alt="" />
            <span>BME 603/606</span>
          </a>
          <NavLinks />
        </div>
      </header>
      <div className="page-shell">
        <section className="intro" aria-labelledby="course-title">
          <div>
            <p className="eyebrow">
              University of Wisconsin–Madison · Fall 2026
            </p>
            <h1 id="course-title">
              Computational Methods for
              <br />
              Biological Modeling &amp; Simulation
            </h1>
            <p className="lede">
              A <strong>hands-on</strong> course in building, simulating, and interpreting
              computational models of biological systems.
            </p>
          </div>
          <img
            className="hero-logo"
            src="/course-logo.png"
            alt="Biological modeling and simulation course logo"
          />
        </section>

        <section className="course-facts" aria-label="Course information">
          <div>
            <span>When &amp; where</span>
            <strong>Monday &amp; Wednesday</strong>
            <small>2:30–3:45 PM</small>
            <strong className="course-facts-where"><a href="https://map.wisc.edu/s/azthu0n" className="location-link">MECH ENGR 1152</a></strong>
          </div>
          <div>
            <span>Instructor</span>
            <strong>Prof. Dhananjay Bhaskar</strong>
            <a href="mailto:dhananjay.bhaskar@wisc.edu" className="contact-link">
              dhananjay.bhaskar@wisc.edu
            </a>
            <span className="office-hours-heading">Office hours</span>
            <small>Thu, 4–5 pm · <a href="https://map.wisc.edu/s/ojejmozx" className="location-link">ECB 2139</a></small>
            <small>Fri, 10–11 am · <a href="https://map.wisc.edu/s/ojejmozx" className="location-link">ECB 2139</a></small>
          </div>
          <div>
            <span>Teaching assistant</span>
            <strong>Colin Mikulski</strong>
            <a href="mailto:cmikulski@wisc.edu" className="contact-link">cmikulski@wisc.edu</a>
            <span className="office-hours-heading">Office hours</span>
            <small>Mon, 1–2 pm · <a href="https://map.wisc.edu/s/8sn7nob3" className="location-link">Wendt 307</a></small>
            <small>Tue, 2–3 pm · <a href="https://map.wisc.edu/s/8sn7nob3" className="location-link">Wendt 410B</a></small>
          </div>
        </section>

        <section id="about" className="content-section about-section">
          <div className="about-body">
            <h2>About the course</h2>
            <div className="prose">
              <p>
                This course introduces computational approaches for modeling
                biological systems across molecular, cellular, and population
                scales. We will use scientific programming, numerical analysis,
                stochastic simulation, and spatial modeling to connect biological
                mechanisms with system-level behavior.
              </p>
              <p>
                The emphasis is practical: constructing biophysically grounded
                models, testing assumptions, analyzing simulation output, and
                communicating results through readable code and effective
                visualizations.
              </p>
            </div>
          </div>
          <aside className="about-links">
            <p className="about-links-label">Important links</p>
            <a
              className="about-link"
              href="https://github.com/bio-modeling-uw-madison-f26/"
              target="_blank"
              rel="noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a
              className="about-link"
              href="https://canvas.wisc.edu/"
              target="_blank"
              rel="noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
              Canvas
            </a>
            <a
              className="about-link"
              href="https://teams.microsoft.com/l/team/19%3A8LxlpEQFx-jlu_2xrmmq4IcFnlHmTJY3-MWe-9iZ-mQ1%40thread.tacv2/conversations?groupId=d5b9e81b-1a51-44f5-ab43-77863b144bc8&tenantId=2ca68321-0eda-4908-88b2-424a8cb4b0f9"
              target="_blank"
              rel="noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.625 5.625a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0zM24 10.5v6a1.5 1.5 0 0 1-3 0v-6a1.5 1.5 0 0 1 3 0zm-5.25 0v7.875A2.625 2.625 0 0 1 16.125 21H13.5v-3h1.875v-7.5H13.5V7.5h3.375A2.625 2.625 0 0 1 19.5 9v1.5h-.75zM9.375 3.75a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0zM12 9.75v9A2.25 2.25 0 0 1 9.75 21h-4.5A2.25 2.25 0 0 1 3 18.75v-9A2.25 2.25 0 0 1 5.25 7.5h4.5A2.25 2.25 0 0 1 12 9.75z"/>
              </svg>
              MS Teams
            </a>
            <a
              className="about-link"
              href="https://classroom50.org/"
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true" style={{fontSize: "18px", lineHeight: 1, filter: "grayscale(1)"}}>📝</span>
              Classroom 50
            </a>
          </aside>
        </section>

        <section id="schedule" className="content-section">
          <div className="section-heading">
            <div>
              <h2>Lecture schedule</h2>
              <p>
                Topics and materials will be added as the semester progresses.
              </p>
            </div>
            <a
              className="calendar-link"
              href="https://secfac.wisc.edu/academic-calendar/#2026-2027"
              target="_blank"
              rel="noreferrer"
            >
              Academic calendar ↗
            </a>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Topic</th>
                  <th>Notes &amp; resources</th>
                  <th>Exercises &amp; activities</th>
                </tr>
              </thead>
              <tbody>
                {meetings.map((m) => (
                  <tr key={m.date} className={m.noClass ? "no-class" : m.fullRow ? (m.topic === "In Class Project Work" ? "full-row full-row-yellow" : "full-row") : ""}>
                    <th scope="row">{m.date}</th>
                    {m.fullRow ? (
                      <td colSpan={3} className="full-row-topic">{m.topic}</td>
                    ) : (
                      <>
                        <td>
                          {m.topic ? (
                            <>
                              {m.topic}
                              {m.topicLinks?.length ? (
                                <div className="resource-links topic-links">
                                  {m.topicLinks.map((link) => (
                                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                                      {link.label}
                                    </a>
                                  ))}
                                </div>
                              ) : null}
                            </>
                          ) : (
                            <span className="placeholder">To be announced</span>
                          )}
                        </td>
                        <td>{m.noClass ? "—" : resources(m.notes)}</td>
                        <td>{m.noClass ? "—" : resources(m.activities)}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="schedule-note">Thanksgiving recess is Nov 26–29.</p>
        </section>

        <section id="assignments" className="content-section">
          <div className="section-heading">
            <div>
              <h2>Assignments</h2>
              <p>
                Assignment materials and links will appear here as they are
                released.
              </p>
            </div>
          </div>
          <div className="assignment-list">
            {assignments.map((assignment) => (
              <article key={assignment.title}>
                <div>
                  <p className="release-date">
                    Release date · {assignment.releaseDate}
                  </p>
                  <h3>
                    {assignment.url ? (
                      <a href={assignment.url}>{assignment.title}</a>
                    ) : (
                      assignment.title
                    )}
                  </h3>
                  {assignment.description && <p>{assignment.description}</p>}
                </div>
                {assignment.url ? (
                  <a className="status status-link" href={assignment.url}>
                    {assignment.dueDate ?? "View assignment"}
                  </a>
                ) : assignment.dueDate ? (
                  <span className="status">{assignment.dueDate}</span>
                ) : (
                  <span className="status">Coming soon</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="final-project" className="content-section">
          <div className="section-heading">
            <div>
              <h2>Final Project</h2>
            </div>
          </div>
          <div className="assignment-list">
            <article>
              <div>
                <h3>
                  <a href="/assignments/project-proposal.html">Project Proposal</a>
                </h3>
              </div>
              <a className="status status-link" href="/assignments/project-proposal.html">
                Due Nov 9, 2026
              </a>
            </article>
            <article>
              <div>
                <h3>
                  <a href="/assignments/project-presentation.html">Team Presentation</a>
                </h3>
              </div>
              <a className="status status-link" href="/assignments/project-presentation.html">
                Due Dec 9, 2026
              </a>
            </article>
            <article>
              <div>
                <h3>
                  <a href="/assignments/final-project-report.html">Final Report</a>
                </h3>
              </div>
              <a className="status status-link" href="/assignments/final-project-report.html">
                Due Dec 16, 2026
              </a>
            </article>
          </div>
        </section>

        <section id="grading" className="content-section two-column">
          <div>
            <h2>Grading and Course Policies</h2>
            <p className="muted">
              In-class exercises are graded for completion and should be completed within one week of release. Multiple attempts are welcome, and you may continue working after class and show your completed work during office hours. You may earn bonus credit at any time by sharing your results from challenge exercises in the Show-and-Tell channel on MS Teams. The final project grade comprises the project proposal, presentation, and final report. Please refer to the{" "}
              <a
                href="https://drive.google.com/file/d/1SLo5rkmpnM_xMmjId80x3-q261My6pC3/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                course syllabus
              </a>
              {" "}for full grading details and course policies.
            </p>
          </div>
          <dl className="grade-list">
            {grading.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="total">
              <dt>Total</dt>
              <dd>100%</dd>
            </div>
          </dl>
        </section>

      </div>
      <footer>
        <div className="footer-inner">
          <span>BME 603/606 · Fall 2026</span>
          <span>© 2026 Dhananjay Bhaskar</span>
          <BackToTop />
        </div>
      </footer>
    </main>
  );
}

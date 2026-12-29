import "@fontsource-variable/schibsted-grotesk";
import "./site.css";
import photo from "./sandesh.jpg";
import Wafer from "./Wafer";
import { certificates, education, experience, hero, projects, site, skills } from "./content";

const Header = () => (
  <header className="top">
    <a className="name" href="/">Sandesh KC</a>
    <nav aria-label="Main">
      <a href="/#work">Work</a>
      <a href="/#experience">Experience</a>
      <a href="/#contact">Contact</a>
    </nav>
  </header>
);

const Footer = () => (
  <footer className="band contact" id="contact">
    <h2>Building something with AI? I’d like to hear about it.</h2>
    <p className="place">I’m based in {site.location}.</p>
    <p className="links">
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <a href={site.linkedin}>LinkedIn</a>
    </p>
  </footer>
);

const Figures = ({ items }) => (
  <dl className="figures">
    {items.map(([value, label]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

const Credentials = ({ title, items }) => (
  <div>
    <h2>{title}</h2>
    <ul className="plain">
      {items.map((c) => (
        <li key={c.name}>
          <h3>{c.name}</h3>
          <p>
            {c.by}
            {c.link && <> · <a href={c.link} aria-label={`Verify ${c.name}`}>Verify</a></>}
          </p>
        </li>
      ))}
    </ul>
  </div>
);

function Home() {
  return (
    <>
      <div className="yellow">
        <Header />
        <section className="hero">
          <div>
            <h1>{hero.title}</h1>
            <p>{hero.intro}</p>
            <p className="actions">
              <a className="button" href="#work">See the work</a>
              <a href={site.linkedin}>LinkedIn</a>
            </p>
          </div>
          <figure>
            <Wafer />
            <figcaption>Outlined squares are measured. The rest are predicted, which is the idea behind Fullmapper.</figcaption>
          </figure>
        </section>
      </div>
      <main>
        <section className="band" id="work">
          <h2>Selected work</h2>
          {projects.map((p) => (
            <article className="project" key={p.slug}>
              <div>
                <h3><a href={`/work/${p.slug}/`}>{p.name}</a></h3>
                <p className="kind">{p.kind}</p>
                <p>{p.outcome}</p>
                <p><a href={`/work/${p.slug}/`}>Read how {p.name === "Self-serve AI platform" ? "the platform" : p.name} was built</a></p>
              </div>
              <Figures items={p.figures} />
            </article>
          ))}
        </section>
        <section className="band dark" id="experience">
          <div className="split">
            <img src={photo} alt="Sandesh KC" width="800" height="800" />
            <div>
              <h2>Experience</h2>
              {experience.map((j) => (
                <article className="job" key={j.company}>
                  <h3>{j.role}, {j.company}</h3>
                  <p className="kind">{j.dates}</p>
                  <p>{j.text}</p>
                </article>
              ))}
            </div>
          </div>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
        <section className="band two" id="education">
          <Credentials title="Education" items={education} />
          <Credentials title="Certificates" items={certificates} />
        </section>
      </main>
      <Footer />
    </>
  );
}

function CaseStudy({ p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <div className="yellow">
        <Header />
        <section className="case-top">
          <p className="kind">{p.kind}, Samsung</p>
          <h1>{p.name}</h1>
          <p className="lead">{p.outcome}</p>
          <Figures items={p.figures} />
        </section>
      </div>
      <main>
        <section className="band two">
          <div>
            <h2>The problem</h2>
            {p.problem.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div>
            <h2>What I did</h2>
            <ul>{p.did.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>
        <section className="band dark">
          <h2>{p.stepsTitle}</h2>
          <ol className="steps">
            {p.steps.map(([k, v]) => (
              <li key={k}><h3>{k}</h3><p>{v}</p></li>
            ))}
          </ol>
        </section>
        <section className="band two">
          <div>
            <h2>{p.decision.title}</h2>
            <p>{p.decision.text}</p>
          </div>
          <div>
            <h2>What I learned</h2>
            <p>{p.lesson}</p>
          </div>
        </section>
        <p className="band next">
          Next project: <a href={`/work/${next.slug}/`}>{next.name}</a>
        </p>
      </main>
      <Footer />
    </>
  );
}

const NotFound = () => (
  <div className="yellow">
    <Header />
    <main className="case-top">
      <h1>That page isn’t here</h1>
      <p className="lead"><a href="/">Go to the home page</a></p>
    </main>
  </div>
);

export default function App({ path }) {
  const clean = path.replace(/\/+$/, "");
  if (clean === "") return <Home />;
  const project = projects.find((p) => `/work/${p.slug}` === clean);
  return project ? <CaseStudy p={project} /> : <NotFound />;
}

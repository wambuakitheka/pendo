import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/theme-switcher";

const experiences = [
  {
    number: "01",
    name: "Talk to Pendo",
    description:
      "A voice-first conversation built around natural turn-taking, personality and the feeling of talking to someone.",
    detail: "VOICE CONVERSATION",
    href: "#talk",
    className: "talk-card",
  },
  {
    number: "02",
    name: "Pendo LIVE",
    description:
      "A live-room experience where Pendo follows the conversation, understands the audience and chooses when to join in.",
    detail: "LIVE AUDIENCE EXPERIENCE",
    href: "#live",
    className: "live-card",
  },
];

export default function Home() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Pendo home">
          <span className="brand-mark">p</span>
          <span className="brand-name">
            pendo<span>.</span>
          </span>
        </a>

        <nav className="top-nav" aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#talk">Talk to Pendo</a>
          <a href="#live">Pendo LIVE</a>
        </nav>

        <div className="topbar-actions">
          <ThemeSwitcher />
          <span className="preview-label">
            <span className="preview-dot" />
            EARLY PREVIEW
          </span>
          <Button asChild variant="outline" className="nav-cta">
            <a href="#experience">
              Discover Pendo <span aria-hidden="true">↗</span>
            </a>
          </Button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />A NEW KIND OF DIGITAL PRESENCE
          </p>

          <h1>
            More than a voice.
            <br />
            <span>A personality.</span>
          </h1>

          <p className="hero-description">
            Meet Pendo. An expressive AI personality designed to listen,
            understand, respond and make every conversation feel more human.
          </p>

          <div className="hero-actions">
            <Button asChild className="button-primary">
              <a href="#talk">
                Meet Pendo <span aria-hidden="true">→</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="button-secondary">
              <a href="#live">Explore Pendo LIVE</a>
            </Button>
          </div>

          <div className="hero-footnote">
            <span className="footnote-symbol">✳</span>
            <span>
              Built for natural conversation, not scripted interactions.
            </span>
          </div>
        </div>

        <div
          className="presence-panel"
          aria-label="Pendo visual identity preview"
        >
          <div className="panel-topline">
            <span>THE PENDO EXPERIENCE</span>
            <span>VISUAL STUDY / 001</span>
          </div>

          <div className="presence-visual" aria-hidden="true">
            <div className="visual-grid" />
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-middle" />
            <div className="orbit orbit-inner" />
            <div className="presence-glow" />
            <div className="presence-core">
              <span>p</span>
            </div>
            <span className="visual-point point-one" />
            <span className="visual-point point-two" />
            <span className="visual-point point-three" />
          </div>

          <div className="presence-caption">
            <div>
              <p className="caption-kicker">A PERSONALITY IN PROGRESS</p>
              <p className="caption-title">A presence of her own.</p>
            </div>
            <span className="caption-index">P / 001</span>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              FIND YOUR CONNECTION
            </p>
            <h2>
              One personality.
              <br />
              <span>Two ways to connect.</span>
            </h2>
          </div>
          <p className="section-intro">
            Whether it is a one-to-one conversation or a room full of people,
            the personality stays at the centre.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((experience) => (
            <article
              className={`experience-card ${experience.className}`}
              id={experience.number === "01" ? "talk" : "live"}
              key={experience.number}
            >
              <div className="card-topline">
                <span>{experience.detail}</span>
                <span>{experience.number}</span>
              </div>

              <div className="card-icon" aria-hidden="true">
                {experience.number === "01" ? (
                  <svg viewBox="0 0 48 48" fill="none">
                    <path
                      d="M24 8v32M16 15v18M32 15v18M8 21v6M40 21v6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 48 48" fill="none">
                    <circle
                      cx="24"
                      cy="24"
                      r="15"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path d="M20 17.5 31 24l-11 6.5v-13Z" fill="currentColor" />
                  </svg>
                )}
              </div>

              <h3>{experience.name}</h3>
              <p className="card-description">{experience.description}</p>

              <Button asChild variant="ghost" className="card-link">
                <a href={experience.href}>
                  Explore experience <span aria-hidden="true">↗</span>
                </a>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="principle-section">
        <div className="principle-mark" aria-hidden="true">
          ✳
        </div>
        <div>
          <p className="eyebrow">THE IDEA BEHIND PENDO</p>
          <h2>
            Intelligence matters.
            <br />
            <span>Connection makes it meaningful.</span>
          </h2>
        </div>
        <p className="principle-description">
          Pendo is being built around the details that make conversation feel
          alive: timing, context, expression, curiosity and personality.
        </p>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">p</span>
          <span className="brand-name">
            pendo<span>.</span>
          </span>
        </a>
        <span className="footer-note">
          A digital personality in the making. Created by WambuLabs.
        </span>
        <span className="footer-copyright">© 2026 WAMBULABS</span>
      </footer>
    </main>
  );
}



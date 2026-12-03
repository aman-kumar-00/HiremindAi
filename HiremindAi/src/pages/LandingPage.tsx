import { ArrowRight, BriefcaseBusiness, FileText, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";

function LandingPage() {
  return (
    <div className="page-shell landing-shell">
      <SiteHeader />
      <main className="landing-main">
        <section className="landing-hero">
          <span className="eyebrow"><span className="eyebrow-dot" />Your AI career companion</span>
          <h1>Make your next career move <span>smarter.</span></h1>
          <p>
            Bring your resume, skills, and goals together in one place. HireMind.AI helps you
            understand your experience and take the next step with confidence.
          </p>
          <div className="landing-actions">
            <Link className="button" to="/signup">Get started <ArrowRight aria-hidden="true" /></Link>
            <span className="landing-note">Free to create your career profile.</span>
          </div>
        </section>

        <section className="simple-features" id="features">
          <article className="simple-feature">
            <div className="simple-feature-icon"><FileText aria-hidden="true" /></div>
            <div><h2>Organize your experience</h2><p>Keep your resume and career profile together in one place.</p></div>
          </article>
          <article className="simple-feature">
            <div className="simple-feature-icon"><Sparkles aria-hidden="true" /></div>
            <div><h2>See your strengths</h2><p>Get a clearer picture of the skills you bring to your next role.</p></div>
          </article>
          <article className="simple-feature">
            <div className="simple-feature-icon"><BriefcaseBusiness aria-hidden="true" /></div>
            <div><h2>Plan your next step</h2><p>Use your profile to stay focused on where you want to go.</p></div>
          </article>
        </section>
      </main>
      <footer className="site-footer">
        <span>© 2026 HireMind.AI</span>
        <span>Make your next move feel like your own.</span>
        <div className="footer-links">
          <Link to="/login">Log in</Link>
          <Link to="/signup">Create account</Link>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

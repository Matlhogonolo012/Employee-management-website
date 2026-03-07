import "./AboutUs.css";
import DataImage from "../assets/analytics.png";

function AboutUs() {
  return (
    <div className="about-container">
      <section className="about-hero-section">
        <h1 className="about-title">
          About <span className="about-teamdesk">Team Desk</span>
        </h1>
        <p className="about-hero-text">
          Team Desk was created in 2026 by a developer based in Ga-Rankuwa, Pretoria, driven by a vision to simplify workforce management. What started as a personal project quickly became a platform designed to solve one core problem: <strong>managers and employees often struggle with unclear tasks, scattered records, and lack of visibility</strong>.
        </p>
        <img className="about-hero-img" src={DataImage} alt="Team Desk Hero" />
      </section>

      <section className="about-section">
        <h2 className="about-section-title">Our Motivation</h2>
        <p className="about-section-text">
          The inspiration behind Team Desk came from observing small and medium businesses struggle to track work efficiently. Too often, critical information was hidden in spreadsheets, emails, or scattered files. The goal was to create a tool that brings clarity, <strong>saves time, and reduces stress for everyone</strong> involved in a team.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">Our Approach</h2>
        <p className="about-section-text">
          Team Desk is designed with simplicity and transparency in mind. Tasks, deadlines, and employee responsibilities are tracked in one central platform. Managers can assign and monitor work, employees can see their tasks clearly, and reports are generated automatically. This approach ensures <strong>faster decision-making, accountability, and higher productivity</strong>.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">The Impact on Companies</h2>
        <p className="about-section-text">
          Companies that adopt Team Desk experience measurable improvements: reduced miscommunication, improved resource allocation, and more predictable workflows. Our platform helps businesses <strong>avoid lost time, track progress in real-time, and create a structured work environment</strong>. Employees feel empowered because expectations are clear and managers can focus on strategic decisions.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">Why Ga-Rankuwa?</h2>
        <p className="about-section-text">
          Building Team Desk from Ga-Rankuwa, Pretoria, allowed for a unique perspective: understanding the challenges faced by local SMEs and growing businesses. By starting here, the platform was designed with accessibility, simplicity, and affordability in mind, making it easy for companies in South Africa — and eventually worldwide — to adopt.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">The Future of Team Desk</h2>
        <p className="about-section-text">
          Looking ahead, Team Desk is evolving into a predictive and intelligent platform. The aim is to not just manage tasks, but also <strong>forecast workloads, analyze team performance, and optimize operational efficiency</strong>. We envision a future where every company, regardless of size, can run smoother, smarter, and with total visibility.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">Fun Fact</h2>
        <p className="about-section-text">
          Team Desk began as a solo project in a small home office in Ga-Rankuwa. It has now grown into a platform that can <strong>save teams hours of work each week</strong>, proving that a single motivated developer can create tools that have a real impact on businesses.
        </p>
        <button className="about-cta-btn">
          Try Team Desk
        </button>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">Who Benefits Most?</h2>
        <p className="about-section-text">
          Team Desk is perfect for small to medium businesses, startups, and departments within larger organizations. Any company looking to streamline processes, <strong>boost productivity, or improve team communication</strong> can benefit immediately from using the platform. Its intuitive interface ensures <strong>fast onboarding and minimal learning curve</strong>.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">Our Promise</h2>
        <p className="about-section-text">
          Team Desk is committed to empowering businesses through <strong>clarity, efficiency, and structure</strong>. Every update and new feature is designed to help teams work smarter, reduce stress, and focus on what really matters — achieving results and growing the business.
        </p>
      </section>
    </div>
  );
}

export default AboutUs;
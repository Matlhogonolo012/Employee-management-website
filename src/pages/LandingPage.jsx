import "./LandingPage.css"

function LandingPage() {
return (
<div className="intro-section">
    <div className="left">

        <h1 className="welcome">
            Welcome to <span className="teamdesk">Team Desk</span>
        </h1>
        <h2 className="slogan"> Total visibility. Zero guesswork.</h2>
        <h3 className="sub-heading">Workforce management made clear and simple. </h3>
        <p className="explanatory-pharagraph">A secure platform that centralises employee records and tracks assigned
            work in one place — giving organisations real-time insight into responsibilities, progress, and performance.
        </p>
        <button className="btn">Explore</button>

    </div>
    <div className="right">
        <img className="hero" src="../src/assets/hero.png" alt="hero" />
    </div>
</div>
);
}

export default LandingPage;
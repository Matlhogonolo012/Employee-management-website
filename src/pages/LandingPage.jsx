import "./LandingPage.css";
import ellipse from "../assets/Ellipse.png";
import heroImage from "../assets/Group 11.png";
import shapesImg from "../assets/shapes.png";

function LandingPage() {

  const ellipses = [
    { top: "60px", left: "-50px", width: "120px" },
    { top: "-55px", left: "400px", width: "140px" },
    { top: "500px", left: "180px", width: "250px" },
  ];

  const shapes = [
    { top: "520px", left: "1105px", width: "145px" },
    { top: "-50px", left: "0px", width: "120px" },
  ];

  return (
    <div className="landing-page">

      {ellipses.map((pos, index) => (
        <img
          key={`ellipse-${index}`}
          src={ellipse}
          alt=""
          className="ellipse"
          style={{
            top: pos.top,
            left: pos.left,
            width: pos.width
          }}
        />
      ))}

      {shapes.map((pos, index) => (
        <img
          key={`shape-${index}`}
          src={shapesImg}
          alt=""
          className="ellipse"
          style={{
            top: pos.top,
            left: pos.left,
            width: pos.width
          }}
        />
      ))}


      <div className="intro-section">

        <div className="left">
          <h1 className="welcome">
            Welcome to <span className="teamdesk">Team Desk</span>
          </h1>

          <h2 className="slogan">
            Total visibility. Zero guesswork.
          </h2>

          <h3 className="sub-heading">
            Workforce management made clear and simple.
          </h3>

          <p className="explanatory-pharagraph">
            A secure platform that centralises employee records and tracks
            assigned work in one place — giving organisations real-time insight
            into responsibilities, progress, and performance.
          </p>

          <button className="btn">
         Explore
          </button>
        </div>

        <div className="right">
          <img className="hero" src={heroImage} alt="hero" />
        </div>

      </div>
    </div>
  );
}

export default LandingPage;
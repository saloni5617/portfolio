import myphoto from "../image/myphoto.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h3>Hello! 👋</h3>

        <h1>
          I'm <span>Saloni Kumari</span>
        </h1>

        <h2>B.tech 3rd year student</h2>

        <p>
          I am passionate about web development and
          learning React, JavaScript and Full Stack
          Development.
        </p>

        <div className="btns">
          <button className="hire-btn">Hire Me</button>
          <button className="cv-btn">Download CV</button>
        </div>
      </div>

      <div className="hero-image">
        <img src={myphoto} alt="profile" />
      </div>
    </section>
  );
}

export default Hero;
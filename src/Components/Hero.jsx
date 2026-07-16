import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="eyebrow-tag">
            <div className="eyebrow-dot">🎓</div>
            <span className="eyebrow-txt">FINAL YEAR CS</span>
            <div className="eyebrow-sep"></div>
            <span className="eyebrow-badge">AVAILABLE NOW</span>
          </div>

          <h1 className="hero-title">
            <span className="line"><span className="inner d1 t-white">Praveen</span></span>
            <span className="line"><span className="inner d2 t-outline">Mooventhan</span></span>
            <span className="line"><span className="inner d3 t-grad t-italic">builds things.</span></span>
          </h1>

          <div className="hero-role">
            <span>Praveen Mooventhan</span>
            <span className="role-sep">·</span>
            <span className="role-hi">Full-Stack Developer</span>
            <span className="role-sep">·</span>
            <span className="role-unity">Unity Developer</span>
            <span className="role-sep">·</span>
            <span>Erode, Tamil Nadu</span>
          </div>

          <p className="hero-desc">
            I don't just write code — I <strong>engineer solutions</strong>. From scalable APIs to polished UIs, and from real-time web apps to <strong>immersive Unity experiences</strong> — every project I ship is production-ready and impact-driven.
          </p>

          <div className="hero-actions">
            <button className="btn-primary">View Projects <span className="btn-icon">→</span></button>
            <a
              className="btn-ghost"
              href="https://drive.google.com/file/d/1qbfzwmhxDRdgpdkYOFZhSczthY0YVTDS/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
            </a>
            <a className="btn-link" href="#contact">Let's talk ↗</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-showcase">
            <div className="portrait-shell">
              <div className="portrait-ring"></div>
              <img className="profile-photo" src={heroImage} alt="Praveen Mooventhan profile portrait" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

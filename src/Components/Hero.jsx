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
          <div className="floating-terminal">
            <div className="terminal-bar">
              <div className="t-dot red"></div><div className="t-dot yellow"></div><div className="t-dot green"></div>
              <span className="t-path">praveen@dev:~/portfolio %</span>
            </div>
            <div className="terminal-body">
              <span className="t-line"><span className="t-prompt">❯</span> <span className="t-cmd">cat developer_profile.json</span></span>
              <span className="t-line" style={{ marginTop: 4, color: 'var(--b3)' }}>{'{'}</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"name"</span>: <span className="t-str">"Praveen Mooventhan"</span>,</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"role"</span>: <span className="t-str">"Full Stack Developer"</span>,</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"stack"</span>: [<span className="t-str">"React"</span>, <span className="t-str">"Node.js"</span>, <span className="t-str">"Unity"</span>, <span className="t-str">"C#"</span>],</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"specialization"</span>: [<span className="t-str">"WebGL"</span>, <span className="t-str">"AR Applications"</span>],</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"status"</span>: <span className="t-str">"Open to Work"</span>,</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"location"</span>: <span className="t-str">"Erode, Tamil Nadu"</span>,</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"cgpa"</span>: <span className="t-str">"8.045/10"</span>,</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"projects"</span>: <span className="t-str">"10+ completed"</span>,</span>
              <span className="t-line">&nbsp;&nbsp;<span className="t-key">"leetcode"</span>: <span className="t-str">"250+ problems solved"</span></span>
              <span className="t-line" style={{ color: 'var(--b3)' }}>{'}'}</span>
              <span className="t-line" style={{ marginTop: 8 }}><span className="t-prompt">❯</span> <span className="t-cursor"></span></span>
            </div>
          </div>

          <div className="skill-chip sc1">
            <div className="chip-icon" style={{ background: 'rgba(97,218,251,0.12)' }}>⚛️</div>
            <div><div className="chip-name">React.js</div><div className="chip-sub">Frontend</div></div>
          </div>
          <div className="skill-chip sc2" style={{ borderColor: 'rgba(0,168,224,0.3)' }}>
            <div className="chip-icon" style={{ background: 'rgba(0,168,224,0.15)' }}>🎮</div>
            <div><div className="chip-name" style={{ color: 'var(--unity)' }}>Unity</div><div className="chip-sub">3D Applications</div></div>
          </div>
          <div className="skill-chip sc3">
            <div className="chip-icon" style={{ background: 'rgba(104,211,145,0.12)' }}>🟩</div>
            <div><div className="chip-name">Node.js</div><div className="chip-sub">Backend</div></div>
          </div>

          <div className="mini-stats" style={{ marginTop: 50}}>
          </div>
        </div>
      </div>
    </section>
  );
}

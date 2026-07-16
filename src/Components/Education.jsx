export default function Education() {
  return (
    <>
      <div className="hr"></div>
      <section className="sec" id="education">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">Education &amp; credentials</div>
          <div className="sec-title">Qualifications</div>
        </div>

        <div className="edu-grid">
          <div className="edu-card reveal rd1">
            <div className="edu-year">2022 – 2026</div>
            <div className="edu-title">B.E. Computer Science &amp; Engineering</div>
            <div className="edu-sub">Nandha Engineering College</div>
            <div className="edu-badge mb-green">CGPA 8.045 / 10</div>
          </div>
          <div className="edu-card reveal rd4">
            <div className="edu-year" style={{ background: 'rgba(91,164,255,0.1)', borderColor: 'rgba(91,164,255,0.2)', color: 'var(--a4)' }}>2026</div>
            <div className="edu-title">🥇 First Place – VR EduLab Project</div>
            <div className="edu-sub">Awarded first place for developing a VR-based educational project.</div>
          </div>
          <div className="edu-card reveal rd2">
            <div className="edu-year" style={{ background: 'rgba(46,232,165,0.1)', borderColor: 'rgba(46,232,165,0.2)', color: 'var(--a2)' }}>2024</div>
            <div className="edu-title">Internship Trainee – Trains Internship</div>
            <div className="edu-sub">Completed a full stack development internship, working on basic frontend, backend, and API integration.</div>
          </div>
          <div className="edu-card reveal rd3">
            <div className="edu-year" style={{ background: 'rgba(255,110,179,0.1)', borderColor: 'rgba(255,110,179,0.2)', color: 'var(--a3)' }}>2023</div>
            <div className="edu-title">Introduction to Frontend Development</div>
            <div className="edu-sub">Completed a frontend development certification covering HTML, CSS, and JavaScript fundamentals.</div>
          </div>
          <div className="edu-card reveal rd5" style={{ borderColor: 'rgba(0,168,224,0.15)' }}>
            <div className="edu-year" style={{ background: 'rgba(0,168,224,0.1)', borderColor: 'rgba(0,168,224,0.2)', color: 'var(--unity)' }}>2023</div>
            <div className="edu-title">Augmented Reality & Virtual Reality Certification </div>
            <div className="edu-sub">Completed a course covering the fundamentals of AR/VR concepts and applications.</div>
            <div className="edu-badge" style={{ background: 'rgba(0,168,224,0.1)', color: 'var(--unity)', border: '1px solid rgba(0,168,224,0.2)' }}>🎮 Unity Certified</div>
          </div>
        </div>
      </section>
    </>
  );
}
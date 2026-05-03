export default function Skills() {
  return (
    <>
      <div className="hr" style={{ marginTop: '4rem' }}></div>
      <section className="sec" id="skills">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">What I work with</div>
          <div className="sec-title">Skills &amp; <em>Technologies</em></div>
        </div>

        <div className="skills-bento">
          <div className="sk-card c6 feat reveal rd1">
            <span className="sk-ico-lg">⚛️</span>
            <div className="sk-name-lg">React.js</div>
            <div className="sk-desc">Building fast, interactive UIs with hooks, context, and modern patterns. Comfortable with Next.js and the full ecosystem.</div>
            <div className="sk-bar-wrap">
              <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct">90%</span></div>
              <div className="sk-bar"><div className="sk-fill fv" data-w="90"></div></div>
            </div>
          </div>

          <div className="sk-card c6 feat reveal rd2">
            <span className="sk-ico-lg">🎨</span>
            <div className="sk-name-lg">3D Design</div>
            <div className="sk-desc">Blender – basic 3D modeling, texturing, and asset preparation for Unity.</div>
            <div className="sk-bar-wrap">
              <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct">85%</span></div>
              <div className="sk-bar"><div className="sk-fill fg" data-w="85"></div></div>
            </div>
          </div>

          <div className="sk-card c8 unity-feat reveal rd1">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <span className="sk-ico-lg">🎮</span>
                <div className="sk-name-lg" style={{ color: 'var(--unity)' }}>Unity &amp; C#</div>
                <div className="sk-desc">Developing immersive 2D &amp; 3D games with Unity. Proficient in C# scripting, physics systems, animation state machines, shader graph, and the new Input System. Experience shipping games for PC and WebGL.</div>
                <div className="sk-bar-wrap">
                  <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct" style={{ color: 'var(--unity)' }}>80%</span></div>
                  <div className="sk-bar"><div className="sk-fill fu" data-w="80"></div></div>
                </div>
              </div>
              <div className="lang-row" style={{ flexDirection: 'column', marginTop: 0, gap: 6, minWidth: 130 }}>
                <span className="lang-tag unity-tag">Unity 3D / 2D</span>
                <span className="lang-tag unity-tag">C# Scripting</span>
                <span className="lang-tag unity-tag">Shader Graph</span>
                <span className="lang-tag unity-tag">Physics Engine</span>
              </div>
            </div>
          </div>

          <div className="sk-card c4 reveal rd2">
            <span className="sk-ico-lg">🟩</span>
            <div className="sk-name-lg">Node.js</div>
            <div className="sk-desc">RESTful APIs, GraphQL, middleware, auth.</div>
            <div className="sk-bar-wrap">
              <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct">78%</span></div>
              <div className="sk-bar"><div className="sk-fill fg" data-w="78"></div></div>
            </div>
          </div>

          <div className="sk-card c4 reveal rd1">
            <span className="sk-ico-lg">🗄️</span>
            <div className="sk-name-lg">Database</div>
            <div className="sk-desc">MySQL – writing queries, joins, and basic database design.</div>
            <div className="sk-bar-wrap">
              <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct">72%</span></div>
              <div className="sk-bar"><div className="sk-fill fb" data-w="72"></div></div>
            </div>
          </div>

          <div className="sk-card c4 reveal rd2">
            <span className="sk-ico-lg">🛠️</span>
            <div className="sk-name-lg">Tools</div>
            <div className="sk-desc">Git & GitHub – version control, committing changes, and managing repositories.</div>
            <div className="sk-bar-wrap">
              <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct">55%</span></div>
              <div className="sk-bar"><div className="sk-fill fb" data-w="55"></div></div>
            </div>
          </div>

          <div className="sk-card c4 reveal rd3">
            <span className="sk-ico-lg">👁️</span>
            <div className="sk-name-lg">Computer Vision</div>
            <div className="sk-desc"> developed a YOLO-based object detection project, including model usage and result visualization.</div>
            <div className="sk-bar-wrap">
              <div className="sk-bar-label"><span className="sk-bar-name">Proficiency</span><span className="sk-bar-pct">60%</span></div>
              <div className="sk-bar"><div className="sk-fill fv" data-w="60"></div></div>
            </div>
          </div>

          <div className="sk-card c8 reveal rd1">
            <div className="sk-name-lg" style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Also in my toolbox</div>
            <div className="skill-wheel">
              <div className="sw-item"><span className="sw-label">PostgreSQL / MongoDB</span><div className="sw-bar"><div className="sw-fill" data-w="75" style={{ background: 'linear-gradient(90deg,var(--a2),#6ee7b7)' }}></div></div><span className="sw-pct">75%</span></div>
              <div className="sw-item"><span className="sw-label">Unity Netcode</span><div className="sw-bar"><div className="sw-fill" data-w="55" style={{ background: 'linear-gradient(90deg,var(--unity),var(--a4))' }}></div></div><span className="sw-pct">55%</span></div>
              <div className="sw-item"><span className="sw-label">Git &amp; CI/CD</span><div className="sw-bar"><div className="sw-fill" data-w="88" style={{ background: 'linear-gradient(90deg,var(--a2),#6ee7b7)' }}></div></div><span className="sw-pct">88%</span></div>
              <div className="sw-item"><span className="sw-label">Docker</span><div className="sw-bar"><div className="sw-fill" data-w="60" style={{ background: 'linear-gradient(90deg,var(--a4),#93c5fd)' }}></div></div><span className="sw-pct">60%</span></div>
            </div>
            <div className="lang-row" style={{ marginTop: '1.4rem' }}>
              <span className="lang-tag">Java</span>
              <span className="lang-tag">SQL</span>
              <span className="lang-tag">REST APIs</span>
              <span className="lang-tag">Linux</span>
              <span className="lang-tag unity-tag">Animation Rigging</span>
              <span className="lang-tag unity-tag">Cinemachine</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}